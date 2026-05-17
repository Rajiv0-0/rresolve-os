import { supabase } from "./supabase";

export async function getUserRole(email: string) {
  const { data } = await supabase
    .from("user_roles")
    .select("role")
    .eq("email", email)
    .single();

  return data?.role;
}