import React, { useState } from "react";
import {
  SimpleGrid,
  Text,
  Box,
  Button,
  IconButton,
  useDisclosure,
  Tooltip,
  useMediaQuery,
} from "@chakra-ui/react";
import TierImageCard from "./TierImageCard";
import axios from "axios";
import { TierImageProps, TierProps } from "../../../utils/types";
import { useMutation, useQuery } from "@tanstack/react-query";
import DeleteTierAlert from "./Modals/DeleteTierAlert";
import { CloseIcon } from "@chakra-ui/icons";
import AddItemCard from "./AddItemCard";
import TierImagesSwiper from "./TierImagesSwiper/TierImagesSwiper";
import { SwiperSlide } from "swiper/react";
import PhotoSlide from "./TierImagesSwiper/PhotoSlide";
import photoSlideStyles from "./TierImagesSwiper/photosSwiper.module.css";
import AddItemDialog from "./Modals/AddItemDialog";
import { AddIcon } from "@chakra-ui/icons";
import { TrashCanIcon } from "../../../utils/icons";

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
    "&:hover": {
      color: "#000",
    },
  },
};

const Tier = ({ userId, isMyProfile }: Tier) => {
  const [isMobile] = useMediaQuery("(max-width: 500px)");
  const [isTabletmobileBreak] = useMediaQuery("(min-width: 650px)");

  const {
    isOpen: isOpenTierAlertDialog,
    onOpen: openTierAlertDialog,
    onClose: onCloseTierAlertDialog,
  } = useDisclosure(); // dialog for deleting a tier

  const {
    isOpen: isOpenAddImageDialog,
    onOpen: onOpenAddImageDialog,
    onClose: onCloseAddImageDialog,
  } = useDisclosure(); // dialog for adding an item (image)

  const [selectedTier, setSelectedTier] = useState<TierProps | undefined>();

  const [isNoImages, setIsNoImages] = useState<boolean>(false);

  const {
    data: tiers,
    isLoading: isTiersLoading,
    refetch: refetchTiers,
  } = useQuery<TierProps[], Error>({
    // fetching tiers for the corresponding profile
    queryKey: ["tierData", userId],
    queryFn: () =>
      axios.get<TierProps[]>(`/api/tiers/${userId}`).then((res) => res.data),
  });

  const {
    mutate: createTier,
    error: createTierError,
    isPending: isPendingCreateTier,
  } = useMutation({
    // adding new tier
    mutationFn: () => axios.post("/api/tiers"),
    onError: () => {
      console.log(createTierError);
    },
    onSuccess: () => refetchTiers(),
  });

  const handleCreateTier = () => {
    if (tiers && tiers[tiers.length - 1]?.images.length === 0) {
      setIsNoImages(true);
    } else {
      createTier();
    }
  };

  return (
    <>
      {isTiersLoading && <Text>Loading...</Text>}
      {isPendingCreateTier && <Text>Creating tier...</Text>}
      {isNoImages && tiers?.[tiers.length - 1] && (
        <Text
          sx={{
            paddingLeft: "0.5rem",
            fontStyle: "italic",
            color: "main.darkGrey !important",
            bg: "main.customGrey",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderRadius: "0.25rem",
          }}
        >
          There aren't any images in your last tier!!!
          <Tooltip
            label="Close info"
            size="xs"
            placement="top"
            marginLeft="auto"
          >
            <IconButton
              aria-label="Close info btn"
              sx={{
                paddingInlineStart: "none !important",
                background: "transparent",
                fontSize: "0.75rem",
                marginLeft: "auto",
              }}
              _hover={{
                paddingInlineStart: "none !important",
                color: "white",
              }}
              onClick={() => setIsNoImages(false)}
              icon={<CloseIcon />}
            />
          </Tooltip>
        </Text>
      )}
      {tiers && tiers.length > 0 ? (
        tiers.map(
          (
            tier,
            tierIndex // rendering each tier
          ) => (
            <React.Fragment key={tier.id}>
              <Box
                key={tier.id}
                sx={{
                  minHeight: "208px",
                  marginBottom: "1.5rem",
                  padding: "0.5rem",
                  backgroundColor: "rgba(11, 13, 13, 0.7)",
                  width: "100%",
                  borderRadius: "0.25rem",
                  "@media (min-width: 400px) and (max-width: 500px)": {
                    width: "350px",
                    margin: "0 auto 1.5rem auto",
                  },
                }}
                id={`${tier.id}`}
              >
                <Box
                  sx={{
                    display: isMyProfile ? "flex" : "initial",
                    justifyContent: isMyProfile && "space-between",
                  }}
                >
                  <Text display="inline-block" as="p">
                    TIER {tierIndex + 1}
                  </Text>
                  {isMyProfile && ( // tier add / delete buttons appear only in my profile
                    <Box textAlign="end">
                      {isMobile ? (
                        <>
                          {!(tier.images.length === 0) && <Tooltip label="Add item" size="xs" placement="top">
                            <IconButton
                              aria-label="Add item"
                              sx={{
                                ...STYLES.iconBtnStyles,
                                minWidth: "1.5rem",
                                marginRight: "0.5rem",
                              }}
                              onClick={() => (
                                setSelectedTier(tier), onOpenAddImageDialog()
                              )}
                              icon={<AddIcon />}
                            />
                          </Tooltip>}
                          <Tooltip
                            label="Delete Tier"
                            size="xs"
                            placement="top"
                          >
                            <IconButton
                              aria-label="Delete Tier btn"
                              sx={{
                                ...STYLES.iconBtnStyles,
                                minWidth: "1.5rem",
                              }}
                              onClick={() => (
                                setSelectedTier(tier), openTierAlertDialog()
                              )}
                              icon={<CloseIcon />}
                            />
                          </Tooltip>
                        </>
                      ) : (
                        <Tooltip label="Delete Tier" size="xs" placement="top">
                          <IconButton
                            aria-label="Delete Tier btn"
                            sx={{ ...STYLES.iconBtnStyles, minWidth: "1.5rem" }}
                            onClick={() => (
                              setSelectedTier(tier), openTierAlertDialog()
                            )}
                            icon={<CloseIcon />}
                          />
                        </Tooltip>
                      )}
                    </Box>
                  )}
                </Box>

                {isMobile ? // rendering images in mobile phones
                  <>
                    {tier?.images.length <= 0 ?
                      <>
                      {isMyProfile && (
                        <AddItemCard
                          onOpenAddImageDialog={onOpenAddImageDialog}
                          handleSelectTier={() => setSelectedTier(tier)}
                        />
                      )}
                      </>
                    :
                    <TierImagesSwiper>
                      {/* {tier?.images && tier?.images.length > 0 && ( */}
                        <>
                          {tier.images.map((image: TierImageProps) => (
                                <SwiperSlide
                                  key={image.id}
                                  className={photoSlideStyles.swiperSlide}
                                >
                                  <PhotoSlide
                                    key={image.id}
                                    isMyprofile={isMyProfile}
                                    image={image}
                                  />
                                  <Tooltip label="Delete Tier" size="xs" placement="top">
                                    <IconButton
                                      aria-label="Delete Tier btn"
                                      sx={{ ...STYLES.iconBtnStyles, minWidth: "1.5rem", marginLeft: "auto" }}
                                      onClick={() => (
                                        setSelectedTier(tier), openTierAlertDialog()
                                      )}
                                      icon={<TrashCanIcon />}
                                    />
                                  </Tooltip>
                                </SwiperSlide>
                          ))}
                          
                        </>

                      {/* )} */}
                    </TierImagesSwiper>}
                  </>
                 : (
                  // rendering images in tablet and higher viewport devices
                  <SimpleGrid
                    columns={{
                      base: 1,
                      sm: isTabletmobileBreak ? 3 : 2,
                      md: 3,
                      lg: 4,
                      xl: 5,
                    }}
                    spacing={{ base: 2, sm: 4 }}
                    mb="1rem"
                    mt="0.5rem"
                    sx={{ borderRadius: "0.25rem" }}
                  >
                    {tier.images.map((image: TierImageProps) => (
                      <TierImageCard
                        isMyprofile={isMyProfile}
                        key={image.id}
                        image={image}
                        refetchTiers={refetchTiers}
                      />
                    ))}
                    {isMyProfile && (
                      <AddItemCard
                        onOpenAddImageDialog={onOpenAddImageDialog}
                        handleSelectTier={() => setSelectedTier(tier)}
                      />
                    )}
                  </SimpleGrid>
                )}
              </Box>
            </React.Fragment>
          )
        )
      ) : (
        <Text fontStyle="italic">You haven't shared any Gear yet.</Text>
      )}
      {isMyProfile && (
        <Box textAlign="center">
          <Button onClick={() => handleCreateTier()}>ADD NEW TIER</Button>
        </Box>
      )}
      {isOpenAddImageDialog && (
        <AddItemDialog
          isOpen={isOpenAddImageDialog}
          onClose={onCloseAddImageDialog}
          tier={selectedTier}
          refetchTiers={refetchTiers}
        />
      )}
      {isOpenTierAlertDialog && (
        <DeleteTierAlert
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
