import React from 'react'
import { ActionIconsContainerDesktop, ActionIconsContainerMobile, MyList } from '../../Styles/navbar'
import { Divider, ListItemButton, ListItemIcon } from '@mui/material'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PersonIcon from '@mui/icons-material/Person';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { Colors } from '../../Styles/Theme';


export default function Actions({matches}) {
    const Component = matches ? ActionIconsContainerMobile : ActionIconsContainerDesktop ;
  return (
    <Component>
    <MyList type='row'>
         {/* <Divider orientation='vertical' flexItem/> */}
        <ListItemButton sx={{
            justifyContent: 'center',
        }}>
            <ListItemIcon sx={{
                display: 'flex',
                justifyContent: 'center',
                color: matches && Colors.secondary
            }}>
                <ShoppingCartIcon />
            </ListItemIcon>
        </ListItemButton>
        <Divider orientation='vertical' flexItem/>

        <ListItemButton sx={{
            justifyContent: 'center',
        }}>
            <ListItemIcon sx={{
                display: 'flex',
                justifyContent: 'center',
                color: matches && Colors.secondary
            }}>
                <PersonIcon />
            </ListItemIcon>
        </ListItemButton>
         <Divider orientation='vertical' flexItem/>

        <ListItemButton sx={{
            justifyContent: 'center',
        }}>
            <ListItemIcon sx={{
                display: 'flex',
                justifyContent: 'center',
                color: matches && Colors.secondary
            }}>
                <FavoriteBorderIcon />
            </ListItemIcon>
        </ListItemButton>

    </MyList>

    </Component>
  )
}
