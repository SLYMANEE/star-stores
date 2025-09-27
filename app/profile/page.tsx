"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { BottomNav } from "@/components/bottom-nav";
import { StarLogo } from "@/components/star-logo";
import { ProtectedRoute } from "@/components/protected-route";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProfileSettings } from "@/components/profile/profile-settings";
import { OrderHistory } from "@/components/profile/order-history";
import {
  ArrowLeft,
  User,
  Package,
  Settings,
  LogOut,
  Shield,
} from "lucide-react";
import { orderService, type Order } from "@/lib/orders";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (user) {
        const userOrders = await orderService.getUserOrders(user.id);
        setOrders(userOrders);
      }
      setLoading(false);
    };
    fetchOrders();
  }, [user]);

  const handleLogout = () => {
    logout();
    router.push("/auth");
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
              <h1 className="text-xl font-bold text-foreground">Profile</h1>
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-4 max-w-4xl mx-auto">
          {/* Profile Header */}
          <Card className="mb-6 bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
            <CardHeader>
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                  <User className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-2xl text-balance">
                    {user?.name}
                  </CardTitle>
                  <p className="text-muted-foreground">{user?.email}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <Badge variant="secondary">Customer</Badge>
                    {user?.isAdmin && (
                      <Badge className="bg-primary text-primary-foreground">
                        <Shield className="w-3 h-3 mr-1" />
                        Admin
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Profile Tabs */}
          <Tabs defaultValue="orders" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="orders" className="flex items-center">
                <Package className="w-4 h-4 mr-2" />
                Orders
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </TabsTrigger>
            </TabsList>

            <TabsContent value="orders" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Order History</h2>
                  <Badge variant="outline">{orders.length} orders</Badge>
                </div>
                {loading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div
                        key={i}
                        className="bg-card p-4 rounded-lg shadow-sm animate-pulse"
                      >
                        <div className="h-8 bg-muted rounded w-3/4 mb-2" />
                        <div className="h-4 bg-muted rounded w-1/2" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <OrderHistory orders={orders} />
                )}
              </div>
            </TabsContent>

            <TabsContent value="settings" className="mt-6">
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Account Settings</h2>
                <ProfileSettings />
              </div>
            </TabsContent>
          </Tabs>
        </main>

        <BottomNav />
      </div>
    </ProtectedRoute>
  );
}
