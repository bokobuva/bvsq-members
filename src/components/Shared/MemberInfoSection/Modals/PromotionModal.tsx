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
interface ExperienceProps {
  isOpen: boolean;
  onClose: () => void;
}



const ExperienceModal = ({ isOpen, onClose }: ExperienceProps) => {

  // const {data: promotionList , isLoading} = useQuery<ExperiencePromotionDataProps[], Error>({
  //   queryKey: ["promotionList"],
  //   queryFn: () => 
  //     axios
  //       .get<ExperiencePromotionDataProps[]>(`/api/reasons/promotion`)
  //       .then((res) => res.data),
  // });

  // const { mutate: sendRequest, error: requestError, isPending: isSendingRequest} = useMutation({
  //   mutationFn: async (reasonId: number): Promise<unknown> =>
  //     axios.post(`/api/reasons/${reasonId}`, {
  //       type: selectedReason && selectedReason.type,
  //       name: selectedReason && selectedReason.name
  //     }),
  //   onError: () => {
  //     console.error(requestError);
  //   },
  //   onSuccess: () => onClose(),
  // });
  const { mutate: sendRequest, error: requestError, isPending: isSendingRequest} = useMutation({
    mutationFn: async (): Promise<unknown> =>
      axios.post(`/api/reasons`),
    onError: () => {
      console.error(requestError);
    },
    onSuccess: () => onClose(),
  });

  // useEffect(() => {
  //   isMissingReason && setTimeout(() => setIsMissingReason(undefined), 5000)
  // }, [isMissingReason])



  return (
    <Modal
      motionPreset="slideInBottom"
      onClose={onClose}
      isOpen={isOpen}
      isCentered
    >
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Are you sure you are ready enough to ask for a promotion?</ModalHeader>
        {/* <ModalBody>Are you sure you are ready enough to ask for a promotion?</ModalBody> */}
        
          {isSendingRequest && (
            <ModalBody>
              <Flex justify="center">
                <Spinner size="lg" />
                <Text ml="1.5rem">
                  "Sending Request..."
                </Text>
              </Flex>
            </ModalBody>
          )}
          {/* <ModalBody>
            <Menu>
              {promotionList?.map((experienceItem: ExperiencePromotionDataProps) => (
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
              ))}
            </Menu>
            {isMissingReason && !selectedReason && (
              <Text color="red" sx={STYLES.reasonMissingWarning}>
                <WarningIcon />
                You need to choose your reason for requesting promotion
              </Text>
            )}
          </ModalBody>
          <ModalFooter>
            <DefaultButton
              sx={{
                backgroundColor: "main.armyGreen",
                marginLeft: 3,
              }}
              onClick={() => {selectedReason ? sendRequest(selectedReason.id) : setIsMissingReason(true)}}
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
          </ModalFooter> */}
        <ModalFooter>
          <DefaultButton
            sx={{
              backgroundColor: "main.armyGreen",
              marginLeft: 3,
            }}
            onClick={() => sendRequest()}
            >
            Yes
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
      </ModalContent>
    </Modal>
  );
};

export default ExperienceModal;
