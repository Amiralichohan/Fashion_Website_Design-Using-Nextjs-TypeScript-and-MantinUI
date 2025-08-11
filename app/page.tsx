import {
  Stack,
  Grid,
  GridCol,
  Title,
  Text,
  Button,
  Center,
  Image,
  Box,
  Flex,
  SimpleGrid,
  Card,
} from "@mantine/core";
import Header from "./Components/Header";
import HeroSection from "./Components/HeroSection";
import OutfitCard from "./Components/OutfitCard";
import {
  IconArrowLeft,
  IconArrowRight,
  IconAt,
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandTwitter,
  IconQuoteFilled,
} from "@tabler/icons-react";
import Footer from "./Components/Footer";

const OutfitCardData = [
  {
    picture: "/Card1.png",
    title: "Textured Sunset Shirt",
    pictureBackground: "#e7e7ef",
    price: "$49.99",
    rating: "5.0",
    marginx: "lg",
  },
  {
    picture: "/Card2.5.png",
    title: "White Solid Formal Shirt",
    pictureBackground: "#e7e7ef",
    price: "$50.99",
    rating: "4.0",
    marginx: "lg",
  },
  {
    picture: "/Card3.png",
    title: "Shine On Me Blouse",
    pictureBackground: "#e7e7ef",
    price: "$99.99",
    rating: "5.0",
    marginx: "lg",
  },
  {
    picture: "/Card4.png",
    title: "Gray Solid Padded Jacket",
    pictureBackground: "#e7e7ef",
    price: "$99.99",
    rating: "5.0",
    marginx: "lg",
  },
  {
    picture: "/Card5.png",
    title: "Printed Loose T-shirt",
    pictureBackground: "#e7e7ef",
    price: "$40.99",
    rating: "4.0",
    marginx: "lg",
  },
  {
    picture: "/Card6.png",
    title: "Summer Wind Crop Shirt",
    pictureBackground: "#e7e7ef",
    price: "$40.99",
    rating: "4.7",
    marginx: "lg",
  },
  {
    picture: "/Card7.png",
    title: "Textured Sunset Shirt",
    pictureBackground: "#e7e7ef",
    price: "$49.99",
    rating: "5.0",
    marginx: "lg",
  },
  {
    picture: "/Card8.png",
    title: "Solid Round Neck T-shirt",
    pictureBackground: "#e7e7ef",
    price: "$49.99",
    rating: "5.0",
    marginx: "lg",
  },
];

const BestSellerOutfitCard = [
  {
    picture: "pretty.png",
    title: "Regular Fit Long Sleeve Top",
    pictureBackground: "#93b9a2",
    price: "$38.99",
    rating: "4.5",
    height: "22rem",
  },
  {
    picture: "/Pretty2.png",
    title: "Black Crop Tailored Jacket",
    pictureBackground: "#a9d4ba",
    price: "$39.99",
    rating: "5.5",
    height: "22rem",
  },
  {
    picture: "/Pretty3.png",
    title: "Textured Sunset Shirt",
    pictureBackground: "#cadcd0",
    price: "$49.99",
    rating: "3.5",
    height: "22rem",
  },
];

const TimesSlotCard = [
  {
    title: "06",
    subtitle: "Days",
  },
  {
    title: "08",
    subtitle: "Hours",
  },
  {
    title: "45",
    subtitle: "Minutes",
  },
];

const DesignerCard = [
  {
    picture: "/Designer1.png",
    title: "Accessories",
    description:
      "Complete your ensemble with designer accessories such as handbags, scarves, belts, and hats.",
  },
  {
    picture: "/Designer2.png",
    title: "Dresses",
    description:
      "Explore a stunning range of designer dresses, including evening gowns and chic day dresses.",
  },
  {
    picture: "/Designer3.png",
    title: "Outerwear",
    description:
      "Browse luxurious designer coats, jackets, and blazers to stay stylishly warm during colder seasons.",
  },
];

const FeedbackCard = [
  {
    name: "Emily Wilson",
    feedback:
      "The customer experience was exceptional from start to finish. The website is user-friendly, the checkout process was smooth, and the clothes I ordered fit perfectly. I'm beyond satisfied!",
  },
  {
    name: "Sarah Thompson",
    feedback:
      "I absolutely love the quality and style of the clothing I purchased from this website. customer service was outstanding, and I received my order quickly. Highly recommended!",
  },
  {
    name: "Olivia Martinez",
    feedback:
      "I had a great experience shopping on this website. The clothes I bought are fashionable and comfortable. Highly satisfied!",
  },
];

