import { Button, Flex, Group, Text, Image, Box, Divider, Input, Stack, Title } from "@mantine/core";
import { IconBrandFacebook, IconBrandInstagram, IconBrandTwitter, IconShoppingBagCheck } from "@tabler/icons-react";

const FooterData = [
  {
    title: "SHOP",
    items: ["Products", "Overviews", "Pricing", "Releases"],
  },
  {
    title: "COMPANY",
    items: ["About Us", "Contact", "News", "Support"],
  },
];

function Footer() {
  return (
    <Box bg="#224F34" w="auto">
        <Stack>
          <Group justify="center" px="xl" py="lg" gap="12rem">
            <Stack px="lg">
              <Title order={1} c="#ffffff">
                Rivo
              </Title>
              <Text c="#ffffff">Social Media</Text>
              <Flex c="#C2EFD4" gap="lg">
                <IconBrandFacebook />
                <IconBrandTwitter />
                <IconBrandInstagram />
              </Flex>
            </Stack>
            {FooterData.map((data, index) => {
              return (
                <Stack key={index} py="xl">
                  <Text fw={500} c="white">
                    {data.title}
                  </Text>
                  {data.items.map((itemList) => {
                    return (
                      <Stack>
                        <Text c="white">{itemList}</Text>
                      </Stack>
                    );
                  })}
                </Stack>
              );
            })}
            <Stack>
              <Text c="white" fw={500}>
                STAY UP TO DATE
              </Text>
              <Flex bg="#A3F3BE">
                <Input placeholder=" Enter Your email" />
                <Button bg="#A3F3BE" c="#224F34">
                  Submit
                </Button>
              </Flex>
            </Stack>
          </Group>
        </Stack>

        <Flex justify="center" gap="xl" pb="lg">
          <Divider
            size="xs" // thickness
            w="40%" // width in px
            pt={"lg"}
           
          />
            <Text c="white">Terms</Text>
            <Text c="white">Privacy</Text>
            <Text c="white">Cookies</Text>
         
        </Flex>
      </Box>
  );
}

export default Footer;
