import { Box, Flex } from '@chakra-ui/react'
import { useLocation } from 'react-router-dom'
import { Link } from "react-router-dom"

interface NavItemProps {
  name: string,
  to: string
  onClose: () => void
  target?: string
}

const NavItem = ({ name, to, onClose, target }: NavItemProps) => {
  const location = useLocation()
  const pathname = location.pathname
  const isActive = pathname === to

  return (
    <Box
      as={Link}
      to={to}
      onClick={onClose}
      target={target}
    >
      <Flex
        align="center"
        px="4"
        py='2'
        mx="4"
        my="2"
        role="group"
        cursor="pointer"
        color="rgba(255, 230, 41, 0.7)"
        sx={{
          fontWeight: isActive ? "800" : "500",
          color: isActive ? "rgba(255, 230, 41)" : "main.lightGrey",
          borderBottom: isActive ? "2px solid rgba(255, 230, 41)" : "2px solid transparent",
          position: "relative"
        }}
        _after={{
          background: "none repeat scroll 0 0 transparent",
          bottom: "0",
          content: "''",
          display: "block",
          height: "0",
          left: "50%",
          position: "absolute",
          backgroundColor: "#fff",
          transition: "width 0.3s ease 0s, left 0.3s ease 0s",
          width: "0",
          border: isActive ? "1px solid rgba(255, 230, 41)" : "1px solid rgba(255, 255, 255)",
          visibility: "hidden"
        }}
        _hover={{
          _after: {
            width: "100%",
            left: 0,
            visibility: "visible"
          }
        }}
      >
        {name}
      </Flex>
    </Box>
  )
}

export default NavItem