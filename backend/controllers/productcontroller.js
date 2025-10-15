
import mongoose from "mongoose";
import Product from "../models/product.js";


export const getProducts = async (req,res) =>{
   try {
      const products = await Product.find({});
      res.status(200).json({success: true, data: products});

   } catch(error) {
      console.error("error in finding products", error.message);
      res.status(500).json({ success: false, message: "Server Error"});
   }
};

export const createProduct = async (req,res) =>{
 const product = req.body;
 if(!product.name || !product.price || !product.image ) {
   return res.status(400).json({ success: false, message:"Please provide all fields"})
 } 

 const newProduct = new Product(product);
 try {
   await newProduct.save();
   res.status(201).json({ success: true, data: newProduct});

 } catch(error) {
   console.error("Error in creating product", error.message);
   res.status(500).json({ success: false, message: "Server error"});
 }

};

 export const updateProduct =  async (req, res) => { // Fixed path
   const { id } = req.params;
   const product = req.body;

   if (!mongoose.Types.ObjectId.isValid(id)) { // Fixed
      return res.status(400).json({ success: false, message: "Invalid product ID" }); // Fixed
   }

   try {
      const updatedProduct = await Product.findByIdAndUpdate(id, product, { new: true }); // Fixed variable
      res.status(200).json({ success: true, data: updatedProduct });

   } catch(error) {
      res.status(404).json({ success: false, message: "Product not found" });
   }
};


export const deleteProduct = async (req,res) => {
   const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) { // Fixed
      return res.status(400).json({ success: false, message: "Invalid product ID" }); // Fixed
   }


   try {
      await Product.findByIdAndDelete(id);
      res.status(200).json({success: true, message: "Product deleted successfully"})
   } catch (error) {
      console.error("Error in deleting", error.message);
      res.status(500).json( { success: false, message: "Server Error"});
   }
};
