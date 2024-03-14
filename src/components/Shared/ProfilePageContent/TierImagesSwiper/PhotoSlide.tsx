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
  Tooltip,
  IconButton,
  Flex,
} from "@chakra-ui/react";
import { TierImageProps } from "../../../../utils/types";
import { TrashCanIcon } from "../../../../utils/icons";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

const generateStyles = () => ({
  photoSlideContainer: {
    width: "100%",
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
    position: "absolute",
    inset: "50%!important",
    top: "70%",
    left: "50%",
    translate: "-50% -30%",
    borderRadius: "0.5rem",
    overflow: "hidden",
    maxWidth: "250px",
  },
  modalImageContainer: {
    width: "100%",
    aspectRatio: "1/1",
    position: "relative",
    height: "fit-content",
    // maxWidth: "65dvw",
    // maxHeight: "75dvh",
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
  iconBtnStyles: {
    backgroundColor: "#0b0d0d",
    color: "white",
    position:"absolute",
    bottom: 0,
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
});

interface PhotoSlideProps {
  image: TierImageProps,
  isMyProfile: boolean
  refetchTiers: () => void;
}

const PhotoSlide = ({image, isMyProfile, refetchTiers}: PhotoSlideProps) => {
  const { onOpen, isOpen, onClose } = useDisclosure();
  const [isDeleteImage, setIsDeleteImage] = useState<boolean>(false)
  
  const { mutate, error: imageError } = useMutation({
    mutationFn: async (imageId: number) =>
      axios.delete(`/api/tiers-image/${imageId}`),
    onError: () => {
      console.error(imageError);
    },
    onSuccess: () => (refetchTiers(), onClose()),
  });

  const cancelDeleteItem = () => {
    setIsDeleteImage(false)
  };

  const deleteImage = () => {
    mutate(image.id)
    onClose()
  }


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
      <Modal 
        isOpen={isOpen} 
        onClose={() => (onClose(), cancelDeleteItem())}
      >
        <ModalOverlay 
          bg='blackAlpha.800'
          opacity="0.7"
        />
        <ModalContent sx={STYLES.modal}>
          
          
          <Box as="div" sx={STYLES.modalImageContainer}>
            <Image
              sx={{ ...STYLES.modalImage, ...STYLES.image }}
              src={`/cdn/${image.url}`}
              alt="A tier image"
              objectFit="fill"
            />
            {isMyProfile &&
              <Tooltip label="Delete Item" size="xs" placement="top">
                <IconButton
                  aria-label="Delete Item"
                  sx={{ ...STYLES.iconBtnStyles, minWidth: "1.5rem"}}
                  onClick={() => setIsDeleteImage(true)}
                  icon={<TrashCanIcon />}
                  isDisabled={isDeleteImage}
                />
              </Tooltip>}
          </Box>
          {isDeleteImage && (
            <Box textAlign="center">
              <Text color="white">Are you sure you want to delete the image?</Text>
              <Flex justify="center">

                <Button
                  colorScheme="red"
                  mr={3}
                  onClick={deleteImage}
                >
                  Delete
                </Button>
                <Button onClick={cancelDeleteItem}>Cancel</Button>
              </Flex>
            </Box>
          )}
          <ModalCloseButton sx={STYLES.closeButton} />
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default PhotoSlide;
