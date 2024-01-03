import React from 'react'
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

interface AddImageProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddTierImageDialog = ({isOpen, onClose}: AddImageProps) => {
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
          {/* <Button onClick={cancelRemoveItem}>Cancel</Button> */}
          <Button
            colorScheme="red"
            ml={3}
            // onClick={() => removeItem(tierId, selectedTierImage.imageId)}
          >
            Remove
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default AddTierImageDialog