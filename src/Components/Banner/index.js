import { Typography, useMediaQuery, useTheme } from "@mui/material";
import React from "react";
import {
  BannerContainer,
  BannerContent,
  BannerDescription,
  BannerImage,
  BannerShopButton,
  BannerTitle,
} from "../../Styles/banner";

export default function Banner() {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.down("md"));
  return (
    <>
      <BannerContainer>
        <BannerImage src="/images/banner/banner.png"/> 
        <BannerContent>
          <Typography variant="h6">Huge Collection</Typography>
          <BannerTitle variant="h2">New bags</BannerTitle>
          <BannerDescription variant="subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </BannerDescription>
          <BannerShopButton color="primary">Shop now</BannerShopButton>
        </BannerContent>
      </BannerContainer>
    </>
  );
}
