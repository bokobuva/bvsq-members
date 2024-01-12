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
} from "@chakra-ui/react";
import { TierImageProps } from "../../../../utils/types";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";

interface RemoveImageFromTier {
  selectedTierImage: TierImageProps | undefined;
  setSelectedTierImage: Dispatch<SetStateAction<TierImageProps | undefined>>;
  isOpen: boolean;
  onClose: () => void;
  refetchTiers: () => void
}

const RemoveImageFromTierAlert = ({
  selectedTierImage,
  setSelectedTierImage,
  isOpen,
  onClose,
  refetchTiers
}: RemoveImageFromTier) => {

  const alertRef = useRef<HTMLButtonElement>(null)

  const { mutate: deleteImage, error: imageError, isPending: isDeleteImageLoading } = useMutation({
    mutationFn: async (imageId: number) => 
      axios.delete(`/api/tiers-image/${imageId}`),
    onError: () => {
      console.error(imageError);
    },
    onSuccess: () => (refetchTiers(), onClose())
  })

  const cancelRemoveItem = () => {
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
      {isDeleteImageLoading && <Text>Deleting image...</Text>}
      <AlertDialogOverlay />
      <AlertDialogContent>
        <AlertDialogHeader>Remove image from tier</AlertDialogHeader>
        <AlertDialogBody>
          <Flex alignItems="center">
            <Text marginLeft="2rem">
              Are you sure you want to remove the image from tier?
            </Text>
          </Flex>
        </AlertDialogBody>
        <AlertDialogFooter>
          <Button onClick={cancelRemoveItem}>Cancel</Button>
          <Button
            colorScheme="red"
            ml={3}
            onClick={() => (selectedTierImage && deleteImage(selectedTierImage.id))}
          >
            Remove
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default RemoveImageFromTierAlert;
