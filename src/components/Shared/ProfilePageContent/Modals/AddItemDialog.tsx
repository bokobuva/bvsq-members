import { useState } from "react";
import {
  Text,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalOverlay,
  Image,
  ModalHeader,
  Input,
  Box,
  Tooltip,
  IconButton,
  Spinner,
  Flex,
  FormControl,
  FormLabel,
  Button,
} from "@chakra-ui/react";
import { TierProps } from "../../../../utils/types";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";
import * as Yup from "yup";
import { useForm } from "react-hook-form";
import CustomInputField from "../../CustomInputField/CustomInputField";
import { yupResolver } from "@hookform/resolvers/yup";
import { WarningIcon } from "@chakra-ui/icons";
import DefaultButton from "../../DefaultButton/DefaultButton";
import { CloseIcon } from "@chakra-ui/icons";

interface AddImageProps {
  isOpen: boolean;
  onClose: () => void;
  tier: TierProps | undefined;
  refetchTiers: () => void;
}

interface uploadImageData {
  tierId: number | undefined;
  image: string | ArrayBuffer | null | undefined;
  title: string | null;
}

const STYLES = {
  imageMissingWarning: {
    "& svg": {
      fontSize: "13px",
      margin: "0 0.25rem 0.25rem 0",
      verticalAlign: "sub",
    },
  },
  inputImageBox: {
    borderColor: "white.300",
    borderStyle: "dashed",
    borderWidth: "2px",
    rounded: "md",
    minHeight: "200px",
    maxHeight: "100%",
    padding: 2,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  iconBtnStyles: {
    position: "absolute",
    backgroundColor: "main.darkGrey",
    color: "white",
    right: 0,
    top: 0,
    fontSize: "0.5rem",
    paddingInlineStart: "0.15rem",
    paddingInlineEnd: "0.15rem",
    height: "1rem",
    minWidth: "1rem",
    minHeight: "1rem",
    borderRadius: "50%",
    "&:hover": {
      color: "#000",
    },
  },
};

const AddItemDialog = ({
  isOpen,
  onClose,
  tier,
  refetchTiers,
}: AddImageProps) => {
  const [baseImage, setStateBaseImage] = useState<
    string | ArrayBuffer | null
  >();
  const [isMissingImage, setIsMissingImage] = useState<boolean>(false);

  const closeDialog = () => {
    onClose();
  };

  const {
    mutate: uploadImage,
    error: uploadImageError,
    isPending: isUploadLoading,
  } = useMutation({
    mutationFn: async (variables: uploadImageData): Promise<unknown> =>
      axios.post(`/api/tiers/${tier?.id}/image`, {
        image: variables.image,
        title: variables.title,
      }),
    onError: () => {
      console.error(uploadImageError);
    },
    onSuccess: () => (refetchTiers(), onClose()),
  });

  const validationSchema = Yup.object({
    title: Yup.string().required("Image title is required").nullable(),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
    mode: "onSubmit",
  });

  function encodeImageFileAsURL(element: HTMLInputElement) {
    if (element.files) {
      const file = element?.files[0];
      const reader = new FileReader();
      reader.onloadend = function () {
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
        <ModalHeader>Choose an image to upload</ModalHeader>
        {isUploadLoading ? (
          <>
            <ModalBody backgroundColor="darkGrey">
              <Flex justify="center">
                <Spinner size="lg" />
                <Text ml="1.5rem">Uploading...</Text>
              </Flex>
            </ModalBody>
            <ModalFooter height="4.5rem" />
          </>
        ) : (
          <form
            onSubmit={handleSubmit((values) =>
              uploadImage({
                tierId: tier?.id,
                image: baseImage,
                title: values.title,
              })
            )}
          >
            <ModalBody backgroundColor="darkGrey">
              <>
                <CustomInputField
                  fieldName="title"
                  placeHolder="Image title"
                  register={() => register("title")}
                  errors={errors}
                  noMb
                />
                <Box width="100%">
                  <Box sx={STYLES.inputImageBox}>
                    {baseImage ? (
                      <>
                        <Image
                          src={`${baseImage}`}
                          alt="Image choosen for upload"
                          maxHeight="100%"
                          margin="0 auto"
                          sx={{
                            position: "relative",
                          }}
                        />
                        <Tooltip label="Delete Item" size="xs" placement="top">
                          <IconButton
                            aria-label="Delete Item btn"
                            sx={STYLES.iconBtnStyles}
                            onClick={() => setStateBaseImage(null)}
                            icon={<CloseIcon />}
                          />
                        </Tooltip>
                      </>
                    ) : (
                      <FormControl
                        sx={{
                          position: "absolute",
                          top: 0,
                          bottom: 0,
                          left: 0,
                          right: 0,
                        }}
                      >
                        <FormLabel
                          height="100%"
                          position="relative"
                          display="flex"
                          justifyContent="center"
                          alignItems="center"
                        >
                          <Button backgroundColor="main.yellow">
                            Browse your image
                          </Button>
                          <Input
                            type="file"
                            name="image"
                            id="image"
                            placeholder=""
                            sx={{
                              position: "absolute",
                              height: "100%",
                              top: 0,
                              bottom: 0,
                              left: 0,
                              right: 0,
                              opacity: 0,
                              "&:hover": {
                                cursor: "pointer",
                              },
                            }}
                            onChange={(e) => (
                              encodeImageFileAsURL(e.currentTarget),
                              setIsMissingImage(false)
                            )}
                          />
                        </FormLabel>
                      </FormControl>
                    )}
                  </Box>
                </Box>

                {isMissingImage && !baseImage && (
                  <Text color="red" sx={STYLES.imageMissingWarning}>
                    <WarningIcon />
                    You need to choose the desired image
                  </Text>
                )}
              </>
            </ModalBody>
            <ModalFooter>
              <DefaultButton
                sx={{
                  backgroundColor: "main.armyGreen",
                  marginLeft: 3,
                }}
                type="submit"
                onClick={() => setIsMissingImage(true)}
              >
                Upload Image
              </DefaultButton>
              <DefaultButton
                sx={{
                  marginLeft: 3,
                  "&:hover": {
                    backgroundColor: "main.logoGrey",
                  },
                }}
                onClick={() => closeDialog()}
              >
                Close
              </DefaultButton>
            </ModalFooter>
          </form>
        )}
      </ModalContent>
    </Modal>
  );
};

export default AddItemDialog;
