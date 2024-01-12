import { useState } from "react";
import {
  SimpleGrid,
  Text,
  Box,
  Button,
  IconButton,
  useDisclosure,
  Tooltip,
  useMediaQuery
} from "@chakra-ui/react";
import TierImageBox from "./TierImageBox";
import axios from "axios";
import { TierImageProps, TierProps } from "../../../utils/types";
import { useMutation, useQuery } from "@tanstack/react-query";
import RemoveTierAlert from "./Modals/RemoveTierAlert";
import { CloseIcon } from "@chakra-ui/icons";
import UploadImageBox from "./UploadImageBox";
import TierImagesSwiper from "./TierImagesSwiper/TierImagesSwiper";
import { SwiperSlide } from 'swiper/react'
import PhotoSlide from "./TierImagesSwiper/PhotoSlide";
import photoSlideStyles from "./TierImagesSwiper/photosSwiper.module.css"
import UploadTierImageDialog from "./Modals/UploadImageDialog";

interface Tier {
  userId: number;
  isMyProfile: boolean;
}

const STYLES = {
  iconBtnStyles: {
    backgroundColor: "#0b0d0d",
    color: "white",
    right: 0,
    fontSize: "0.75rem",
    paddingInlineStart: "0.25rem",
    paddingInlineEnd: "0.25rem",
    height: "1.5rem",
    minWidth: "1.5rem",
    "&:hover":{
      color: "#000"
    }
  }
}

const Tier = ({ userId, isMyProfile }: Tier) => {
  const [isMobile] = useMediaQuery('(max-width: 500px)')

  const { isOpen: isOpenTierAlertDialog, onOpen: openTierAlertDialog, onClose: onCloseTierAlertDialog } =
    useDisclosure();

  const { isOpen: isOpenAddImageDialog, onOpen: onOpenAddImageDialog,  onClose: onCloseAddImageDialog } = useDisclosure();

  const [selectedTier, setSelectedTier] = useState<TierProps | undefined>();

  const {data: tiers, error: tiersError, isLoading: isTiersLoading, refetch: refetchTiers} = useQuery<TierProps[], Error>({
    queryKey: ["tierData", userId],
    queryFn: () =>
      axios.get<TierProps[]>(`/api/tiers/${userId}`).then((res) => res.data),
  });

  const { mutate: createTier, error: createTierError, isPending: isPendingCreateTier } = useMutation({
    mutationFn: () =>
      axios.post("/api/tiers"),
      onError:() => { console.log(createTierError) },
      onSuccess:() => refetchTiers()
  });

  return (
    <>
      {isTiersLoading && <Text>Loading...</Text>}
      {isPendingCreateTier && <Text>Creating tier...</Text>}
      {tiers?.map((tier, tierIndex) => (
        <Box
          key={tierIndex}
          sx={{
            minHeight: "208px",
            marginBottom: "1.5rem",
            padding: "0.5rem",
            backgroundColor: "rgba(11, 13, 13, 0.7)",
            width: "100%",
            borderRadius: "0.25rem",
            "@media (min-width: 400px) and (max-width: 500px)":{
              width: "350px",
              margin: "0 auto 1.5rem auto"
            }
          }}
          id={`${tier.id}`}
        >
          <Box sx={{
            display: isMyProfile ? "flex" : "initial",
            justifyContent: isMyProfile && "space-between"
          }}>
            <Text display="inline-block"as="p">
              TIER {tierIndex + 1}
            </Text>
            {isMyProfile && (
              <Box textAlign="end">
                {/* <Tooltip label="Add Tier image" size="xs" placement="top">
                  <IconButton
                    sx={{...STYLES.iconBtnStyles,  marginRight:"0.5rem",}}
                    aria-label="Add Tier image"
                    icon={<AddIcon />}
                    onClick={() => (setSelectedTier(tier), onOpenAddImageDialog())}
                  />
                </Tooltip> */}
                {isMobile ?
                  <>
                    <Tooltip label="Delete Tier" size="xs" placement="top">
                      <IconButton aria-label="Delete Tier btn" 
                        sx={{...STYLES.iconBtnStyles, minWidth: "1.5rem"}}
                        onClick={() => (setSelectedTier(tier), openTierAlertDialog())}
                        icon={<CloseIcon />}
                      />
                    </Tooltip>
                  </>
                  :
                  <Tooltip label="Delete Tier" size="xs" placement="top">
                    <IconButton aria-label="Delete Tier btn" 
                      sx={{...STYLES.iconBtnStyles, minWidth: "1.5rem"}}
                      onClick={() => (setSelectedTier(tier), openTierAlertDialog())}
                      icon={<CloseIcon />}
                    />
                  </Tooltip>
                }
              </Box>
            )}
          </Box>
          {isMobile ?
            <TierImagesSwiper>
              {tier.images.map((image: TierImageProps, index: number) => (
                <Box margin="0 auto">
                  <SwiperSlide key={index} className={photoSlideStyles.swiperSlide}>
                    <PhotoSlide
                      id={image.id}
                      url={image.url}
                    />
                  </SwiperSlide>
                  <Text color="white">{image.title}</Text>
                </Box>
              ))}

            </TierImagesSwiper>
            :
            <SimpleGrid
              columns={{ base: 1, sm: 2, md: 3, lg: 4, xl: 5 }}
              spacing={{ base: 2, sm: 4 }}
              mb="1rem"
              mt="0.5rem"
              sx={{borderRadius: "0.25rem"}}
            >
            {tier.images.map((image: TierImageProps, index: number) => (
              <TierImageBox
                isMyprofile={isMyProfile}
                key={index}
                image={image}
                refetchTiers={refetchTiers}
              />
            ))}
            {
              isMyProfile && 
                <UploadImageBox 
                  // refetchTiers={refetchTiers}
                  // tier={tier}
                  // isOpenAddImageDialog={isOpenAddImageDialog}
                  // onCloseAddImageDialog={onCloseAddImageDialog}
                  onOpenAddImageDialog={onOpenAddImageDialog}
                />
            }
          </SimpleGrid>
          }
          
        </Box>
      ))}
      {isMyProfile && (
        <Box textAlign="center">
          <Button
            onClick={() => createTier()}
          >
            ADD NEW TIER
          </Button>
        </Box>
      )}
      {isOpenAddImageDialog && (
        <UploadTierImageDialog
          isOpen={isOpenAddImageDialog}
          onClose={onCloseAddImageDialog}
          tier={selectedTier}
          refetchTiers={refetchTiers}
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
