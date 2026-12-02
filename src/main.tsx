import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { App } from "./app"
import "@fontsource/newsreader/latin-400.css"
import "@fontsource/newsreader/latin-500.css"
import "@fontsource/newsreader/latin-400-italic.css"
import "@fontsource/newsreader/latin-ext-400.css"
import "@fontsource/newsreader/latin-ext-500.css"
import "@fontsource/inter/latin-500.css"
import "@fontsource/inter/latin-600.css"
import "./index.css"

const root = document.getElementById("root")
if (!root) {
  throw new Error("Missing #root element")
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
