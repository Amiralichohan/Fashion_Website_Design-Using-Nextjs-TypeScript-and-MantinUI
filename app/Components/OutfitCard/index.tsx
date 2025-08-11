import { Image, Text, Button, Center, Grid, GridCol, Stack, Title, Box, Divider, Flex } from "@mantine/core";
import { IconStarFilled } from "@tabler/icons-react";

interface OutfitCardProps{
    picture: string;
    title: string;
    pictureBackground: string;
    price: string;  
    rating:string;
    marginx?:string;
    height?: string;

}

function OutfitCard({picture,title,pictureBackground,price,rating ,marginx ,height = '18rem'}:OutfitCardProps) {
  return (
    <Stack  py="md">
          <Box bg={pictureBackground}  mx={marginx} w='auto' style={{borderRadius:"10px"}}>
        
            <Center>
                <Image src={picture}  w="auto" h={height} style={{borderRadius:"10px"}} 
            /> </Center>
          </Box>
          <Text c="#373737" ta="center" fw="bold">
          {title}
          </Text>

          <Flex gap="xl" w="100%" justify="center" align="center"  >
            <Text c="#454545">
            {price}
            </Text>
            <Divider size="sm" orientation="vertical" color="Black" />
            <Flex gap="sm">
            <Text c="#454545"  >
             {rating}
            </Text>
        
            <IconStarFilled color="Yellow" />
            </Flex>
        
          </Flex>

        </Stack>
  );
}

export default OutfitCard;
