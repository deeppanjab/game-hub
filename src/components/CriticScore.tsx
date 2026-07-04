
import { Badge } from "@chakra-ui/react"

interface Props{
    score: number;
}

const CriticScore = ({score}: Props) => {
    let color = score > 75 ? 'green': score > 60 ? 'yellow' : '' ;
  return (
    <Badge colorPalette={color} paddingX='10px' borderRadius='4px' fontSize='16px' width="max-content" >{score}</Badge>
  )
}

export default CriticScore