import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"

const config = defineConfig({
  theme: {
    semanticTokens: {
      colors: {
        bg: {
          DEFAULT: {
            value: { _light: "white", _dark: "#191d25" },
          },
        },
      },
    },
  },
})

export const system = createSystem(defaultConfig, config)