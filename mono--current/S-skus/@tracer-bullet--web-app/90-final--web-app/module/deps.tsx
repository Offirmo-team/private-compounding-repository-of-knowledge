// fake file for declaring deps

// because Vite react plugin expects React to be a root dep
import "react-dom"
import "react"
// because autoops can't read HTML yet TODO 1D
import "@tracer-bullet--web-app/web-core"
import "@monorepo-private/css--framework"
// needed for the script (TODO should be dep)
import "@tracer-bullet--web-app/web-property"
