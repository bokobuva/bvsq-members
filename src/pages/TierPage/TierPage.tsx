import { useParams } from "react-router-dom";
import { Image, Box } from "@chakra-ui/react";
import { useFetchTierImage } from "../../hooks/hooks";

const TierPage = () => {
  const { tier, imageId } = useParams();

  const { tierImage } = useFetchTierImage(imageId || "", parseInt(tier));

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
          srcSet={tierImage.imageSrc}
          maxWidth="unset"
        />
      </Box>
    )
  );
};

export default TierPage;
