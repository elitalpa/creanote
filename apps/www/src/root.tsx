import App from "./App"
import { CommandProvider } from "@/components/command-context"
import { ThemeProvider } from "@/components/theme-provider"

export function Root() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="creanote-ui-theme">
      <CommandProvider>
        <App />
      </CommandProvider>
    </ThemeProvider>
  )
}
