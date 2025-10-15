import { 
  VStack, Container, Text, SimpleGrid, useToast
} from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import React, { useEffect } from 'react'
import { useProductStore } from '../store/product'
import ProductCard from '../components/ProductCard'

const Homepage = () => {
  const { fetchProducts, products, deleteProduct, updateProduct } = useProductStore();
  const toast = useToast();
  
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);
  
  const handleEdit = async (productId, updatedData) => {
    try {
      const result = await updateProduct(productId, updatedData); // Store the result
      
      if (result.success) {
        toast({
          title: "Product Updated",
          description: result.message,
          status: "success",
          duration: 3000,
          isClosable: true,
        });
      } else {
        toast({
          title: "Error",
          description: result.message,
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      }
      
      return result; // ⭐ CRITICAL: Return the result to ProductCard
      
    } catch (error) {
      const errorResult = { success: false, message: "Failed to update product" };
      toast({
        title: "Error",
        description: errorResult.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return errorResult; // ⭐ Return error result too
    }
  };

  const handleDelete = async (productId) => {
    try {
      const { success, message } = await deleteProduct(productId);
      if (success) {
        toast({
          title: "Product Deleted",
          description: message,
          status: "success",
          duration: 3000,
          isClosable: true,
        });
      } else {
        toast({
          title: "Error",
          description: message,
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete product",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  return (
    <Container maxW="container.xl" py={12}>
      <VStack spacing={8}>
        <Text
          fontSize={"30px"}
          fontWeight={"bold"}
          textAlign={"center"}
          bgGradient="linear(to-r, cyan.400, blue.500)"
          bgClip="text"
        >
          Product Store
        </Text>

        {products && products.length > 0 ? (
          <SimpleGrid 
            columns={{
              base: 1,
              md: 2,
              lg: 3
            }}
            spacing={6}
            w={"full"}
          >
            {products.map(product => (
              <ProductCard 
                key={product._id} 
                product={product}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </SimpleGrid>
        ) : (
          <Text fontSize="xl" textAlign="center" fontWeight="bold" color="gray.500">
            No Product Found{" "}
            <Link to={"/create"}>
              <Text as="span" color="blue.500" _hover={{textDecoration: "underline" }}>
                Create a Product
              </Text>
            </Link>
          </Text>
        )}
      </VStack>
    </Container>
  )
}

export default Homepage