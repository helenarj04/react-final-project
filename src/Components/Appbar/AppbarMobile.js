import { AppbarContainer, AppbarHeader } from "../../Styles/appbar";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import Actions from "./Actions";
import { IconButton } from "@mui/material";
import { useUIContext } from "../../Context/ui";

export default function AppbarMobile({ matches, onLoginClick, onLogoutClick }) {
  const { setDrawerOpen, setShowSearchBox } = useUIContext();
  return (
    <AppbarContainer>
      <IconButton onClick={() => setDrawerOpen(true)}>
        <MenuIcon />
      </IconButton>
      <AppbarHeader textAlign={"center"} variant="h4">
        My Bags
      </AppbarHeader>
      <IconButton onClick={() => setShowSearchBox(true)}>
        <SearchIcon />
      </IconButton>
      <Actions matches={matches} onLogin={onLoginClick} onLogout={onLogoutClick}/>
    </AppbarContainer>
  );
}