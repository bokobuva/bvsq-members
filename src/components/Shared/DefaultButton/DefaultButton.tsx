import { ReactNode } from "react"
import { Button } from '@chakra-ui/react'

const STYLES = {
  button: {
    '&:hover': {
      backgroundColor: 'main.armyGreenLight',
      cursor: 'pointer'
    }
  }
}

interface DefaultButtonProps {
  onClick?: () => void
  children: ReactNode
  sx?: {}
  props?: {}
  bg?: string
  type?: "button" | "submit" | "reset" | undefined
}

const DefaultButton = ({ onClick, children, sx, type, ...props }: DefaultButtonProps) => {

  return (
    <Button 
      sx={{ ...STYLES.button, ...sx }}
      as={'button'} 
      onClick={onClick}
      type={type}
      {...props}
    >
      {children}
    </Button>
  )
}

export default DefaultButton