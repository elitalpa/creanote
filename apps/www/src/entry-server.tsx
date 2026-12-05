import { StrictMode } from "react"
import { renderToString } from "react-dom/server"
import { Root } from "./root"

export function render() {
  return renderToString(
    <StrictMode>
      <Root />
    </StrictMode>,
  )
}
