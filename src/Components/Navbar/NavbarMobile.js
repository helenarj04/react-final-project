import React from "react";
import { NavbarContainer, NavbarHeader } from "../../Styles/navbar";
import { IconButton } from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import Actions from "./Actions";

export default function NavbarMobile({ matches }) {
  return (
    <>
      <NavbarContainer>
        <IconButton>
            <MenuIcon/>
        </IconButton>
        <NavbarHeader textAlign={'center'} variant="h4">
            My Bags

        </NavbarHeader>
        <IconButton>
            <SearchIcon/>
        </IconButton>
        <Actions matches={matches} />
      </NavbarContainer>
    </>
  );
}
