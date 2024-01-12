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
import { TierProps } from "../../../../utils/types";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";

interface RemoveTier {
  selectedTier: TierProps | undefined
  setSelectedTier: Dispatch<SetStateAction<TierProps | undefined>>;
  isOpen: boolean;
  onClose: () => void;
  refetchTiers: () => void
}

const RemoveTierAlert = ({
  selectedTier,
  setSelectedTier,
  isOpen,
  onClose,
  refetchTiers
}: RemoveTier) => {

  const alertRef = useRef<HTMLButtonElement>(null)

  const { mutate: deleteTier, error: deleteError, isPending: isDeleteTierLoading } = useMutation({
    mutationFn: async (tierId: number) => 
      axios.delete(`/api/tiers/${tierId}`),
    onError: () => {
      console.error(deleteError);
    },
    onSuccess: () => (refetchTiers(), onClose())
  })

  const cancelRemoveItem = () => {
    setSelectedTier(undefined);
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
      {isDeleteTierLoading && <Text>Deleting Tier...</Text>}
      <AlertDialogOverlay />
      <AlertDialogContent>
        <AlertDialogHeader>Remove Tier from from Profile Page</AlertDialogHeader>
        <AlertDialogBody>
          <Flex alignItems="center">
            <Text marginLeft="2rem">
              Are you sure you want to remove the tier?
            </Text>
          </Flex>
        </AlertDialogBody>
        <AlertDialogFooter>
          <Button onClick={cancelRemoveItem}>Cancel</Button>
          <Button
            colorScheme="red"
            ml={3}
            onClick={() => (selectedTier && deleteTier(selectedTier.id))}
          >
            Remove
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default RemoveTierAlert;
