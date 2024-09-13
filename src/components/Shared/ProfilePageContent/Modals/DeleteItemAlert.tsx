import { Dispatch, SetStateAction, useRef } from "react";
import {
  Flex,
  Text,
  AlertDialog,
  AlertDialogOverlay,
  AlertDialogHeader,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogFooter,
  Button,
  Spinner,
  Box,
} from "@chakra-ui/react";
import { TierImageProps } from "../../../../utils/types";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";

interface DeleteItem {
  selectedTierImage: TierImageProps | undefined;
  setSelectedTierImage: Dispatch<SetStateAction<TierImageProps | undefined>>;
  isOpen: boolean;
  onClose: () => void;
  refetchTiers: () => void;
}

const DeleteItemAlert = ({
  selectedTierImage,
  setSelectedTierImage,
  isOpen,
  onClose,
  refetchTiers,
}: DeleteItem) => {
  const alertRef = useRef<HTMLButtonElement>(null);

  const {
    mutate: deleteImage,
    error: imageError,
    isPending: isDeleteImageLoading,
  } = useMutation({
    mutationFn: async (imageId: number) =>
      axios.delete(`/api/tiers-image/${imageId}`),
    onError: () => {
      console.error(imageError);
    },
    onSuccess: () => (refetchTiers(), onClose()),
  });

  const cancelDeleteItem = () => {
    setSelectedTierImage(undefined);
    onClose();
  };

  return (
    <AlertDialog
      motionPreset="slideInBottom"
      onClose={onClose}
      isOpen={isOpen}
      isCentered
      leastDestructiveRef={alertRef}
    >
      <AlertDialogOverlay />
      <AlertDialogContent>
        <Box
          sx={{
            backgroundColor: "darkGrey",
            borderRadius: "0.5rem",
            overflow: "hidden",
          }}
        >
          <AlertDialogHeader>Delete Confirmation</AlertDialogHeader>
          {isDeleteImageLoading ? (
            <>
              <AlertDialogBody>
                <Flex justify="center">
                  <Spinner size="lg" />
                  <Text ml="1.5rem">Deleting...</Text>
                </Flex>
              </AlertDialogBody>
              <AlertDialogFooter height="4.5rem" />
            </>
          ) : (
            <>
              <AlertDialogBody>
                <Flex alignItems="center">
                  <Text marginLeft="2rem">
                    Are you sure you want to delete the image from tier?
                  </Text>
                </Flex>
              </AlertDialogBody>
              <AlertDialogFooter>
                <Button
                  colorScheme="red"
                  mr={3}
                  onClick={() =>
                    selectedTierImage && deleteImage(selectedTierImage.id)
                  }
                >
                  Delete
                </Button>
                <Button onClick={cancelDeleteItem}>Cancel</Button>
              </AlertDialogFooter>
            </>
          )}
        </Box>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteItemAlert;
