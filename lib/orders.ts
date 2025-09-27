import { supabase } from "./auth";

export interface Order {
  id: string;
  userId: string;
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  createdAt: Date;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
}

export const orderService = {
  async getUserOrders(userId: string): Promise<Order[]> {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("user_id", userId);

    if (error) {
      console.error("Error fetching orders:", error);
      return [];
    }
    return data.map((order) => ({
      ...order,
      createdAt: new Date(order.createdAt),
    }));
  },

  async getOrderById(orderId: string): Promise<Order | undefined> {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .single();

    if (error) {
      console.error("Error fetching order:", error);
      return undefined;
    }
    return {
      ...data,
      createdAt: new Date(data.createdAt),
    };
  },

  async createOrder(
    order: Omit<Order, "id" | "createdAt">,
  ): Promise<Order | null> {
    const { data, error } = await supabase
      .from("orders")
      .insert([order])
      .select()
      .single();

    if (error) {
      console.error("Error creating order:", error);
      return null;
    }
    return {
      ...data,
      createdAt: new Date(data.createdAt),
    };
  },
};
