"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useCart } from "@/contexts/cart-context";
import { BottomNav } from "@/components/bottom-nav";
import { StarLogo } from "@/components/star-logo";
import { ProtectedRoute } from "@/components/protected-route";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft,
  Minus,
  Plus,
  Trash2,
  MessageCircle,
  ShoppingBag,
} from "lucide-react";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, getTotalPrice, clearCart } =
    useCart();
  const router = useRouter();

  const handleWhatsAppCheckout = () => {
    const message = `Hello! I'd like to purchase the following items from Star Stores:\n\n${items
      .map(
        (item) =>
          `• ${item.product.name} (Qty: ${item.quantity}) - ₦${(item.product.price * item.quantity).toLocaleString()}`,
      )
      .join(
        "\n",
      )}\n\nTotal: ₦${getTotalPrice().toLocaleString()}\n\nPlease let me know how to proceed with the payment.`;

    const whatsappUrl = `https://wa.me/2348144611665?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background pb-20">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between p-4 max-w-4xl mx-auto">
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" onClick={() => router.back()}>
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <StarLogo className="w-8 h-8" />
              <div>
                <h1 className="text-xl font-bold text-foreground">
                  Shopping Cart
                </h1>
                <p className="text-sm text-muted-foreground">
                  {items.length} {items.length === 1 ? "item" : "items"}
                </p>
              </div>
            </div>
            {items.length > 0 && (
              <Button variant="outline" size="sm" onClick={clearCart}>
                Clear Cart
              </Button>
            )}
          </div>
        </header>

        {/* Main Content */}
        <main className="p-4 max-w-4xl mx-auto">
          {items.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <ShoppingBag className="w-12 h-12 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Your cart is empty
              </h2>
              <p className="text-muted-foreground mb-8 text-balance">
                Discover our amazing products and add them to your cart
              </p>
              <Button onClick={() => router.push("/")} size="lg">
                Start Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Cart Items */}
              <div className="space-y-4">
                {items.map((item) => (
                  <Card key={item.product.id} className="overflow-hidden">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-4">
                        <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                          <Image
                            src={item.product.image || "/placeholder.svg"}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-foreground truncate text-balance">
                            {item.product.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            ₦{item.product.price.toLocaleString()} each
                          </p>
                          <div className="flex items-center space-x-2 mt-3">
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity - 1,
                                )
                              }
                              disabled={item.quantity <= 1}
                              className="h-8 w-8"
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <Input
                              type="number"
                              value={item.quantity}
                              onChange={(e) =>
                                updateQuantity(
                                  item.product.id,
                                  Number.parseInt(e.target.value) || 1,
                                )
                              }
                              className="w-16 text-center h-8"
                              min="1"
                              max={item.product.stock}
                            />
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity + 1,
                                )
                              }
                              disabled={item.quantity >= item.product.stock}
                              className="h-8 w-8"
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg text-foreground">
                            ₦
                            {(
                              item.product.price * item.quantity
                            ).toLocaleString()}
                          </p>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-destructive hover:text-destructive hover:bg-destructive/10 mt-2"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Cart Summary */}
              <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-lg font-semibold text-foreground">
                      Total Amount
                    </span>
                    <span className="text-3xl font-bold text-primary">
                      ₦{getTotalPrice().toLocaleString()}
                    </span>
                  </div>
                  <Button
                    onClick={handleWhatsAppCheckout}
                    className="w-full"
                    size="lg"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Checkout via WhatsApp
                  </Button>
                  <p className="text-xs text-muted-foreground text-center mt-3 text-balance">
                    You'll be redirected to WhatsApp to complete your secure
                    purchase
                  </p>
                </CardContent>
              </Card>
            </div>
          )}
        </main>

        <BottomNav />
      </div>
    </ProtectedRoute>
  );
}
