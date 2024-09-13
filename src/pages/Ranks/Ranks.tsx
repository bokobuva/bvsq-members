import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { RANKS_ROUTE } from "../../components/routes/routes";
import { Box, Button, Heading, Text } from "@chakra-ui/react";
import { Rank } from "../../utils/types";
import StyledBox from "../../components/Shared/StyledBox/StyledBox";
import { createImageSrc } from "../../utils/utils";

const Ranks: React.FC = () => {
  const {
    data: allRanks,
    isLoading: areRanksLoading,
    refetch: refetchRanks,
    isError: isRanksFetchingError,
  } = useQuery({
    queryKey: ["ranks"],
    queryFn: () => {
      const allRanks = axios
        .get(RANKS_ROUTE)
        .then((response): [] => {
          console.log(response.data);
          return response.data.sort((a: Rank, b: Rank) => {
            if (a.order > b.order) {
              return -1;
            } else if (a.order < b.order) {
              return 1;
            }

            return 0;
          });
        })
        .catch((error) => console.log(error));

      return allRanks;
    },
  });
  return (
    <Box>
      {areRanksLoading ? (
        <Box>Ranks are loading...</Box>
      ) : isRanksFetchingError ? (
        <Box>
          <Text>There was an error while getting the ranks</Text>
          <Button onClick={() => refetchRanks()}>Try to get ranks again</Button>
        </Box>
      ) : allRanks && allRanks.length > 0 ? (
        allRanks.map((rank: Rank) => (
          <StyledBox id={rank.name} as="div" padding="1rem" headingMB="none">
            <Box
              sx={{
                display: "flex",
                gap: "1rem",
                alignItems: "flex-end",
                img: {
                  width: "50px",
                },
              }}
            >
              <img
                src={createImageSrc(rank.image)}
                alt={`${rank.name} insignia`}
              />
              <Heading fontSize={"1.5rem"}>{rank.name}</Heading>
            </Box>
            <Text mt={"1.5rem"}>
              Minimum Experience {rank.minimum_experience}
            </Text>
            <Text>Requirements:</Text>
            <div dangerouslySetInnerHTML={{ __html: rank.requirements }}></div>
          </StyledBox>
        ))
      ) : (
        <></>
      )}
    </Box>
  );
};

export default Ranks;
