import { Image, Text, Button, Center, Grid, GridCol, Stack, Title } from "@mantine/core";


function HeroSection() {
  return (
    <Grid h="100%">
    <GridCol span={6} h="calc(100dvh - 60px)">
      <Center h="100%">
        <Stack >
          <Title order={1} c="#224F34" fz="75px" >
            Discover and Find Your Own Fashion!
          </Title>
          <Text c="#267D49" w={500} fz="24px" lh={1.5}>
            Explore our curated collection of stylish clothing and
            accessories tailored to your unique taste.
          </Text>
          <Button bg="#224F34" size="lg" w="40%" radius={10} >
            Explore Now
          </Button>
        </Stack>
      </Center>
    </GridCol>
    <GridCol span={6} >
    <Center h="100%">
    <Image src={"/Group 47.png"} w="25rem" h="auto" />
    </Center>
    </GridCol>
  </Grid>
  );
}

export default HeroSection;
