import React from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline, AppBar, Toolbar, Typography, Box } from "@mui/material";
import Dashboard from "./pages/Dashboard";
import { SnackbarProvider } from "notistack";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#1976d2" },
    secondary: { main: "#9c27b0" },
    background: { default: "#f9f9f9" }
  },
  shape: {
    borderRadius: 8
  }
});

export default function App() {
  return (
    <SnackbarProvider
      anchorOrigin={{ vertical: "top", horizontal: "center" }}
      style={{ marginTop: 70 }}
    >
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppBar
          position="fixed"
          color="primary"
          elevation={1}
          sx={{ width: "100vw", left: 0 }}
        >
          <Toolbar sx={{ justifyContent: "center" }}>
            <Typography variant="h6" sx={{ color: "#fff" }}>
              📚 Book Management Dashboard
            </Typography>
          </Toolbar>
        </AppBar>
        <Box
          sx={{
            mt: 18,
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            width: "100vw",
            minHeight: "100vh"
          }}
        >
          <Box sx={{ width: "100%", maxWidth: 1100 }}>
            <Dashboard />
          </Box>
        </Box>
      </ThemeProvider>
    </SnackbarProvider>
  );
}
