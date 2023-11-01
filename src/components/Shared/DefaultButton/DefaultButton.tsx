import { ReactNode } from "react"
import { Button } from '@chakra-ui/react'

const STYLES = {
  button: {
    '&:hover': {
      backgroundColor: 'main.armyGreenLight',
      // color: 'main.armyGreen',
      cursor: 'pointer'
    }
  }
}

type DefaultButtonProps = {
  onClick?: () => void
  children: ReactNode
  sx?: {}
  props?: {}
  bg?: string
}

const DefaultButton = ({ onClick, children, sx, ...props }: DefaultButtonProps) => {
  return (
    <Button sx={{ ...STYLES.button, ...sx }} {...props} as={'button'} onClick={onClick}>{children}</Button>
  )
}

export default DefaultButton