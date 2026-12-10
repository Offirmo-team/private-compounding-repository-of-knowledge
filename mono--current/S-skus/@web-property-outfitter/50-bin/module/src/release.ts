#!/usr/bin/env node
/////////////////////////////////////////////////
// ontology

const MODES = ["continuous", "semver"] as const
type ReleaseMode = (typeof MODES)[number]

interface ReleaseSpec {
	cwd‿abs: PathⳇAbsolute

	spec: Immutable<WebPropertySpec>
	mode: ReleaseMode

	build_area‿abs: PathⳇAbsolute
	clean_script: string
	build_script: string
	build_output‿abs: PathⳇAbsolute

	final_public‿abs: PathⳇAbsolute
}

/////////////////////////////////////////////////

const CLI_OPTIONS = {
	mode: { type: "string" },
	"spec-from": { type: "string" },
	"build-area": { type: "string" },
	"clean-script": { type: "string" },
	"build-script": { type: "string" },
	"build-output": { type: "string" },
	"final-public": { type: "string" },
} as const satisfies NonNullable<ParseArgsConfig["options"]>
type CliOptionName = keyof typeof CLI_OPTIONS
type RawReleaseArgs = Record<CliOptionName, string>

const USAGE = `Usage: web-property-outfitter__release [params] (all mandatory)
	--mode=<${MODES.join("|")}>
	--spec-from=<module specifier>.<export name>   ex. @foo/web-property.SPECⵧprod (resolved from cwd)
	--build-area=<dir>                             where to write the generated sources (relative to cwd)
	--clean-script=<script name>                   script of the cwd package.json, ex. clean
	--build-script=<script name>                   script of the cwd package.json, ex. build
	--build-output=<dir>                           where the build script writes its output, ex. ./dist (relative to cwd)
	--final-public=<dir>                           where to write the final public files (relative to cwd)`

interface SpecReference {
	module_specifier: string
	export_name: string
	module_path‿abs: PathⳇAbsolute
}

/////////////////////////////////////////////////

const params = await resolveꓽrelease_params(parseꓽcli_args(process.argv.slice(2)), process.cwd())

// only after ALL params are validated, to not leave stray dirs behind on invalid params
ensureꓽdir(params.build_area‿abs)
ensureꓽdir(params.final_public‿abs)

console.group(`🚀 web-property-outfitter__release`)
console.table(toꓽdisplayable_params(params))
await ೱrelease(params)
console.groupEnd()
console.log(`✅ Released "${params.spec.title}" to "${params.final_public‿abs}"`)

/////////////////////////////////////////////////

async function ೱrelease(params: Immutable<ReleaseSpec>): Promise<void> {
	const { cwd‿abs } = params

	await ೱrun_step(`Ensuring deps…`, () => ೱspawnⵧlive_output("pnpm", ["install"], cwd‿abs))

	await ೱrun_step(`Cleaning…`, () => ೱspawnⵧlive_output("pnpm", ["run", params.clean_script], cwd‿abs))

	const served_files = await ೱrun_step(`Generating the sources into the build area…`, async () => {
		const bundle = getꓽwebᝍpropertyᝍbundle({
			...params.spec,
			built_at‿tms: getꓽUTC_timestamp‿ms(),
		})
		const served_files = getꓽsubpath(bundle.files, bundle.meta.serve_me‿relpath)
		await ೱwriteꓽfile_map(served_files, params.build_area‿abs, { rm: true })
		return served_files
	})

	await ೱrun_step(`Formatting the build area…`, () =>
		ೱspawnⵧlive_output("pnpm", ["--workspace-root", "exec", "oxfmt", params.build_area‿abs], cwd‿abs).catch(
			(err: unknown) => {
				// best-effort: formatting only matters for readable diffs of the generated sources
				console.warn(`⚠️ formatting failed, continuing anyway`, err)
			},
		),
	)

	// we expect the build script to clean its output dir first, not our concern
	await ೱrun_step(`Building…`, () => ೱspawnⵧlive_output("pnpm", ["run", params.build_script], cwd‿abs))

	await ೱrun_step(`Publishing to the final public dir…`, async () => {
		if (!nodeꓽfs.statSync(params.build_output‿abs, { throwIfNoEntry: false })?.isDirectory()) {
			throw new Error(
				`--build-output: "${params.build_output‿abs}" doesn't exist after running the build script "${params.build_script}"`,
			)
		}
		const built_files = await ೱloadꓽfiles(params.build_output‿abs)

		// the build's output wins: its .html reference the hashed, bundled assets
		await ೱwriteꓽfile_map(mergeꓽfiles_maps(served_files, built_files), params.final_public‿abs, { rm: true })
	})
}

