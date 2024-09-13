import { Flex, IconButton } from '@chakra-ui/react'
import {HamburgerIcon} from '@chakra-ui/icons'

const STYLES = {
  hamburgerMenuStyles: {
    alignItems: "center",
    justifyContent: "flex-start",
    "@media(min-width: 768px)":{
      display: "none"
    }
  },
}
interface MobileNavItemProps {
  onOpen: () => void
}

const MobileNavItem = ({ onOpen }: MobileNavItemProps) => {
  return (
      <Flex sx={STYLES.hamburgerMenuStyles}>
        <IconButton
          variant="outline"
          onClick={onOpen}
          aria-label="open menu"
          icon={<HamburgerIcon />}
          color="main.customGrey"
        />
      </Flex>
  )
}

export default MobileNavItem