import { Input, InputGroup } from '@chakra-ui/react'
import { BsSearch } from 'react-icons/bs'

const SearchInput = () => {
  return (
     <InputGroup startElement={<BsSearch/>}>
    <Input placeholder='Search game...'  borderRadius={30}/>
    </InputGroup>
  )
}

export default SearchInput