export default function Home() {
  return (
    <Stack h="100%">
      <Stack bg="#C2EFD4" h="100vh" px="4rem" py="md">
        <Header />
        <HeroSection />
      </Stack>
      <Stack align="center" gap="lg" py="lg">
        <Title order={2} c="#224F34" fz="3rem">
          Best Selling
        </Title>
        <Text c="#267D49" w={500} fz="22px" lh={1.5} ta="center">
          Get in on the trend with our curated selection of best-selling styles.
        </Text>
        <SimpleGrid cols={3}>
          {BestSellerOutfitCard.map((data, index) => {
            return (
              <OutfitCard
                key={index}
                picture={data.picture}
                title={data.title}
                pictureBackground={data.pictureBackground}
                price={data.price}
                rating={data.rating}
                height={data.height}
              />
            );
          })}
        </SimpleGrid>

        <Button
          size="md"
          bg="transparent"
          c="#224F34"
          style={{ border: "2px solid #224F34" }}
          rightSection={<IconArrowRight size={14} />}
        >
          See all
        </Button>
      </Stack>
      <Stack align="center" gap="lg" py="xl">
        <Title c="#224F34" fz="2rem">
          Our Products
        </Title>
        <Flex gap="xl">
          <Text fz="22px" fw={400} c="#224F34" px="xl">
            Sale
          </Text>
          <Text
            fz="22px"
            fw={400}
            c="#224F34"
            px="xl"
            style={{ textDecoration: "underline #224F34" }}
          >
            Hot
          </Text>
          <Text fz="22px" fw={400} c="#224F34" px="xl">
            New arrivals
          </Text>
          <Text fz="22px" fw={400} c="#224F34" px="xl">
            Accesories
          </Text>
        </Flex>
        <SimpleGrid cols={4}>
          {OutfitCardData.map((data, index) => {
            return <OutfitCard key={index} {...data} />;
          })}
        </SimpleGrid>
      </Stack>
      <Card m={"xl"} radius="md">
        <Grid bg="rgb(154, 235, 186)" align="center" px="xl">
          <GridCol span={6}>
            <Image src="/Exclusive.png" w="auto" h="30rem" />
          </GridCol>

          <GridCol span={6}>
            <Stack gap="md">
              <Title order={2} c="#224F34" fz="3rem">
                Exclusive Offer
              </Title>
              <Text c=" #224F34" fz="25px" fw={500}>
                Unlock the ultimate style upgrade with our exclusive offer Enjoy
                savings of up to 40% off on our latest New Arrivals
              </Text>

              <Flex gap="xl">
                {TimesSlotCard.map((data, index) => {
                  return (
                    <Card key={index} px="lg" py="lg">
                      <Stack align="center" justify="center" gap="xs">
                        <Text fw={500} fz="2rem" c="#224F34" lh={0.5}>
                          {data.title}
                        </Text>
                        <Text fw={500} fz="20px" c="#224F34">
                          {data.subtitle}
                        </Text>
                      </Stack>
                    </Card>
                  );
                })}
              </Flex>
              <Button bg="#224F34" size="xl" w="40%" radius={5}>
                Buy Now
              </Button>
            </Stack>
          </GridCol>
        </Grid>
      </Card>

      <Stack pt="5rem" align="center" justify="center" gap="xl">
        <Title c="#224F34" fz="3rem">
          Designer Clothes For You
        </Title>
        <Text c="#224F34" fz="22px">
          Immerse yourself in the world of luxury fashion with our meticulously
          crafted designer clothes!
        </Text>

        <Flex gap="xs" px="5rem">
          {DesignerCard.map((data, index) => {
            return (
              <Stack key={index} align="center">
                <Box bg="#D3E2D7">
                  <Image src={data.picture} w="auto" h="25rem" />
                </Box>

                <Title order={2} c="#224F34">
                  {data.title}
                </Title>
                <Text c="#224F34" fz="15px" ta="center" w="70%">
                  {data.description}
                </Text>
              </Stack>
            );
          })}
        </Flex>
      </Stack>

      <Stack align="center" gap="3rem">
        <Title order={1} c="#224F34" pt="6rem" fz="3rem">
          Feedback Corner
        </Title>
        <Flex gap="lg" pt="1rem" m="2rem">
          {FeedbackCard.map((data, index) => {
            return (
              <Card
                bg="#C2EFD4"
                w="25rem"
                h="15rem"
                radius="md"
                pt="1rem"
                key={index}
              >
                <Stack gap="lg">
                  <IconQuoteFilled style={{ color: "#224F34" }} />
                  <Title c="#224F34">{data.name}</Title>
                  <Text c="#6F6F6F">{data.feedback}</Text>
                </Stack>
              </Card>
            );
          })}
        </Flex>
      </Stack>
      <Flex py="xl" justify="center" align="center" px="2rem" gap="xl">
        <Box
          bg="white"
          p="md"
          style={{
            cursor: "pointer",
            boxShadow: "black 0px 0px 5px",
            radius: "md",
          }}
        >
          <Center>
            <IconArrowLeft style={{ color: "#224F34" }} />
          </Center>
        </Box>
        <Box
          bg="#C2EFD4"
          p="md"
          style={{
            cursor: "pointer",
            boxShadow: "black 0px 0px 5px",
            radius: "md",
          }}
        >
          <Center>
            <IconArrowRight style={{ color: "#224F34" }} />
          </Center>
        </Box>
      </Flex>

      <Footer />
    </Stack>
  );
}
