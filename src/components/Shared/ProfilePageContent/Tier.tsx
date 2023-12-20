import { useEffect, useState, useContext } from "react";
import { SimpleGrid, Text, Box } from "@chakra-ui/react";
import TierImageBox from "./TierImageBox";
import { useFetchTierData } from "../../../hooks/hooks";
import { TierImageProps } from "../../../utils/types";

interface Tier {
  id: string;
  isMyProfile: boolean;
}

const Tier = ({ id, isMyProfile }: Tier) => {
  const { tierData } = useFetchTierData(id);
  const [tierDataObjKeys, setTierDataObjKeys] = useState<string[]>([])

  useEffect(() => {

    setTierDataObjKeys([...Object.keys(tierData)])

  }, [tierData])

  console.log("tierData", tierData)
  

  return (
    <>
      {tierDataObjKeys.map((tier, index) => (
        <Box key={index}>
          <Text>TIER {index + 1}</Text>
          <SimpleGrid
            columns={{ base: 2, sm: 3, md: 3, lg: 4, xl: 5 }}
            spacing={{ base: 2, sm: 4 }}
            mb="1rem"
          >
            {tierData[tier].arr.map(
              (image: TierImageProps, index: number) => (
                <TierImageBox
                  isMyprofile={isMyProfile}
                  key={index}
                  tier={tier}
                  image={image}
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
