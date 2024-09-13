import { useState, useEffect, useContext } from "react";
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
import { CheckIcon } from "@chakra-ui/icons";
import { Context } from "../../../../context/ContextProvider";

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
  const { session, setSession } = useContext(Context);
  const [selectedReasons, setSelectedReasons] = useState<
    ExperiencePromotionDataProps[]
  >([]);

  const [isMissingReason, setIsMissingReason] = useState<boolean | undefined>();

  const [submitData, setSubmitData] = useState<number[]>([]); // array of id's

  const { data: experienceList, isLoading } = useQuery<
    ExperiencePromotionDataProps[],
    Error
  >({
    // fetching reasons list data
    queryKey: ["data"],
    queryFn: () =>
      axios
        .get<ExperiencePromotionDataProps[]>(`/api/reasons/experience`)
        .then((res) => res.data),
  });

  const {
    mutate: sendRequest,
    error: requestError,
    isPending: isSendingRequest,
  } = useMutation({
    // submitting a request for experience
    mutationFn: async (data: number[]): Promise<unknown> =>
      axios.post(`/api/experience-request`, { reasons: data }),
    onError: () => {
      console.error(requestError);
    },
    onSuccess: () => (
      setSession({
        ...session,
        pending_requests: { ...session.pending_requests, experience: true },
      }),
      onClose()
    ),
  });

  useEffect(() => {
    isMissingReason && setTimeout(() => setIsMissingReason(undefined), 5000);

    selectedReasons.length > 0 &&
      setSubmitData(selectedReasons.map((reason) => reason.id)); // getting the id's for the selected reasons before submiting the request
  }, [isMissingReason, selectedReasons]);

  const addRemoveReason = (item: ExperiencePromotionDataProps) => {
    // adding or removing a selected reason
    const foundItem = selectedReasons.find((arrItem) => item.id === arrItem.id);

    foundItem
      ? setSelectedReasons(
          selectedReasons.filter((arrItem) => arrItem.id !== item.id)
        )
      : setSelectedReasons([...selectedReasons, item]);
  };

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
                    sx={{
                      ...STYLES.menuItemStyles,
                      backgroundColor: selectedReasons.includes(experienceItem)
                        ? "main.armyGreenLight"
                        : "none",
                    }}
                    as="button"
                    key={experienceItem.id}
                    onClick={() => addRemoveReason(experienceItem)}
                  >
                    {selectedReasons.includes(experienceItem) && <CheckIcon />}{" "}
                    {experienceItem.name}
                  </MenuItemOption>
                )
              )}
            </Menu>
            {isMissingReason && selectedReasons.length === 0 && (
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
                selectedReasons.length > 0
                  ? sendRequest(submitData)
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
              onClick={onClose}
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
