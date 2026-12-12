import { supabase } from "./supabase";

export async function signInWithDiscord(): Promise<void> {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "discord",
    options: {
      scopes: "identify",
      redirectTo: window.location.origin
    }
  });

  if (error) throw error;
}

export async function signOut(): Promise<void> {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}
