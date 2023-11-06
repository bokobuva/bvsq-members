import { useState, useEffect } from 'react'
import { Modal, ModalBody, ModalContent, ModalFooter, Button, ModalOverlay } from '@chakra-ui/react'
import Avatar from 'react-avatar-edit'

interface AvatarImageProps {
  setProfileImg: (arg: string | null) => void,
  isOpen: boolean,
  onCloseModal: () => void
}

const AvatarImageComponent = ( { setProfileImg, isOpen, onCloseModal }: AvatarImageProps ) => {

  const [preview, setPreview] = useState<string | null>(null)
  const [src] = useState()

  const onCrop = (view: string) => setPreview(view)
  const onClose = () => setPreview(null)
  

  useEffect(() => {

  }, [preview])

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onCloseModal} 
      isCentered
    >
      <ModalOverlay />
      <ModalContent maxW={{base: "240px", sm: "320px"}} >
          <ModalBody 
            // align="center" 
            px={{base: 0, sm: "1rem"}}
          > 
            <Avatar
              width={220}
              height={220}
              onCrop={onCrop}
              onClose={onClose}
              src={src}
              // bg="main.logoGrey"
            />
          </ModalBody>
          <ModalFooter >
            <Button onClick={onCloseModal} mr="1rem" bg="main.logoGrey" color="white">Cancel</Button>
            <Button bg="main.basicYellow" onClick={() => {setProfileImg(preview); onClose(); onCloseModal()}}>Save</Button>
          </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

export default AvatarImageComponent