import { useState } from "react";
import {
  Text,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalOverlay,
  Button,
  Image,
  Box,
} from "@chakra-ui/react";
import { TierProps } from "../../../../utils/types";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";
import * as Yup from "yup";
import { useForm } from "react-hook-form";
import CustomInputField from "../../CustomInputField/CustomInputField";
import { yupResolver } from "@hookform/resolvers/yup";
import { WarningIcon } from "@chakra-ui/icons";

interface AddImageProps {
  isOpen: boolean;
  onClose: () => void;
  tier: TierProps | undefined;
  refetchTiers: () => void;
}

interface uploadImageData {
  tierId: number | undefined;
  image: string | ArrayBuffer | null| undefined;
  title: string | null;
}

const STYLES = {
  imageMissingWarning: {
    "& svg": {
      fontSize: "13px",
      margin: "0 0.25rem 0.25rem 0",
      verticalAlign: "sub"
    }
  }
}

const UploadTierImageDialog = ({
  isOpen,
  onClose,
  tier,
  refetchTiers,
}: AddImageProps) => {
  const [baseImage, setStateBaseImage] = useState<string | ArrayBuffer | null>();
  const [isMissingImage, setIsMissingImage] = useState<boolean>(false)

  const closeDialog = () => {
    onClose();
  };

  const {
    mutate: uploadImage,
    error: uploadImageError,
    isPending: isUploadLoading,
  } = useMutation({
    mutationFn: async (variables: uploadImageData): Promise<unknown> =>
      axios.post(`/api/tiers/${variables.tierId}/image`, {
        image: variables.image,
        title: variables.title
      }),
    onError: () => {
      console.error(uploadImageError);
    },
    onSuccess: () => (refetchTiers(), onClose()),
  });

  const validationSchema = Yup.object({
    title: Yup.string().required("Image title is required").nullable(),
  });

  const {register, handleSubmit, formState: { errors }} = useForm({
    resolver: yupResolver(validationSchema),
    mode: "onSubmit",
  });

  function encodeImageFileAsURL(element: HTMLInputElement) {
    if (element.files) {
      const file = element?.files[0];
      const reader = new FileReader();
      reader.onloadend = function () {
        console.log("RESULT", reader.result);
        setStateBaseImage(reader.result);
      };

      reader.readAsDataURL(file);
    }
  }

  return (
    <Modal
      motionPreset="slideInBottom"
      onClose={onClose}
      isOpen={isOpen}
      isCentered
    >
      
      <ModalOverlay />
      <ModalContent>
      <form onSubmit={handleSubmit((values) => uploadImage({tierId: tier?.id, image: baseImage, title: values.title }))}>
        <ModalBody>
          <>
            <Box textAlign="center">
              <Text marginLeft="2rem">Choose an image to upload</Text>
            </Box>
              <Box marginTop="2.5rem">
                <CustomInputField
                  fieldName="title"
                  placeHolder="Image title"
                  register={() => register("title")}
                  errors={errors}
                  noMb
                />
                <input
                  type="file"
                  name="image"
                  id="image"
                  onChange={(e) => (encodeImageFileAsURL(e.currentTarget), setIsMissingImage(false))}
                />
                {baseImage && (
                  <Image src={`${baseImage}`} alt="Image choosen for upload" />
                )}
                {
                 isMissingImage && !baseImage && <Text color='red' sx={STYLES.imageMissingWarning}><WarningIcon />You need to upload an image</Text>
                }
              </Box>
          </>
          </ModalBody>
          <ModalFooter>
            <Button
              colorScheme="red"
              ml={3}
              type="submit"
              onClick={() => setIsMissingImage(true)}
            >
              Upload Image
            </Button>
            <Button colorScheme="yellow" ml={3} onClick={() => closeDialog()}>
              Close
            </Button>
          </ModalFooter>
        </form>
      </ModalContent>
      
    </Modal>
  );
};

export default UploadTierImageDialog;
