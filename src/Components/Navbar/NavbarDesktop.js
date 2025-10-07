import React from "react";
import {MyList, NavbarContainer, NavbarHeader } from "../../Styles/navbar";
import { ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import Actions from "./Actions";

export default function NavbarDesktop({ matches}) {

    
  return (
    <>
    
           <NavbarContainer>
        <NavbarHeader>My Bags</NavbarHeader>
        <MyList type="row">
          <ListItemText primary="Home" />
          <ListItemText primary="Categories" />
          <ListItemText primary="products" />
          <ListItemText primary="Contact Us" />
          <ListItemButton>
            <ListItemIcon>
              <SearchIcon />
            </ListItemIcon>
          </ListItemButton>
        </MyList>
        <Actions matches={matches} />
      </NavbarContainer>

    </>
   

  );
}
