import { useState } from "react";
import {
  SimpleGrid,
  Text,
  Box,
  Button,
  IconButton,
  useDisclosure,
  // AlertDialog,
  Tooltip,
} from "@chakra-ui/react";
import TierImageBox from "./TierImageBox";
// import { useFetchTierData } from "../../../hooks/hooks";
// import { TierImageProp } from "../../../utils/types";
// import StyledBox from "../StyledBox/StyledBox";
// import { Context } from "../../../context/ContextProvider";
import { AddIcon } from "@chakra-ui/icons";
import AddTierImageDialog from "./AddTierImageDialog";
// import Gun3 from "../../../static/gun3.avif";
// import Gun4 from "../../../static/gun3.avif"
import axios from "axios";
import { TierImageProps, TierProps } from "../../../utils/types";
import { useMutation, useQuery } from "@tanstack/react-query";
import RemoveTierAlert from "./RemoveTierAlert";

interface Tier {
  userId: number;
  isMyProfile: boolean;
}

const Tier = ({ userId, isMyProfile }: Tier) => {
  const { isOpen: isOpenImageAlertDialog, onClose: onCloseImageAlertDialog } =
    useDisclosure();
  const { isOpen: isOpenTierAlertDialog, onClose: onCloseTierAlertDialog } =
    useDisclosure();

  const [selectedTier, setSelectedTier] = useState<TierProps | undefined>();

  const {
    data: tiers,
    error: tiersError,
    isLoading: isTiersLoading,
    refetch: refetchTiers,
  } = useQuery<TierProps[], Error>({
    queryKey: ["tierData", userId],
    queryFn: () =>
      axios.get<TierProps[]>(`/api/tiers/${userId}`).then((res) => res.data),
  });

  const { mutate: createTier } = useMutation({
    mutationFn: () =>
      axios.post("/api/tiers").then((res) => {
        if (res.status === 200) {
          refetchTiers();
        }
      }),
  });

  // const handleAddNewTierImage = (tierId: number, image: string | undefined) => {
  //   axios.post(`/api/tiers/${tierId}/image`, { image });
  // };

  // const getBase64StringFromDataURL = (dataURL) =>
  //   dataURL.replace('data:', '').replace(/^.+,/, '');

  // const dummy64Image = getBase64StringFromDataURL(Gun3)

  // function toDataURL(url, callback) {
  //   var xhr = new XMLHttpRequest();
  //   xhr.onload = function () {
  //     var reader = new FileReader();
  //     reader.onloadend = function () {
  //       callback(reader.result);
  //     };
  //     reader.readAsDataURL(xhr.response);
  //   };
  //   xhr.open("GET", url);
  //   xhr.responseType = "blob";
  //   xhr.send();
  // }

  // toDataURL(Gun3, function (dataUrl) {
  //   setStateBaseImage(dataUrl);
  //   // console.log('RESULT:', dataUrl)
  // });

  // console.log("baseImage", baseImage)

  // useEffect(() => {
  //   // handleFetchTiers(id)
  //   handleFetchTiers(id);
  // }, []);

  return (
    <>
      {isTiersLoading && <Text>Loading...</Text>}
      {tiers?.map((tier, tierIndex) => (
        <Box
          key={tierIndex}
          sx={{
            minHeight: "208px",
            marginBottom: "1.5rem",
            padding: "0.5rem",
            backgroundColor: "rgba(11, 13, 13, 0.7)",
            width: "100%",
          }}
        >
          <Text display="inline" marginRight="auto">
            TIER {tierIndex + 1}
          </Text>
          {isMyProfile && (
            <Tooltip label="Add Tier image" size="xs" placement="right">
              <IconButton
                sx={{
                  backgroundColor: "#0b0d0d",
                  color: "white",
                  right: 0,
                  fontSize: "0.75rem",
                  paddingInlineStart: "0.25rem",
                  paddingInlineEnd: "0.25rem",
                  height: "1.5rem",
                  minWidth: "1.5rem",
                }}
                aria-label="Add Tier image"
                icon={<AddIcon />}
                // onClick={() => handleAddNewTierImage(6, baseImage)}
              />
            </Tooltip>
          )}
          <SimpleGrid
            columns={{ base: 1, sm: 2, md: 3, lg: 4, xl: 5 }}
            spacing={{ base: 2, sm: 4 }}
            mb="1rem"
            mt="0.5rem"
          >
            {tier.images.map((image: TierImageProps, index: number) => (
              <TierImageBox
                isMyprofile={isMyProfile}
                key={index}
                // tierId={tier.id}
                image={image}
                index={tierIndex}
                refetchTiers={refetchTiers}
              />
            ))}
          </SimpleGrid>
          {isMyProfile && (
            <Button onClick={() => deleteTier(tier.id)}>DELETE TIER</Button>
          )}
        </Box>
      ))}
      {isMyProfile && (
        <Button
          onClick={() => createTier()}
          // isDisabled={data?.find((tier) => tier.images.length === 0)}
        >
          ADD NEW TIER
        </Button>
      )}

      {isOpenImageAlertDialog && (
        <AddTierImageDialog
          isOpen={isOpenImageAlertDialog}
          onClose={onCloseImageAlertDialog}
        />
      )}
      {isOpenTierAlertDialog && (
        <RemoveTierAlert
          isOpen={isOpenTierAlertDialog}
          onClose={onCloseTierAlertDialog}
          selectedTier={selectedTier}
          setSelectedTier={setSelectedTier}
          refetchTiers={refetchTiers}
        />
      )}
    </>
  );
};

export default Tier;
