import { createTheme } from "@mui/material";

const family = [
  "'Open Sans'",
  "Verdana",
  "Geneva",
  "Tahoma",
  "sans-serif",
].join(", ");

const { breakpoints, shadows, typography } = createTheme({
  typography: { fontSize: 14 },
});

const squonkPalette = {
  primary: {
    light: "rgba(255, 125, 102, 1)",
    main: "rgba(229, 74, 59, 1)",
    dark: "rgba(172, 7, 19, 1)",
    contrastText: "#fff",
  },
  secondary: {
    light: "rgba(225, 255, 255, 1)",
    main: "rgba(175, 207, 207, 1)",
    dark: "rgba(127, 158, 158, 1)",
    contrastText: "#fff",
  },
  error: {
    light: "#e1a436",
    main: "#cc7013",
    dark: "#c15b0f",
    contrastText: "#fff",
  },
  success: {
    light: "#5efc82",
    main: "#00c853",
    dark: "#009624",
    contrastText: "#fff",
  },
};

const baseTheme = createTheme({
  cssVariables: {
    nativeColor: true,
    colorSchemeSelector: ".mode-%s",
  },

  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: shadows[1],
        },
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: 80,
        },
        regular: {
          [breakpoints.up("xs")]: {
            minHeight: 80,
          },
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: "none",
          [breakpoints.up("xs")]: {
            minWidth: 120,
          },
        },
        textColorInherit: {
          opacity: 1,
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          minHeight: 60,
        },
        flexContainer: {
          height: "100%",
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          ":hover": {
            backgroundColor: theme.vars.palette.action.hover,
          },
        }),
      },
    },
    MuiPaper: {
      styleOverrides: {
        elevation1: {
          boxShadow:
            "0 0 0 1px rgba(63,63,68,0.05), 0 1px 3px 0 rgba(63,63,68,0.15)",
        },
        elevation2: {
          boxShadow:
            "0 0 0 1px rgba(63,63,68,0.05), 0 1px 3px 0 rgba(63,63,68,0.15)",
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        // The theme being built, not the throwaway one above: that carries MUI's Roboto body1 and
        // a light-only divider.
        root: ({ theme }) => ({
          ...theme.typography.body1,
          borderBottom: `1px solid ${theme.vars.palette.divider}`,
        }),
      },
    },
    MuiTypography: {
      styleOverrides: {
        gutterBottom: {
          marginBottom: 8,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        sizeSmall: {
          lineHeight: 1.3,
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
        size: "small",
      },
    },
    MuiButton: {
      defaultProps: {
        disableRipple: true,
        disableFocusRipple: true,
      },
    },
    MuiTooltip: {
      defaultProps: {
        arrow: true,
      },
    },
  },

  typography: {
    fontSize: 14,
    fontFamily: family,
    h1: {
      fontFamily: family,
      fontWeight: 600,
      fontSize: typography.pxToRem(45),
      lineHeight: typography.pxToRem(50),
    },
    h2: {
      fontFamily: family,
      fontWeight: 600,
      fontSize: typography.pxToRem(29),
      lineHeight: typography.pxToRem(32),
    },
    h3: {
      fontFamily: family,
      fontWeight: 600,
      fontSize: typography.pxToRem(24),
      lineHeight: typography.pxToRem(28),
    },
    h4: {
      fontFamily: family,
      fontWeight: 600,
      fontSize: typography.pxToRem(20),
      lineHeight: typography.pxToRem(24),
    },
    h5: {
      fontFamily: family,
      fontWeight: 600,
      fontSize: typography.pxToRem(16),
      lineHeight: typography.pxToRem(20),
    },
    h6: {
      fontFamily: family,
      fontWeight: 600,
      fontSize: typography.pxToRem(14),
      lineHeight: typography.pxToRem(20),
    },
    subtitle1: {
      fontFamily: family,
      fontSize: typography.pxToRem(16),
      lineHeight: typography.pxToRem(25),
    },
    subtitle2: {
      fontFamily: family,
      fontWeight: 400,
      fontSize: typography.pxToRem(14),
      lineHeight: typography.pxToRem(21),
    },
    body1: {
      fontFamily: family,
      fontSize: "1rem",
      lineHeight: typography.pxToRem(21),
    },
    body2: {
      fontFamily: family,
      fontSize: typography.pxToRem(12),
      lineHeight: typography.pxToRem(20),
    },
    button: {
      fontFamily: family,
      fontSize: "1rem",
    },
    caption: {
      fontFamily: family,
      fontSize: typography.pxToRem(12),
      lineHeight: typography.pxToRem(13),
    },
    overline: {
      fontFamily: family,
      fontSize: typography.pxToRem(12),
      fontWeight: 500,
      textTransform: "uppercase",
    },
  },

  // Color scheme specific configurations
  colorSchemes: {
    light: {
      palette: {
        mode: "light",
        background: {
          default: "#fafafa",
        },
        ...squonkPalette,
      },
    },
    dark: {
      palette: {
        mode: "dark",
        ...squonkPalette,
      },
    },
  },
});

export default baseTheme;
