import { useTheme } from "@mui/material/styles";
import { useMediaQuery } from "@mui/material";
import AppbarDesktop from "./AppbarDesktop";
import AppbarMobile from "./AppbarMobile";
import useDialogModal from "../../Hooks/useDialogModal";
import Login from "../login";
import { firebasedb } from "../../services/firebase/db";

export default function Appbar() {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.down('md'));
  const [LoginDialog, showLoginDialog] = useDialogModal(Login)

  const handleLogin = () =>{
    showLoginDialog();
  }

  const handleLogout = async () =>{
    await firebasedb.logout();
  }

  return (
    <>
    <LoginDialog />
      {matches ? <AppbarMobile onLoginClick={handleLogin}  onLogoutClick={handleLogout} matches={matches}/> : 
      <AppbarDesktop onLoginClick={handleLogin} onLogoutClick={handleLogout} matches={matches}/>}
    </>
  );
}