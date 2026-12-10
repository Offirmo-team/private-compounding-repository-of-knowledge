## Data

Concepts:

- POD: we use POD objects over stateful classes, for a variety of reasons.
  - It's easy to wrap in a sugar class if needed, the opposite not being true.
- "parse, don't validate" https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/
  - parse returns a deep clone or throw
  - safeParse = variant
  - also "Don’t merely check that data satisfies an invariant. Convert it into a type that makes violating that
    invariant impossible (or at least hard)" https://eli.thegreenplace.net/2026/rusty-thoughts-on-parse-dont-validate/
- use conceptual types
  - instead of:
    - `string       + "I checked that it's a UUID"`
    - `number       + "I checked that it's positive"`
    - `T[]          + "I checked that it's non-empty"`
    - `string       + "I checked that it's an email"`
    - `unknown      + "I checked that it looks like User"`
  - prefer conceptual types such as:
    - `UserId`
    - `PositiveInteger`
    - `NonEmptyArray<T>`
    - `EmailAddress`
    - `User`
- zod
- standard schema https://standardschema.dev/

## Validation

### guard

IMPORTANT because we like to put a breakpoint in assert failure, we don't want to try/catch an assert guard to turn it
into a isꓽ

So we use an intermediate `ǃꓽSomeType` + our assertion lib has provision for that:

see recent example [guard.ts](../S-skus/%40web-property-outfitter/10-input/module/src/guard.ts)

```ts
const ǃ = assert_from({ assertꓽshape })

ǃ.forⵧparam({ reference }).check(isꓽobjectⵧdefined_non_array(reference), `should be a k/v object`)
ǃ.forⵧparam({ under_test }).check(isꓽobjectⵧdefined_non_array(under_test), `should be a k/v object`)
if (ǃ.hasꓽissues()) return ǃ
```

#### parseꓽSomeType

#### assertꓽSomeType

Used for internal validations / unit tests.

NOT the same as parseꓽ

#### isꓽSomeType

IMPORTANT semantic isꓽ is for base type -> sub type

NOT the same as parseꓽ
