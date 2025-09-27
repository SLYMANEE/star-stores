"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { BottomNav } from "@/components/bottom-nav";
import { StarLogoWithText } from "@/components/star-logo";
import { ProtectedRoute } from "@/components/protected-route";
import { Button } from "@/components/ui/button";
import { LogOut, Settings, Sparkles } from "lucide-react";
import { productService, type Product } from "@/lib/products";
import { useAuth } from "@/contexts/auth-context";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const products = await productService.getAllProducts();
      setProducts(products);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/auth");
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background pb-20">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between p-4 max-w-6xl mx-auto">
            <div className="flex items-center space-x-3">
              <StarLogoWithText />
              <div className="hidden sm:block">
                <p className="text-sm text-muted-foreground">
                  Welcome back, {user?.name}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {user?.isAdmin && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => router.push("/admin")}
                >
                  <Settings className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Admin</span>
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-12">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <div className="flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-primary mr-2" />
              <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
                Premium Quality Products
              </h1>
            </div>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
              Discover our carefully curated collection of high-quality products
              designed to enhance your lifestyle
            </p>
          </div>
        </section>

        {/* Main Content */}
        <main className="p-4 max-w-6xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Featured Products
            </h2>
            <div className="w-16 h-1 bg-primary rounded-full mb-4" />
            <p className="text-muted-foreground">
              Handpicked items from our premium collection
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="bg-card p-4 rounded-lg shadow-sm animate-pulse"
                >
                  <div className="aspect-square bg-muted rounded-lg mb-4" />
                  <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                  <div className="h-3 bg-muted rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {!loading && products.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                <Sparkles className="w-12 h-12 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                No products available
              </h3>
              <p className="text-muted-foreground">
                Check back soon for new arrivals!
              </p>
            </div>
          )}
        </main>

        <BottomNav />
      </div>
    </ProtectedRoute>
  );
}
