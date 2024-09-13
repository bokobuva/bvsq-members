import { useParams } from "react-router-dom";
import { Image, Box } from "@chakra-ui/react";
import { TierImageProps } from "../../utils/types";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const TierPage = () => {
  const { imageId } = useParams();

  // const {data: tierImage, error: tiersError, isLoading: isTiersLoading} = useQuery<TierImageProps, Error>({
  const { data: tierImage } = useQuery<TierImageProps, Error>({
    queryKey: ["tierImage", imageId],
    queryFn: () =>
      axios
        .get<TierImageProps>(`/api/tiers/image/${imageId}`)
        .then((res) => res.data),
  });

  return (
    tierImage && (
      <Box
        sx={{
          backgroundColor: "transparent",
          padding: "none",
        }}
      >
        <Image
          loading="lazy"
          srcSet={`/cdn/${tierImage.url}`}
          maxWidth="unset"
        />
      </Box>
    )
  );
};

export default TierPage;
