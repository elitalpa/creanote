import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import "@fontsource-variable/inter"
import "./index.css"
import { Root } from "./root"

const container = document.getElementById("root")!
const app = (
  <StrictMode>
    <Root />
  </StrictMode>
)

// Production HTML is prerendered at build time (see scripts/prerender.js)
if (container.firstElementChild) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
