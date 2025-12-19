import { HStack, Image } from "@chakra-ui/react";
import logo from "../assets/chakra.png"
import ColorModeSwitch from "./ColorModeSwitch";
import SearchInput from "./SearchInput";

interface Props{
    onSearch:(searchText:string)=>void;
}

export default function NavBar({onSearch}:Props){
    return(
    <HStack justifyContent="space-between" padding="10px">
        <Image src={logo}></Image>
        <SearchInput onSearch={onSearch}/>
        <ColorModeSwitch/>
    </HStack>
    );
}