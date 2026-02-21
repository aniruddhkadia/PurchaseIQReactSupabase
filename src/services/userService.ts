import { supabase } from "../lib/supabase";

export interface UserProfile {
  id: string;
  username: string;
  email: string;
  role: string;
  phone?: string;
  location?: string;
  created_at?: string;
}

export const userService = {
  /**
   * Fetch all users for administration
   * Only accessible if RLS allows (super_admin)
   */
  async getAllUsers() {
    const { data, error } = await supabase
      .from("user_profiles")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data as UserProfile[];
  },

  /**
   * Update user profile data including role
   */
  async updateUser(userId: string, updates: Partial<UserProfile>) {
    const { data, error } = await supabase
      .from("user_profiles")
      .update(updates)
      .eq("id", userId)
      .select()
      .single();

    if (error) throw error;
    return data as UserProfile;
  },

  /**
   * Delete a user profile and potentially trigger auth deletion
   * Note: Actual auth deletion usually requires admin API or Edge Function
   */
  async deleteUser(userId: string) {
    const { error } = await supabase
      .from("user_profiles")
      .delete()
      .eq("id", userId);

    if (error) throw error;
    return true;
  },
};