/////////////////////////////////////////////////

function parseꓽcli_args(argv: readonly string[]): RawReleaseArgs {
	const { values } = parseArgs({
		args: [...argv],
		options: CLI_OPTIONS,
		strict: true,
		allowPositionals: false,
	})

	const missing_option_names = (Object.keys(CLI_OPTIONS) as CliOptionName[]).filter((name) => !values[name]?.trim())
	if (missing_option_names.length > 0) {
		throw new Error(
			`Missing mandatory param(s): ${missing_option_names.map((name) => `--${name}`).join(", ")}\n${USAGE}`,
		)
	}

	return values as RawReleaseArgs
}

async function resolveꓽrelease_params(raw: RawReleaseArgs, cwd: string): Promise<ReleaseSpec> {
	const cwd‿abs = nodeꓽpath.resolve(cwd)
	const packageᐧjson_path‿abs = nodeꓽpath.join(cwd‿abs, "package.json")
	const scripts = readꓽpackageᐧjson_scripts(packageᐧjson_path‿abs)

	return {
		cwd‿abs,
		mode: toꓽrelease_mode(raw.mode),
		spec: await loadꓽspec(resolveꓽspec_reference(raw["spec-from"], cwd‿abs)),
		build_area‿abs: resolveꓽdir_safe_to_wipe(raw["build-area"], cwd‿abs, "--build-area"),
		clean_script: assertꓽscript_exists(raw["clean-script"], scripts, packageᐧjson_path‿abs, "--clean-script"),
		build_script: assertꓽscript_exists(raw["build-script"], scripts, packageᐧjson_path‿abs, "--build-script"),
		build_output‿abs: nodeꓽpath.resolve(cwd‿abs, raw["build-output"]),
		final_public‿abs: resolveꓽdir_safe_to_wipe(raw["final-public"], cwd‿abs, "--final-public"),
	}
}

function ensureꓽdir(dir‿abs: PathⳇAbsolute): void {
	nodeꓽfs.mkdirSync(dir‿abs, { recursive: true })
}

function toꓽdisplayable_params(params: ReleaseSpec): Record<string, string | undefined> {
	return {
		cwd: params.cwd‿abs,
		mode: params.mode,
		"spec / title": params.spec.title,
		"spec / canonical url": params.spec.urlⵧcanonical,
		"build area": params.build_area‿abs,
		"clean script": params.clean_script,
		"build script": params.build_script,
		"build output": params.build_output‿abs,
		"final public": params.final_public‿abs,
	}
}

/////////////////////////////////////////////////

async function ೱrun_step<Result>(title: string, ೱstep: () => Promise<Result>): Promise<Result> {
	console.group(title)
	try {
		return await ೱstep()
	} finally {
		console.groupEnd()
	}
}

async function ೱspawnⵧlive_output(command: string, args: readonly string[], cwd‿abs: PathⳇAbsolute): Promise<void> {
	await ೱspawnCorrectly<void>({
		spawnCommand: command,
		spawnArgs: [...args],
		spawnOptions: { cwd: cwd‿abs },
		onStdout: (_, stdout_fragment) => {
			process.stdout.write(stdout_fragment)
		},
	})
}

/////////////////////////////////////////////////

// those dirs get wiped (rm -rf) before being written
// → refuse obviously catastrophic values, ex. "--build-area=." would wipe the calling package
function resolveꓽdir_safe_to_wipe(raw: string, cwd‿abs: PathⳇAbsolute, option_label: string): PathⳇAbsolute {
	const dir‿abs = nodeꓽpath.resolve(cwd‿abs, raw)
	const relpath_from_dir_to_cwd = nodeꓽpath.relative(dir‿abs, cwd‿abs)
	const isꓽcwd_or_ancestor_of_cwd =
		!relpath_from_dir_to_cwd ||
		(!relpath_from_dir_to_cwd.startsWith("..") && !nodeꓽpath.isAbsolute(relpath_from_dir_to_cwd))
	if (isꓽcwd_or_ancestor_of_cwd) {
		throw new Error(
			`${option_label}: "${raw}" resolved to "${dir‿abs}" which is the cwd or one of its parents, refusing to wipe it`,
		)
	}

	return dir‿abs
}

