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
import { TierProps } from "../../../../utils/types";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";

interface DeleteTier {
  selectedTier: TierProps | undefined;
  setSelectedTier: Dispatch<SetStateAction<TierProps | undefined>>;
  isOpen: boolean;
  onClose: () => void;
  refetchTiers: () => void;
}

const DeleteTierAlert = ({
  selectedTier,
  setSelectedTier,
  isOpen,
  onClose,
  refetchTiers,
}: DeleteTier) => {
  const alertRef = useRef<HTMLButtonElement>(null);

  const {
    mutate: deleteTier,
    error: deleteError,
    isPending: isDeleteTierLoading,
  } = useMutation({
    mutationFn: async (tierId: number) => axios.delete(`/api/tiers/${tierId}`),
    onError: () => {
      console.error(deleteError);
    },
    onSuccess: () => (refetchTiers(), onClose()),
  });

  const cancelDeleteTier = () => {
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
          {isDeleteTierLoading ? (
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
                    Are you sure you want to delete the tier?
                  </Text>
                </Flex>
              </AlertDialogBody>
              <AlertDialogFooter>
                <Button
                  colorScheme="red"
                  mr={3}
                  onClick={() => selectedTier && deleteTier(selectedTier.id)}
                >
                  Delete
                </Button>
                <Button onClick={cancelDeleteTier}>Cancel</Button>
              </AlertDialogFooter>
            </>
          )}
        </Box>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteTierAlert;
