import { useState, useContext } from 'react'
import { Modal, ModalBody, ModalContent, ModalFooter, Button, ModalOverlay, Flex, Spinner, Text } from '@chakra-ui/react'
import Avatar from 'react-avatar-edit'
import axios from 'axios'
import { useMutation } from '@tanstack/react-query'
import { WarningIcon } from '@chakra-ui/icons'
import { Context } from '../../context/ContextProvider'

const STYLES = {
  imageMissingWarning: {
    "& svg": {
      fontSize: "13px",
      margin: "0 0.25rem 0.25rem 0",
      verticalAlign: "sub",
    },
  },
}

interface AvatarImageProps {
  isOpen: boolean,
  onClose: () => void
}

interface ImageResponseProps {
  data: string
}

const AvatarImageComponent = ({isOpen, onClose }: AvatarImageProps ) => {
  const { session, setSession } = useContext(Context)
  const [preview, setPreview] = useState<string | null>(null)
  const [src] = useState()
  const [isMissingImage, setIsMissingImage] = useState<boolean>(false)
  const onCrop = (view: string) => setPreview(view)
  
  const handleCloseModal = () => {
    onClose()
    setPreview(null)
  }

  const { mutate: uploadImage, error: requestError, isPending: isSendingRequest} = useMutation({
    mutationFn: async (image: string): Promise<ImageResponseProps> =>  axios.post(`/api/members/set-image`, {image}),
    onError: () => {
      console.error(requestError);
    },
    onSuccess: (res:ImageResponseProps) => (setSession({...session, image: res.data}), handleCloseModal()),
  });

  const handleUploadImage = () => {
    preview ? uploadImage(preview) : setIsMissingImage(true)
  } 

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      isCentered
    >
      <ModalOverlay />
      <ModalContent maxW={{base: "240px", sm: "320px"}} padding="1rem">
      {isSendingRequest && (
        <ModalBody>
          <Flex justify="center">
            <Spinner size="lg" />
            <Text ml="1.5rem">
              "Uploading Image..."
            </Text>
          </Flex>
        </ModalBody>
      )}
      {isMissingImage && (
          <Text color="red" sx={STYLES.imageMissingWarning}>
            <WarningIcon />
            You need to choose an image first
          </Text>
        )}
        <ModalBody
          px={{base: 0, sm: "1rem"}}
        > 
          <Avatar
            width={255}
            height={220}
            onCrop={onCrop}
            src={src}
          />
        </ModalBody>
        <ModalFooter justifyContent="space-between" padding="1rem">
          <Button onClick={handleCloseModal} mr="1rem" bg="main.logoGrey" color="white">Cancel</Button>
          <Button bg="main.basicYellow" onClick={handleUploadImage}>Save</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

export default AvatarImageComponent