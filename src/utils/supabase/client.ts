import { createBrowserClient } from "@supabase/ssr";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

/**
 * Create a Supabase client for Client Components in the browser.
 */
export const createClient = () =>
  createBrowserClient(supabaseUrl!, supabaseKey!);
