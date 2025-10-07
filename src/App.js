import logo from "./logo.svg";
import "./App.css";
import { Container, Typography, Box, Stack, Grid, Button } from "@mui/material";
import { ThemeProvider } from "@mui/system";
import theme from "./Styles/Theme";
import Banner from "./Components/Banner";
import Products from "./Components/Products";
import Footer from "./Components/footer";
import AppDrawer from "./Components/Drawer";
import Promotions from "./Components/Promotions";
import SearchBox from "./Components/search";
import { useEffect } from "react";
import Cart from "./Components/cart";
import AiChat from "./Components/aichat/aiChat";
import UserProvider from "./Context/ui/User";
import { UIProvider } from "./Context/ui";
import Appbar from "./Components/Appbar";

function App() {
  useEffect(() => {
    document.title = "React Material UI - Home";
  }, []);
  return (
    <ThemeProvider theme={theme}>
      <Container
        disableGutters
        maxWidth="xl"
        sx={{
          background: "#fff",
        }}
      >
        <Stack>
          <UIProvider>
            <UserProvider>
              <Appbar/>
              <Banner />
              <Promotions />
              <SearchBox />
              <Box display="flex" justifyContent="center" sx={{ p: 4 }}>
                <Typography variant="h4">Our Products</Typography>
              </Box>
              <Products />
              <Footer />
              <AppDrawer />
              <Cart />
              <AiChat />
            </UserProvider>
          </UIProvider>
        </Stack>
      </Container>
    </ThemeProvider>
  );
}

export default App;