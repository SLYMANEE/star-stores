import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Missing Supabase URL or anon key.");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface User {
  id: string;
  email: string;
  name: string;
  isAdmin: boolean;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export const authService = {
  async login(email: string, password: string): Promise<User | null> {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error("Login error:", error);
      return null;
    }

    if (data.user) {
      const { data: userProfile, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", data.user.id)
        .single();

      if (profileError) {
        console.error("Error fetching profile:", profileError);
        return null;
      }

      return {
        id: data.user.id,
        email: data.user.email!,
        name: userProfile.full_name,
        isAdmin: userProfile.is_admin,
      };
    }

    return null;
  },

  async register(
    email: string,
    password: string,
    name: string,
  ): Promise<User | null> {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
        },
      },
    });

    if (error) {
      console.error("Registration error:", error);
      return null;
    }

    if (data.user) {
      return {
        id: data.user.id,
        email: data.user.email!,
        name: name,
        isAdmin: false,
      };
    }

    return null;
  },

  async logout(): Promise<void> {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Logout error:", error);
    }
  },

  async getCurrentUser(): Promise<User | null> {
    const { data, error } = await supabase.auth.getUser();

    if (error) {
      console.error("Error getting user:", error);
      return null;
    }

    if (data.user) {
      const { data: userProfile, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", data.user.id)
        .single();

      if (profileError) {
        console.error("Error fetching profile:", profileError);
        return null;
      }

      return {
        id: data.user.id,
        email: data.user.email!,
        name: userProfile.full_name,
        isAdmin: userProfile.is_admin,
      };
    }

    return null;
  },

  setCurrentUser(user: User | null): void {
    // This function is no longer needed as Supabase handles session management.
  },
};
