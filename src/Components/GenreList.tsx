import useGenres, { Genre } from "../hooks/useGenres";
import { List, ListItem,HStack,Image, Spinner, Button, Heading } from "@chakra-ui/react";

interface Props{
    onSelectGenre:(genre:Genre)=>void;
    selectedGenre:Genre|null;
}




export default function GenreList({onSelectGenre}:Props){
    const {data,isLoading,error}=useGenres();

    if(error) return null
    if (isLoading) return <Spinner/>

    return(
        <>
        <Heading size='2xl' marginBottom={3}></Heading>
        <List marginBottom={3}>
            {data.map(genre=>
            <ListItem key={genre.id} paddingY='5px'>
                <HStack>
                    <Image boxSize='32px' borderRadius={8} objectFit='cover' src={genre.image_background} />
                    <Button whiteSpace='normal' textAlign='left' onClick={()=>onSelectGenre(genre)} fontSize='lg' variant='link'>{genre.name}</Button>
                </HStack>
            </ListItem>)}
        </List>
        </>
    );
}