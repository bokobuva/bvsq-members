import { useState } from "react";
import StyledBox from "../StyledBox/StyledBox";
import { Image, Box, Button, Tooltip, useDisclosure, Text, VStack } from "@chakra-ui/react";
import { TierImageProps } from "../../../utils/types";
import { Link } from "react-router-dom";
import { TrashCanIcon } from "../../../utils/icons";
import { FullScreenIcon } from "../../../utils/icons";
import RemoveImageFromTierAlert from "./Modals/RemoveImageFromTierAlert";

interface TierImageBoxProps {
  image: TierImageProps;
  refetchTiers: () => void,
  isMyprofile: boolean;
}

const TierImageBox = ({
  isMyprofile,
  image,
  refetchTiers
}: TierImageBoxProps) => {
  const STYLES = {
    imgStyles: {
      filter: image.id ? "none" : "grayscale(95%) brightness(20%)",
      backfaceVisibility: "hidden",
      transition: "0.5s ease",
    },
  };

  const [selectedTierImage, setSelectedTierImage] = useState<TierImageProps | undefined>();
  const { isOpen, onOpen, onClose } = useDisclosure();
  
  return (
    <>
      <VStack>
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
            margin: "0 auto",
            "&:hover": {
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
            src={`/cdn/${image.url}`}
            maxH="140px"
            alt="Tier image"
            sx={STYLES.imgStyles}
          />
          <Box
            sx={{
              transition: ".5s ease",
              opacity: 0,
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
          >
            <Tooltip
              label="View image in full size"
              hasArrow
              size="xs"
              placement="top"
            >
              <Box
                maxWidth="1.5rem"
                as={Link}
                target="_blank"
                to={`/auth/${image.id}`}
              >
                <FullScreenIcon />
              </Box>
            </Tooltip>
            {isMyprofile && (
              <Button
                aria-label="Delete"
                w="fit-content"
                p="0.15rem"
                size="xs"
                color="white"
                bg="none"
                border="1px solid darkGrey"
                textAlign="center"
                _hover={{
                  backgroundColor: "rgba(0, 0, 0, 0.6)",
                }}
                onClick={() => {
                  onOpen();
                  setSelectedTierImage(image);
                }}
              >
                <TrashCanIcon />
              </Button>
            )}
          </Box>
        </StyledBox>
        <Text color="white">{image.title}</Text>
      </VStack>
      
      {isOpen && (
        <RemoveImageFromTierAlert
          selectedTierImage={selectedTierImage}
          setSelectedTierImage={setSelectedTierImage}
          isOpen={isOpen}
          onClose={onClose}
          refetchTiers={refetchTiers}
        />
      )}
    </>
  );
};

export default TierImageBox;
