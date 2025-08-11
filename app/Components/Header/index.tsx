import { Button, Flex, Group, Text, Image } from "@mantine/core";
import { IconShoppingBagCheck } from "@tabler/icons-react";

function Header() {
  return (
    <Group justify="space-between">
      <Image src={"/Rivo.png"} h="2rem" w="auto" p="3px" />
      <Flex gap="xl" justify="center">
        <Text fz="22px" fw={500} c="#224F34">
          Home
        </Text>
        <Text fz="22px" fw={500} c="#224F34">
          Shop
        </Text>
        <Text fz="22px" fw={500} c="#224F34">
          Features
        </Text>
        <Text fz="22px" fw={500} c="#224F34">
          Contact
        </Text>
      </Flex>
      <Flex align="center" gap="xl">
        <IconShoppingBagCheck color="#224F34" size={35} />

        <Button
          bg="transparent"
          c="#224F34"
          style={{ border: "2px solid #224F34" }}
        >
          Login
        </Button>
      </Flex>
    </Group>
  );
}

export default Header;
