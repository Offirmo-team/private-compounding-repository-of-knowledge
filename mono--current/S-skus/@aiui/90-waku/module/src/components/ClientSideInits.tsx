/////////////////////////////////////////////////
"use client"

export function ClientSideInits() {
	useEffect(() => {
		console.log("Hey from <ClientSideInits /> doing it")
		installꓽoffirmo__framework()

		/////// traces
		const tracerProvider = new TracerProvider()
		trace.setGlobalTracerProvider(tracerProvider)

		/////// context
		const contextManager = new ZoneContextManager().enable()
		context.setGlobalContextManager(contextManager)

		/////// ?
		const propagator = new CompositePropagator({
			propagators: [new W3CTraceContextPropagator(), new W3CBaggagePropagator()],
		})
		propagation.setGlobalPropagator(propagator)

		///////
		registerInstrumentations({
			instrumentations: [
				getWebAutoInstrumentations({
					// load custom configuration for xml-http-request instrumentation
					"@opentelemetry/instrumentation-xml-http-request": {
						clearTimingResources: true,
					},
				}),
			],
		})
	}, [])

	return null
}

/////////////////////////////////////////////////

import { context, propagation, trace } from "@opentelemetry/api"
import { getWebAutoInstrumentations } from "@opentelemetry/auto-instrumentations-web"
import { ZoneContextManager } from "@opentelemetry/context-zone"
import { CompositePropagator, W3CBaggagePropagator, W3CTraceContextPropagator } from "@opentelemetry/core"
import { registerInstrumentations } from "@opentelemetry/instrumentation"
//import { DocumentLoadInstrumentation } from "@opentelemetry/instrumentation-document-load"
import { TracerProvider } from "@opentelemetry/sdk-trace"
import { useEffect } from "react"

import { installꓽoffirmo__framework } from "@monorepo-private/css--framework"
