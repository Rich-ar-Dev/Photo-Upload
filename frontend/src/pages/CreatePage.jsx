import { 
  useColorModeValue, 
  VStack, 
  Container, 
  Heading, 
  Box, 
  Button, 
  Input,
  useToast // Added missing import
} from "@chakra-ui/react";
import { useState } from "react";
import { useProductStore } from "../store/product";

const CreatePage = () => {
    const [newProduct, setNewProduct] = useState({
        name: "",
        price: "",
        image: "",
    });

    const toast = useToast(); // Added missing parentheses
    
    const { createProduct } = useProductStore();

    const handleAddProduct = async () => {
        const { success, message } = await createProduct(newProduct);
        if(!success) {
            toast({
                title:"Error",
                description: message,
                status: "error",
                isClosable: true
            });
        } else {
            toast({
                title:"Success",
                description: message,
                status: "success", // Fixed: "sucess" -> "success"
                isClosable: true
            });
            // Clear form after successful submission
            setNewProduct({ name: "", price: "", image: "" });
        }
    }; // Added missing closing brace and semicolon

    return (
        <Container maxW={"container.sm"} py={8}>
            <VStack spacing={8}>
                <Heading as="h1" size={"2xl"} textAlign={"center"} mb={8}>
                    Create New Product 
                </Heading>
                <Box 
                    w={"full"} 
                    bg={useColorModeValue("white", "gray.800")}
                    p={6} 
                    rounded={"lg"} 
                    shadow="md"
                >
                    <VStack spacing={4}>
                        <Input 
                            placeholder="Enter product name"
                            name="name"
                            value={newProduct.name}
                            onChange={(e) => setNewProduct({...newProduct, name: e.target.value })}
                        />
                        
                        <Input 
                            placeholder="Enter price"
                            name="price"
                            type="number"
                            value={newProduct.price}
                            onChange={(e) => setNewProduct({...newProduct, price: e.target.value })}
                        />
                        
                        <Input 
                            placeholder="Enter image URL"
                            name="image"
                            value={newProduct.image}
                            onChange={(e) => setNewProduct({...newProduct, image: e.target.value })}
                        />
                        
                        <Button colorScheme="blue" onClick={handleAddProduct} w="full" size="lg" mt={4}>
                            Add Product 
                        </Button>
                    </VStack>
                </Box>
            </VStack>
        </Container>
    );
};

export default CreatePage;