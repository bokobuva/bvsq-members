import { Tab, TabList, Tabs, TabIndicator } from '@chakra-ui/react'

interface TabsContainerProps {
  handleChangeTabIndex: (arg: number) => void
}

const TabsContainer = ({ handleChangeTabIndex }: TabsContainerProps) => {

  const STYLES = {
    tabStyles:{
      "&:not(:last-of-type)":{
        marginRight: "0.25rem"
      },
      "&:hover":{
        borderBottom: "1px solid main.customGrey"
      },
      "@media(min-width: 480px)":{
        "&:not(:last-of-type)":{
          marginRight: "0.75rem"
        },
      }
    }
  }

  return (
    <Tabs 
      variant='unstyled' 
      onChange={index => handleChangeTabIndex(index)}
      color="main.customGrey"
      py={0}
      mr={{base: 0, lg: "auto"}}
    >
      <TabList w="100%">
        <Tab sx={STYLES.tabStyles}>Profile</Tab>
        <Tab sx={STYLES.tabStyles}>Gallery</Tab>
        <Tab sx={STYLES.tabStyles}>Tier</Tab>
      </TabList>
      <TabIndicator
        height="2px"
        bg="main.customGrey"
        borderRadius="1px"
      />
    </Tabs>
  )
}

export default TabsContainer