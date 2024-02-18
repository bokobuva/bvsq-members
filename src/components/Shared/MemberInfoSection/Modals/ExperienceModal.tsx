import { useState, useEffect } from "react";
import {
  Text,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalOverlay,
  ModalHeader,
  Menu,
  MenuItemOption,
  Spinner,
  Flex,
} from "@chakra-ui/react";
import DefaultButton from "../../DefaultButton/DefaultButton";
import { useQuery, useMutation } from "@tanstack/react-query";
import axios from "axios";
import { ExperiencePromotionDataProps } from "../../../../utils/types";
import { WarningIcon } from "@chakra-ui/icons";

interface ExperienceProps {
  isOpen: boolean;
  onClose: () => void;
}
const STYLES = {
  reasonMissingWarning: {
    "& svg": {
      fontSize: "13px",
      margin: "0 0.25rem 0.25rem 0",
      verticalAlign: "sub",
    },
  },
  menuItemStyles: {
    border: "1px solid lightgrey",
    borderRadius: "0.5rem",
    "&:not(:last-of-type)": {
      marginBottom: "0.25rem",
    },
  },
};

const ExperienceModal = ({ isOpen, onClose }: ExperienceProps) => {
  const [selectedReason, setSelectedReason] = useState<ExperiencePromotionDataProps>();

  const [isMissingReason, setIsMissingReason] = useState<boolean | undefined>();

  const { data: experienceList, isLoading } = useQuery<ExperiencePromotionDataProps[], Error>({
    queryKey: ["data"],
    queryFn: () =>
      axios
        .get<ExperiencePromotionDataProps[]>(`/api/reasons/experience`)
        .then((res) => res.data),
  });

  const { mutate: sendRequest, error: requestError, isPending: isSendingRequest } = useMutation({
    mutationFn: async (reasonId: number): Promise<unknown> =>
      axios.post(`/api/reasons/${reasonId}`, {
        type: selectedReason && selectedReason.type,
        name: selectedReason && selectedReason.name,
      }),
    onError: () => {
      console.error(requestError);
    },
    onSuccess: () => onClose(),
  });

  useEffect(() => {
    isMissingReason && setTimeout(() => setIsMissingReason(undefined), 5000);
  }, [isMissingReason]);

  return (
    <Modal
      motionPreset="slideInBottom"
      onClose={onClose}
      isOpen={isOpen}
      isCentered
    >
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Experience</ModalHeader>
        <>
          {(isLoading || isSendingRequest) && (
            <ModalBody>
              <Flex justify="center">
                <Spinner size="lg" />
                <Text ml="1.5rem">
                  {isLoading ? "Loading..." : "Sending Request..."}
                </Text>
              </Flex>
            </ModalBody>
          )}
          <ModalBody>
            <Menu>
              {experienceList?.map(
                (experienceItem: ExperiencePromotionDataProps) => (
                  <MenuItemOption
                    sx={STYLES.menuItemStyles}
                    as="button"
                    key={experienceItem.id}
                    onClick={() => setSelectedReason(experienceItem)}
                    _focus={{
                      backgroundColor: "main.armyGreenLight"
                    }}
                  >
                    {experienceItem.name}
                  </MenuItemOption>
                )
              )}
            </Menu>
            {isMissingReason && !selectedReason && (
              <Text color="red" sx={STYLES.reasonMissingWarning}>
                <WarningIcon />
                You need to choose your reason for requesting experience
              </Text>
            )}
          </ModalBody>
          <ModalFooter>
            <DefaultButton
              sx={{
                backgroundColor: "main.armyGreen",
                marginLeft: 3,
              }}
              onClick={() => {
                selectedReason
                  ? sendRequest(selectedReason.id)
                  : setIsMissingReason(true);
              }}
            >
              Send Request
            </DefaultButton>
            <DefaultButton
              sx={{
                marginLeft: 3,
                "&:hover": {
                  backgroundColor: "main.logoGrey",
                },
              }}
              onClick={() => onClose()}
            >
              Close
            </DefaultButton>
          </ModalFooter>
        </>
      </ModalContent>
    </Modal>
  );
};

export default ExperienceModal;
