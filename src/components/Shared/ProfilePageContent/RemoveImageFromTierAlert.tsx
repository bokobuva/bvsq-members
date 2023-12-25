import { Dispatch, SetStateAction, useContext } from "react";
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
import { TierImageProps } from "../../../utils/types";
import { Context } from "../../../context/ContextProvider";

interface RemoveImageFromTier {
  tierId: string;
  selectedTierImage: TierImageProps | {};
  setSelectedTierImage: Dispatch<SetStateAction<TierImageProps | {}>>;
  isOpen: boolean;
  onClose: () => void;
}

const RemoveImageFromTierAlert = ({
  tierId,
  selectedTierImage,
  setSelectedTierImage,
  isOpen,
  onClose,
}: RemoveImageFromTier) => {
  const { tierData, setTierData } = useContext(Context);

  const removeItem = (tierId: string, _imageId: string) => {
    setTierData([
      ...tierData.map((tier) =>
        tier.tierId === tierId
          ? {
              ...tier,
              arr: tier.arr.filter((image) => image.imageId !== _imageId),
            }
          : tier
      ),
    ]);

    setSelectedTierImage({});
    onClose();
  };

  const cancelRemoveItem = () => {
    setSelectedTierImage({});
    onClose();
  };

  return (
    <AlertDialog
      motionPreset="slideInBottom"
      onClose={onClose}
      isOpen={isOpen}
      isCentered
    >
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
            onClick={() => removeItem(tierId, selectedTierImage.imageId)}
          >
            Remove
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default RemoveImageFromTierAlert;
