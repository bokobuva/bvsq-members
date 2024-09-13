import StyledBox from "../StyledBox/StyledBox";
import { Heading, Box } from "@chakra-ui/react";
import { HistoryBoxProps } from "../../../utils/types";
import HistoryMessage from "./HistoryMessage";

const HistoryBox = ({ title, history }: HistoryBoxProps) => {
  const IS_LEFT = title === "My History of Activities";

  return (
    <StyledBox
      as="div"
      sx={{
        // marginRight: 0,
        "@media(min-width: 992px)": {
          marginLeft: IS_LEFT ? "none" : "0.5rem",
          marginRight: IS_LEFT ? "0.5rem" : "none",
        },
      }}
      padding="0 0 1rem 0"
      headingMB="none"
    >
      <Heading
        as="h6"
        sx={{
          fontSize: "1.275rem",
          width: "100%",
          padding: "1rem",
        }}
      >
        {title}
      </Heading>
      <Box
        overflowY="scroll"
        scrollPadding="2rem"
        sx={{
          height: "360px",
          width: "100%",
          padding: "0 0.5rem",
          "&::-webkit-scrollbar": {
            width: "0.4rem",
            height: "0.4rem",
          },
          "&::-webkit-scrollbar-track": {
            bg: "transparent",
          },
          "&::-webkit-scrollbar-thumb": {
            bg: "#b8b8b8",
            borderRadius: "1.4rem",
          },
          "&::-webkit-scrollbar-thumb:hover": {
            bg: "#929292",
          },
          "@media(min-width: 550px)": {
            maxH: "267px",
          },
          "@media(min-width: 992px) and (max-width: 1140px)": {
            maxH: "310px",
          },
        }}
      >
        {history?.map((historyItem) => (
          <HistoryMessage key={historyItem.id} {...historyItem} />
        ))}
      </Box>
    </StyledBox>
  );
};

export default HistoryBox;
