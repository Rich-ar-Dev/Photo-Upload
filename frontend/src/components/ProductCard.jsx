import { DeleteIcon, EditIcon } from '@chakra-ui/icons';
import { 
  Box, 
  Text, 
  HStack, 
  IconButton, 
  useColorModeValue, 
  Image, 
  Heading, 
  useToast,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  VStack,
  Input,
  Button,
  ModalFooter
} from '@chakra-ui/react';
import React, { useState, useEffect } from 'react';

const ProductCard = ({ product, onEdit, onDelete }) => {
  const textColor = useColorModeValue("gray.600", "gray.200");
  const bg = useColorModeValue("white", "gray.800");
  const toast = useToast();
  
  // Edit Modal
  const { isOpen: isEditOpen, onOpen: onEditOpen, onClose: onEditClose } = useDisclosure();
  
  const [editProduct, setEditProduct] = useState({
    name: '',
    price: '',
    image: ''
  });

  // Initialize edit form with current product data when modal opens
  useEffect(() => {
    if (isEditOpen && product) {
      setEditProduct({
        name: product.name || '',
        price: product.price || '',
        image: product.image || ''
      });
    }
  }, [isEditOpen, product]);

  const handleDeleteProduct = async (pid) => {
    if (onDelete) {
      const { success, message } = await onDelete(pid);
      if (!success) {
        toast({
          title: "Error",
          description: message,
          status: "error",
          isClosable: true
        });
      } else {
        toast({
          title: "Success",
          description: message,
          status: "success",
          isClosable: true
        });
      }
    }
  };

  const handleEditProduct = async () => {
    try {
      if (onEdit) {
        console.log("Sending update:", product._id, editProduct); // Debug log
        const result = await onEdit(product._id, editProduct);
        console.log("Update result:", result); // Debug log
        
        if (result && result.success) {
          toast({
            title: "Success",
            description: result.message || "Product updated successfully!",
            status: "success",
            isClosable: true
          });
          onEditClose();
        } else {
          toast({
            title: "Error",
            description: result?.message || "Failed to update product",
            status: "error",
            isClosable: true
          });
        }
      } else {
        toast({
          title: "Error",
          description: "Edit function not available",
          status: "error",
          isClosable: true
        });
      }
    } catch (error) {
      console.error("Edit product error:", error);
      toast({
        title: "Error",
        description: "Failed to update product",
        status: "error",
        isClosable: true
      });
    }
  };

  const handleInputChange = (field, value) => {
    setEditProduct(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <> {/* Added Fragment wrapper */}
      <Box
        shadow="lg"
        rounded="lg"
        overflow="hidden"
        transition="all 0.3s"
        _hover={{ transform: "translateY(-5px)", shadow: "xl" }}
        bg={bg}
      >  
        <Image src={product.image} alt={product.name} h={48} w="full" objectFit="cover" />
        <Box p={4}>
          <Heading as="h3" size="md" mb={2}>
            {product.name}
          </Heading>
          <Text fontWeight="bold" fontSize="xl" color={textColor} mb={4}>
            ${product.price}
          </Text>
          <HStack spacing={2}>
            <IconButton 
              icon={<EditIcon />} 
              onClick={onEditOpen}
              colorScheme="blue" 
              aria-label="Edit product"
            />
            <IconButton 
              icon={<DeleteIcon />} 
              onClick={() => handleDeleteProduct(product._id)}
              colorScheme="red" 
              aria-label="Delete product"
            />
          </HStack>
        </Box>
      </Box>

      {/* Edit Product Modal - moved outside the main Box */}
      <Modal isOpen={isEditOpen} onClose={onEditClose} size="md">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Edit Product - {product.name}</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4} py={4}>
              <Text fontWeight="bold" width="100%">Product Name:</Text>
              <Input 
                placeholder="Enter product name"
                value={editProduct.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                size="lg"
                border="2px"
                borderColor="blue.200"
                _focus={{ borderColor: "blue.500" }}
              />
              
              <Text fontWeight="bold" width="100%">Price ($):</Text>
              <Input 
                placeholder="Enter price"
                type="number"
                value={editProduct.price}
                onChange={(e) => handleInputChange('price', e.target.value)}
                size="lg"
                border="2px"
                borderColor="blue.200"
                _focus={{ borderColor: "blue.500" }}
              />
              
              <Text fontWeight="bold" width="100%">Image URL:</Text>
              <Input 
                placeholder="Enter image URL"
                value={editProduct.image}
                onChange={(e) => handleInputChange('image', e.target.value)}
                size="lg"
                border="2px"
                borderColor="blue.200"
                _focus={{ borderColor: "blue.500" }}
              />
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="outline" mr={3} onClick={onEditClose}>
              Cancel
            </Button>
            <Button 
              colorScheme="blue" 
              onClick={handleEditProduct}
              isDisabled={!editProduct.name || !editProduct.price || !editProduct.image}
            >
              Save Changes
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default ProductCard;