function readꓽpackageᐧjson_scripts(packageᐧjson_path‿abs: PathⳇAbsolute): Readonly<Record<string, string>> {
	const packageᐧjson = JSON.parse(nodeꓽfs.readFileSync(packageᐧjson_path‿abs, "utf8")) as {
		scripts?: Record<string, string>
	}

	return packageᐧjson.scripts ?? {}
}

function toꓽrelease_mode(raw: string): ReleaseMode {
	if (!isꓽrelease_mode(raw)) {
		throw new Error(`--mode: unknown mode "${raw}", expected one of: ${MODES.join(", ")}`)
	}
	if (raw === "semver") {
		throw new Error(`--mode: "semver" is not implemented yet`)
	}

	return raw
}

function isꓽrelease_mode(raw: string): raw is ReleaseMode {
	return (MODES as readonly string[]).includes(raw)
}

async function loadꓽspec(spec_reference: SpecReference): Promise<Immutable<WebPropertySpec>> {
	const { module_specifier, export_name, module_path‿abs } = spec_reference
	const spec_label = `"${module_specifier}.${export_name}"`

	const module_namespace: Readonly<Record<string, unknown>> = await import(pathToFileURL(module_path‿abs).href).catch(
		(err: unknown) => {
			throw new Error(`--spec-from: failed to import module "${module_specifier}" from "${module_path‿abs}"`, {
				cause: err,
			})
		},
	)
	if (!Object.hasOwn(module_namespace, export_name)) {
		throw new Error(
			`--spec-from: module "${module_specifier}" has no export "${export_name}", available: ${Object.keys(module_namespace).join(", ")}`,
		)
	}

	try {
		return parseꓽWebPropertySpec(module_namespace[export_name])
	} catch (err) {
		throw new Error(`--spec-from: ${spec_label} is not a valid WebPropertySpec`, { cause: err })
	}
}

// format: `<module specifier>.<export name>`
// we split on the LAST dot since module specifiers may legitimately contain dots (ex. "lodash.merge")
function resolveꓽspec_reference(raw: string, cwd‿abs: PathⳇAbsolute): SpecReference {
	const last_dot_index = raw.lastIndexOf(".")
	const module_specifier = raw.slice(0, last_dot_index)
	const export_name = raw.slice(last_dot_index + 1)
	if (last_dot_index < 0 || !module_specifier || !export_name) {
		throw new Error(`--spec-from: expected "<module specifier>.<export name>", got "${raw}"`)
	}

	return {
		module_specifier,
		export_name,
		module_path‿abs: resolveꓽmodule_from(module_specifier, cwd‿abs),
	}
}

// resolve as if imported by the calling package, since the spec is a dependency of the caller, not of this bin
function resolveꓽmodule_from(module_specifier: string, cwd‿abs: PathⳇAbsolute): PathⳇAbsolute {
	const require_from_cwd = createRequire(nodeꓽpath.join(cwd‿abs, "package.json"))
	try {
		return require_from_cwd.resolve(module_specifier)
	} catch (err) {
		throw new Error(
			`--spec-from: cannot resolve module "${module_specifier}" from "${cwd‿abs}" (is it a dependency of the calling package?)`,
			{ cause: err },
		)
	}
}

function assertꓽscript_exists(
	script_name: string,
	scripts: Readonly<Record<string, string>>,
	packageᐧjson_path‿abs: PathⳇAbsolute,
	option_label: string,
): string {
	if (!scripts[script_name]) {
		throw new Error(`${option_label}: no script "${script_name}" in "${packageᐧjson_path‿abs}"`)
	}

	return script_name
}

/////////////////////////////////////////////////

import * as nodeꓽfs from "node:fs"
import { createRequire } from "node:module"
import * as nodeꓽpath from "node:path"
import { pathToFileURL } from "node:url"
import { parseArgs, type ParseArgsConfig } from "node:util"

import {
	ೱloadꓽfiles,
	ೱwriteꓽfile_map,
	getꓽwebᝍpropertyᝍbundle,
	getꓽsubpath,
	mergeꓽfiles_maps,
} from "@web-property-outfitter/generator--website-entry-points"
import { type WebPropertySpec, parseꓽWebPropertySpec } from "@web-property-outfitter/input"

import { assert } from "@monorepo-private/assert"
import { ೱspawnCorrectly } from "@monorepo-private/spawn-correctly"
import { getꓽUTC_timestamp‿ms } from "@monorepo-private/timestamps"
import type { Immutable, PathⳇAbsolute } from "@monorepo-private/ts--types"
