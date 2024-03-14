import { useContext } from "react";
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
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { Context } from "../../../../context/ContextProvider";

interface ExperienceProps {
  isOpen: boolean;
  onClose: () => void;
}

const ExperienceModal = ({ isOpen, onClose }: ExperienceProps) => {
  const { session, setSession } = useContext(Context)
  const { mutate: sendRequest, error: requestError, isPending: isSendingRequest} = useMutation({
    mutationFn: async (): Promise<unknown> =>
      axios.post(`/api/promotion-request`),
    onError: () => {
      console.error(requestError);
    },
    onSuccess: () => (
      setSession({
        ...session, 
        pending_requests: {
          ...session.pending_requests, 
          promotion: true
        } 
      }), onClose())
  });

  return (
    <Modal
      motionPreset="slideInBottom"
      onClose={onClose}
      isOpen={isOpen}
      isCentered
    >
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>{session.pending_requests.promotion ? 
                      "You already have a request for promotion waiting for an approval" :
                      "Are you sure you are ready enough to ask for a promotion"
                    }
        </ModalHeader>

          {!session.pending_requests.promotion && isSendingRequest && (
            <ModalBody>
              <Flex justify="center">
                <Spinner size="lg" />
                <Text ml="1.5rem">
                  "Sending Request..."
                </Text>
              </Flex>
            </ModalBody>
          )}
        <ModalFooter>
          {!session.pending_requests.promotion && <DefaultButton
            sx={{
              backgroundColor: "main.armyGreen",
              marginLeft: 3,
            }}
            onClick={sendRequest}
            >
            Yes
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
      </ModalContent>
    </Modal>
  );
};

export default ExperienceModal;
