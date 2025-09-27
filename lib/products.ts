import { supabase } from "./auth";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  isOutOfStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export const productService = {
  async getAllProducts(): Promise<Product[]> {
    const { data, error } = await supabase.from("products").select("*");
    if (error) {
      console.error("Error fetching products:", error);
      return [];
    }
    return data.map((product) => ({
      ...product,
      isOutOfStock: product.stock === 0,
    }));
  },

  async getProductById(id: string): Promise<Product | undefined> {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single();
    if (error) {
      console.error("Error fetching product:", error);
      return undefined;
    }
    return {
      ...data,
      isOutOfStock: data.stock === 0,
    };
  },

  async updateProduct(
    id: string,
    updates: Partial<Product>,
  ): Promise<Product | null> {
    const { isOutOfStock, ...rest } = updates as any; // eslint-disable-line @typescript-eslint/no-unused-vars
    const { data, error } = await supabase
      .from("products")
      .update(rest)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("Error updating product:", error);
      return null;
    }
    return data;
  },

  async addProduct(
    product: Omit<Product, "id" | "isOutOfStock">,
  ): Promise<Product | null> {
    const { isOutOfStock, ...rest } = product as any; // eslint-disable-line @typescript-eslint/no-unused-vars
    const { data, error } = await supabase
      .from("products")
      .insert([rest])
      .select()
      .single();

    if (error) {
      console.error("Error adding product:", error);
      return null;
    }
    return data;
  },

  async uploadImage(file: File): Promise<string | null> {
    const fileName = `${Date.now()}-${file.name}`;
    const { data, error } = await supabase.storage
      .from("product_images")
      .upload(fileName, file);

    if (error) {
      console.error("Error uploading image:", error);
      return null;
    }

    const { data: publicUrlData } = supabase.storage
      .from("product_images")
      .getPublicUrl(data.path);

    return publicUrlData.publicUrl;
  },

  async deleteProduct(id: string): Promise<boolean> {
    // First, get the product to check if it has an image
    const product = await this.getProductById(id);
    
    // Delete the product from the database
    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Error deleting product:", error);
      return false;
    }

    // If product had an image, try to delete it from storage
    if (product?.image) {
      try {
        const imagePath = product.image.split("/").pop(); // Get filename from URL
        if (imagePath) {
          await supabase.storage
            .from("product_images")
            .remove([imagePath]);
        }
      } catch (error) {
        console.error("Error deleting product image:", error);
        // Continue even if image deletion fails
      }
    }

    return true;
  },
};
