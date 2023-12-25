import { SimpleGrid, Text, Box } from "@chakra-ui/react";
import TierImageBox from "./TierImageBox";
import { useFetchTierData } from "../../../hooks/hooks";
import { TierImageProps } from "../../../utils/types";
import Gun3 from "../../../static/gun3.avif"
import Gun4 from "../../../static/gun3.avif"

interface Tier {
  id: string;
  isMyProfile: boolean;
}

const Tier = ({ id, isMyProfile }: Tier) => {
  const { tierData } = useFetchTierData(id);

  return (
    <>
      {tierData.map((tier, tierIndex) => (
        <Box key={tierIndex}>
          <Text>TIER {tierIndex + 1}</Text>
          <SimpleGrid
            columns={{ base: 2, sm: 3, md: 3, lg: 4, xl: 5 }}
            spacing={{ base: 2, sm: 4 }}
            mb="1rem"
          >
            {tier.arr.map(
              (image: TierImageProps, index: number) => (
                <TierImageBox
                  isMyprofile={isMyProfile}
                  key={index}
                  tierId={tier.tierId}
                  image={image}
                  index={tierIndex}
                />
              )
            )}
          </SimpleGrid>
        </Box>
      ))}
    </>
  );
};

export default Tier;
