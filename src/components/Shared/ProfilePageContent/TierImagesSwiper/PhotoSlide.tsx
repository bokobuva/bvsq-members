import { useState } from "react";
import {
  Modal,
  ModalOverlay,
  ModalCloseButton,
  ModalContent,
  useDisclosure,
  Box,
  Image,
  Text,
  Button,
  Tooltip
} from "@chakra-ui/react";
import { TierImageProps } from "../../../../utils/types";
import { FullScreenIcon, TrashCanIcon } from "../../../../utils/icons";
import { Link } from "react-router-dom";
import DeleteItemAlert from "../Modals/DeleteItemAlert";

const generateStyles = () => ({
  photoSlideContainer: {
    width: "100%",
    // aspectRatio: '16/9',
    overflow: "hidden",

    display: "flex",
    alignItems: "center",
    left: "2rem",
    borderRadius: "0.5rem",
  },
  imageContainer: {
    width: "100%",
    aspectRatio: "1/1",
    overflow: "hidden",
    position: "relative",
    borderRadius: "0.5rem",
    maxHeight: "300px",
    maxWidth: "250px",
  },
  image: {
    // height: '100%',
    position: "absolute",
    inset: "50%!important",
    top: "70%",
    left: "50%",
    translate: "-50% -30%",
    borderRadius: "0.5rem",
    overflow: "hidden",
    // maxHeight: "300px",
    maxWidth: "250px",
  },
  modalImageContainer: {
    width: "100%",
    aspectRatio: "1/1",
    position: "relative",
    height: "max-content",
    maxWidth: "65dvw",
    maxHeight: "75dvh",
  },
  modalImage: {
    objectFit: "contain",
  },
  modal: {
    position: "absolute",
    maxWidth: "65dvw",
    width: "90%",
    height: "90%",
    maxHeight: "75dvh",
    top: "50%",
    left: "50%",
    translate: "-50% -50%",
    margin: 0,
    display: "flex",
    alignItems: "center",
    backgroundColor: "transparent",
    boxShadow: "none",
    "@media (max-width: 768px)": {
      maxWidth: "90dvw",
    },
  },
  closeButton: {
    width: "20px",
    height: "20px",
    position: "absolute",
    top: "-30px !important",
    right: "-10px !important",
    zIndex: 999,
    transition: "none!important",
    animation: "none!important",
    backgroundColor: "transparent !important;",
    "&>svg>path": {
      fill: "main.white",
    },
    "&:active, &:visited, &:focus, &:focus-within, &:focus-visible, &:target, &:hover":
      {
        transitionProperty: "none !important",
        animation: "none !important",
        backgroundColor: "transparent !important",
      },
    "&:focus-visible": {
      outline: "none !important",
      outlineColor: "transparent",
      boxShadow: "none !important",
      border: "none",
    },
  },
});

interface PhotoSlideProps {
  image: TierImageProps,
  isMyprofile: boolean
}

const PhotoSlide = ({image, isMyprofile }: PhotoSlideProps) => {
  const { onOpen, isOpen, onClose } = useDisclosure();
  const { onOpenDeleteItem, isOpenDeleteItem, onCloseDeleteItem } = useDisclosure();

  const [selectedTierImage, setSelectedTierImage] = useState<TierImageProps | undefined>();
  // const { isDelete, onOpen, onClose } = useDisclosure();


  const STYLES = generateStyles();
  return (
    <Box as="figure" sx={STYLES.photoSlideContainer} >
      <Box as="div" sx={STYLES.imageContainer}>
        <Image
          sx={STYLES.image}
          src={`/cdn/${image.url}`}
          alt="A tier image"
          onClick={onOpen}
          objectFit="fill"
        />
        {/* <Box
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
        </Box> */}
        <Box
          sx={{
            backgroundColor: "rgba(45, 55, 72, 0.7)",
            position: "absolute",
            bottom: 0 ,
            left:0,
            right: 0,
            textAlign: "center",
            color: "white",
          }}
        >
          <Text>{image.title}</Text>
        </Box>
        
      </Box>
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent sx={STYLES.modal}>
          <Box as="div" sx={STYLES.modalImageContainer}>
            <Image
              sx={{ ...STYLES.modalImage, ...STYLES.image }}
              src={`/cdn/${image.url}`}
              alt="A tier image"
              objectFit="fill"
            />
          </Box>
          <ModalCloseButton sx={STYLES.closeButton} />
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default PhotoSlide;
