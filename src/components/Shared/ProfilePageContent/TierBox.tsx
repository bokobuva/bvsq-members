// import React, { ReactNode } from "react";
// import { Box } from "@chakra-ui/react";
import StyledBox from "../StyledBox/StyledBox";
import { Image } from "@chakra-ui/react";
import Logo from "../../../static/logo.png";

interface TierBoxProps {
  src: string;
}



const TierBox = ({ src }: TierBoxProps) => {
  const STYLES = {
    imgStyles: {
      filter: src ? "none" : "grayscale(95%) brightness(20%)"
    }
  }
  return (
    <StyledBox
      as="div"
      sx={{
        padding: 0,
        backgroundColor: "#0b0d0d",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Image
        src={src || Logo}
        width="130px"
        maxH="160px"
        alt="Image of the team logo"
        sx={STYLES.imgStyles}
      />
    </StyledBox>
  );
};

export default TierBox;
