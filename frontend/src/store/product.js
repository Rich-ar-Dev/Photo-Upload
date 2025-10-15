import { create } from "zustand";

export const useProductStore = create((set) => ({
    products: [],
    setProducts: (products) => set({ products }),
    
    fetchProducts: async () => {
        try {
            const res = await fetch("/api/products");
            const data = await res.json();
            if (data.success) {
                set({ products: data.data });
            }
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    },
    
    createProduct: async (newProduct) => {
        if(!newProduct.name || !newProduct.image || !newProduct.price) {
            return {success:false, message: "Please fill in all fields."}
        }
        const res = await fetch("/api/products", {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(newProduct)
        })
        const data = await res.json();
        set((state) => ({products:[...state.products, data.data]}))
        return {success:true, message: "Product created successfully."}
    },
    
    deleteProduct: async (pid) => {
        try {
            const res = await fetch(`/api/products/${pid}`, {
                method: "DELETE",
            });
            const data = await res.json();
            if(!data.success) return {success:false, message: data.message};

            set(state => ({ products: state.products.filter(product => product._id !== pid)}));
            return { success: true, message: data.message || "Product deleted successfully" };
        } catch (error) {
            return { success: false, message: "Error deleting product" };
        }
    },

    updateProduct: async (productId, updatedData) => {
        try {
            // Validate required fields
            if(!updatedData.name || !updatedData.image || !updatedData.price) {
                return {success:false, message: "Please fill in all fields."}
            }
            
            const res = await fetch(`/api/products/${productId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedData)
            });
            
            // Check if response is ok
            if (!res.ok) {
                throw new Error(`HTTP error! status: ${res.status}`);
            }
            
            const data = await res.json();
            console.log("Update response:", data); // For debugging
            
            if (data.success) {
                set((state) => ({
                    products: state.products.map(product => 
                        product._id === productId ? data.data : product
                    )
                }));
                return { success: true, message: "Product updated successfully" };
            } else {
                return { success: false, message: data.message || "Failed to update product" };
            }
        } catch (error) {
            console.error("Update product error:", error);
            return { success: false, message: "Error updating product" };
        }
    }
}));