import { Link, useParams } from "react-router-dom";
import { Image, Box, Text } from "@chakra-ui/react";
import { TierImageProps } from "../../utils/types";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ArrowBackIcon } from "@chakra-ui/icons";

const TierPage = () => {
  const { imageId } = useParams();
  const navigate = useNavigate()
  
  const {data: tierImage} = useQuery<TierImageProps, Error>({
    queryKey: ["tierImage", imageId],
    queryFn: () =>
      axios.get<TierImageProps>(`/api/tiers/image/${imageId}`).then((res) => res.data),
  });

  return (
    tierImage && (
      <Box
        sx={{
          backgroundColor: "transparent",
          padding: "none",
        }}
      > 
        <Text 
          as={Link} 
          onClick={() => navigate(-1)}
          sx={{
            backgroundColor: "white",
            color: "black",
            position: "absolute",
            top: "2rem",
            left: "2rem",
            zIndex: 11111,
            padding: "0.1rem 0.75rem",
            borderRadius: "0.25rem",
            display: "flex",
            alignItems: "center"
          }}
        ><ArrowBackIcon mr="0.25rem"/> BACK</Text>
        <Image
          loading="lazy"
          srcSet={`/cdn/${tierImage.url}`}
          // maxWidth="max-content"
          objectFit="unset"
          maxWidth="unset"
          // maxHeight="unset"
          position="relative"
        />
        
      </Box>
    )
  );
};

export default TierPage;
