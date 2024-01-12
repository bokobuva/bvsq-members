import StyledBox from "../StyledBox/StyledBox";
import {
  Image,
  Box,
  Text
} from "@chakra-ui/react";
import { AddIcon } from "@chakra-ui/icons";
// import { TierProps } from "../../../utils/types";
import Logo from "../../../static/logo.png";

interface TierImageBoxProps {
  // isOpenAddImageDialog: boolean,
  // refetchTiers: () => void;
  // tier: TierProps;
  // onCloseAddImageDialog: () => void,
  onOpenAddImageDialog: () => void
}

const STYLES = {
  imgStyles: {
    filter: "grayscale(95%) brightness(35%)",
    backfaceVisibility: "hidden",
    transition: "0.5s ease",
  },
  iconBtnStyles: {
    backgroundColor: "#0b0d0d",
    color: "white",
    right: 0,
    fontSize: "0.75rem",
    paddingInlineStart: "0.25rem",
    paddingInlineEnd: "0.25rem",
    height: "1.5rem",
    minWidth: "1.5rem",
    "&:hover": {
      color: "#000",
    },
  },
};

const UploadImageBox = ({ onOpenAddImageDialog }: TierImageBoxProps) => {

  return (
    <>
      <StyledBox
        as="div"
        sx={{
          padding: 0,
          backgroundColor: "#0b0d0d",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
          height: "156px",
          "&:hover": {
            cursor: "pointer",
            "& div": {
              opacity: 1,
            },
            "& img": {
              opacity: "0.3",
            },
          },
        }}
        
      >
        <Image
          src={Logo}
          maxH="140px"
          alt="Tier image"
          sx={STYLES.imgStyles}
          onClick={() => onOpenAddImageDialog()}
        />
        <Box
          sx={{
            transition: ".5s ease",
            opacity: 1,
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            display: "felx",
            justifyContent: "center",
            "& a": {
              padding: 0,
              "&:hover": {
                backgroundColor: "rgba(0, 0, 0, 1)",
              },
            },
            "& button": {
              marginTop: "2rem",
            },
          }}
          as="button" onClick={() => onOpenAddImageDialog()}
        >
          <Box>
            <Text>Add item</Text>
            <AddIcon color="white" />
          </Box>
        </Box>
      </StyledBox>
      
    </>
  );
};

export default UploadImageBox;
