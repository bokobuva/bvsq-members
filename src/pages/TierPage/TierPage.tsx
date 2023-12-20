import { useParams } from "react-router-dom";
import { Image, Box } from "@chakra-ui/react";
import { useFetchTierImage } from "../../hooks/hooks";

const TierPage = () => {
  const { tier, imageId } = useParams();

  const { tierImage } = useFetchTierImage(imageId || "", tier || "");

  return (
    tierImage && (
      <Box
        sx={{
          backgroundColor: "transparent",
          padding: "none",
        }}
        
      >
        <Image
          // htmlWidth="100%"
          // htmlHeight="auto"
          loading="lazy"
          srcSet={tierImage.imageSrc}
          maxWidth="unset"
          // objectFit="contain"
        />
      </Box>
    )
  );
};

export default TierPage;
