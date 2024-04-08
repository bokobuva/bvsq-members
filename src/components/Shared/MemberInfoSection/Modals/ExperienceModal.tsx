import { useState, useEffect, useContext } from "react";
import {
  Text,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalOverlay,
  ModalHeader,
  Spinner,
  Flex,
} from "@chakra-ui/react";
import DefaultButton from "../../DefaultButton/DefaultButton";
import { useQuery, useMutation } from "@tanstack/react-query";
import axios from "axios";
import { ExperiencePromotionDataProps } from "../../../../utils/types";
import { WarningIcon } from "@chakra-ui/icons";
import { Context } from "../../../../context/ContextProvider";
import { Select } from "chakra-react-select";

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

interface ExperienceSelectItemProps extends ExperiencePromotionDataProps {
  value: number
  label: string,
}

const ExperienceModal = ({ isOpen, onClose }: ExperienceProps) => {
  const { session, setSession } = useContext(Context)
  const [selectedReasons, setSelectedReasons] = useState<readonly ExperiencePromotionDataProps[]>([]);

  const [isMissingReason, setIsMissingReason] = useState<boolean | undefined>();

  const [submitData, setSubmitData] = useState<number[]>([]) // array of id's

  const [experienceList, setExperienceList] = useState<ExperienceSelectItemProps[]>([])

  const { data: experience, isLoading } = useQuery<ExperiencePromotionDataProps[], Error>({// fetching reasons list data
    queryKey: ["data"],
    queryFn: () => 
      axios
        .get<ExperiencePromotionDataProps[]>(`/api/reasons/experience`)
        .then((res) => res.data),
        
    enabled: !session.pending_requests.experience
  });

  const { mutate: sendRequest, error: requestError, isPending: isSendingRequest } = useMutation({// submitting a request for experience
    mutationFn: async (data: number[]): Promise<unknown> =>
      axios.post(`/api/experience-request`, {reasons: data}),
    onError: () => {
      console.error(requestError);
    },
    onSuccess: () => (setSession({...session, pending_requests: {...session.pending_requests, experience: true} }), onClose()),
  });

  useEffect(() => {
    isMissingReason && setTimeout(() => setIsMissingReason(undefined), 5000);
    
    selectedReasons.length > 0 && setSubmitData(selectedReasons.map(reason => reason.id))// getting the id's for the selected reasons before submiting the request

    experience && setExperienceList([...experience.map((item:ExperiencePromotionDataProps) => ({...item, value: item.id, label: item.name}))])
  }, [isMissingReason, selectedReasons, experience]);


  return (
    <Modal
      motionPreset="slideInBottom"
      onClose={onClose}
      isOpen={isOpen}
      isCentered
    >
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>{session.pending_requests.experience ? "You already have a request for experience waiting for an approval!" : "Experience"}</ModalHeader>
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
            {!session.pending_requests.experience &&
              <>
                {experienceList.length > 0 && 
                  <Select  variant="outline" size="md" name="experience"
                    isMulti
                    options={experienceList}
                    placeholder="Select option"
                    value={selectedReasons}
                    onChange={setSelectedReasons}
                  />
                }
                {isMissingReason && selectedReasons.length === 0 && (
                  <Text color="red" sx={STYLES.reasonMissingWarning}>
                    <WarningIcon />
                    You need to choose your reason for requesting experience
                  </Text>
                )}
              </>
            }
          </ModalBody>
          <ModalFooter>
            {!session.pending_requests.experience && <DefaultButton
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
            </DefaultButton>}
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
