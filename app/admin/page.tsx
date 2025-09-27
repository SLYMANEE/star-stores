"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { ProtectedRoute } from "@/components/protected-route";
import { Button } from "@/components/ui/button";
import { ArrowLeft, PlusCircle } from "lucide-react";
import { productService, type Product } from "@/lib/products";
import { AdminStats } from "@/components/admin/admin-stats";
import { ProductList } from "@/components/admin/product-list";
import { ProductForm } from "@/components/admin/product-form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";

export default function AdminPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Fetch products
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const fetchedProducts = await productService.getAllProducts();
      setProducts(fetchedProducts);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to fetch products. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  // Initial load
  useEffect(() => {
    if (!user?.isAdmin) {
      router.push("/");
      return;
    }
    fetchProducts();
  }, [user, router, fetchProducts]);

  // Handle dialog close
  const handleDialogClose = useCallback(() => {
    setIsFormOpen(false);
    // Clear selected product after animation
    setTimeout(() => {
      setSelectedProduct(null);
    }, 300);
  }, []);

  // Handle edit
  const handleEdit = useCallback(async (product: Product) => {
    try {
      setLoading(true);
      const freshProduct = await productService.getProductById(product.id);
      if (freshProduct) {
        // Update state in a single batch
        requestAnimationFrame(() => {
          setSelectedProduct(freshProduct);
          setIsFormOpen(true);
        });
      }
    } catch (error) {
      console.error("Error preparing product edit:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to load product details. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  // Handle delete
  const handleDelete = useCallback(async (productId: string) => {
    try {
      setLoading(true);
      const success = await productService.deleteProduct(productId);
      if (success) {
        setProducts((prev) => prev.filter((p) => p.id !== productId));
        toast({
          title: "Success",
          description: "Product deleted successfully.",
        });
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to delete product. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  // Handle toggle out of stock
  const handleToggleOutOfStock = useCallback(async (product: Product) => {
    try {
      setLoading(true);
      const updatedProduct = await productService.updateProduct(product.id, {
        isOutOfStock: !product.isOutOfStock,
      });
      if (updatedProduct) {
        setProducts((prev) =>
          prev.map((p) => (p.id === product.id ? updatedProduct : p))
        );
        toast({
          title: "Success",
          description: `Product marked as ${updatedProduct.isOutOfStock ? "out of" : "in"} stock.`,
        });
      }
    } catch (error) {
      console.error("Error updating product stock:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to update product stock status. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  // Handle form submit
  const handleFormSubmit = useCallback(async (product: Product) => {
    try {
      setLoading(true);
      if (selectedProduct) {
        const updatedProduct = await productService.updateProduct(
          product.id,
          product
        );
        if (updatedProduct) {
          setProducts((prev) =>
            prev.map((p) => (p.id === product.id ? updatedProduct : p))
          );
          toast({
            title: "Success",
            description: "Product updated successfully.",
          });
          handleDialogClose();
        }
      } else {
        const newProduct = await productService.addProduct(product);
        if (newProduct) {
          setProducts((prev) => [...prev, newProduct]);
          toast({
            title: "Success",
            description: "Product added successfully.",
          });
          handleDialogClose();
        }
      }
    } catch (error) {
      console.error("Error saving product:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to save product. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }, [selectedProduct, handleDialogClose, toast]);

  if (!user?.isAdmin) {
    return null;
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between p-4 max-w-7xl mx-auto">
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/")}
                disabled={loading}
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <h1 className="text-xl font-bold text-foreground">
                Admin Dashboard
              </h1>
            </div>
            <Button
              size="sm"
              onClick={() => {
                setSelectedProduct(null);
                setIsFormOpen(true);
              }}
              disabled={loading}
            >
              <PlusCircle className="w-4 h-4 mr-2" />
              Add Product
            </Button>
          </div>
        </header>

        <main className="p-4 max-w-7xl mx-auto">
          <AdminStats productCount={products.length} />
          <div className="mt-6 relative">
            {loading && (
              <div className="absolute inset-0 bg-background/50 backdrop-blur-sm flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            )}
            <ProductList
              products={products}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onToggleOutOfStock={handleToggleOutOfStock}
            />
          </div>
        </main>

        <Dialog 
          open={isFormOpen} 
          onOpenChange={(open) => {
            if (!open) {
              handleDialogClose();
            }
          }}
        >
          <DialogContent
            onPointerDownOutside={(e) => {
              if (e.target instanceof Element && e.target.closest('[role="menu"]')) {
                e.preventDefault();
              }
            }}
          >
            <DialogHeader>
              <DialogTitle>
                {selectedProduct ? "Edit Product" : "Add Product"}
              </DialogTitle>
            </DialogHeader>
            <ProductForm
              product={selectedProduct}
              onSubmit={handleFormSubmit}
              key={selectedProduct?.id || 'new'} // Force form reset when product changes
            />
          </DialogContent>
        </Dialog>
      </div>
    </ProtectedRoute>
  );
}