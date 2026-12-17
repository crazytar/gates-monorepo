import { vars } from "nativewind";

export const config = {
  light: vars({
    // Base colors
    "--background": "255 255 255", // White background
    "--foreground": "10 10 10", // Almost black text

    // Primary brand color
    "--primary": "59 130 246", // Blue-500
    "--primary-foreground": "255 255 255", // White text on primary

    // Secondary color
    "--secondary": "245 245 245", // Gray-100
    "--secondary-foreground": "23 23 23", // Dark text on secondary

    // Accent color
    "--accent": "251 146 60", // Orange-400
    "--accent-foreground": "255 255 255", // White text on accent

    // Muted elements
    "--muted": "245 245 245", // Gray-100
    "--muted-foreground": "115 115 115", // Gray-500

    // Destructive/error color
    "--destructive": "239 68 68", // Red-500

    // Component backgrounds
    "--card": "255 255 255", // White cards
    "--popover": "255 255 255", // White popovers
    "--popover-foreground": "10 10 10", // Dark text in popovers

    // Borders and inputs
    "--border": "229 229 229", // Gray-200
    "--input": "229 229 229", // Gray-200
    "--ring": "59 130 246", // Blue-500 focus ring
  }),

  dark: vars({
    // Base colors
    "--background": "10 10 10", // Almost black background
    "--foreground": "250 250 250", // Almost white text

    // Primary brand color (inverted for dark mode)
    "--primary": "147 197 253", // Blue-300
    "--primary-foreground": "23 23 23", // Dark text on primary

    // Secondary color
    "--secondary": "38 38 38", // Gray-800
    "--secondary-foreground": "250 250 250", // Light text on secondary

    // Accent color
    "--accent": "251 146 60", // Orange-400
    "--accent-foreground": "255 255 255", // White text on accent

    // Muted elements
    "--muted": "38 38 38", // Gray-800
    "--muted-foreground": "161 161 161", // Gray-400

    // Destructive/error color
    "--destructive": "252 165 165", // Red-300

    // Component backgrounds
    "--card": "23 23 23", // Dark cards
    "--popover": "23 23 23", // Dark popovers
    "--popover-foreground": "250 250 250", // Light text in popovers

    // Borders and inputs
    "--border": "46 46 46", // Gray-700
    "--input": "46 46 46", // Gray-700
    "--ring": "147 197 253", // Blue-300 focus ring
  }),
};
