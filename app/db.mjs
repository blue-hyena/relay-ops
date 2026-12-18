import { createClient } from "@supabase/supabase-js";
export const db = createClient(
  "https://ejhcluiteumsrqmvjgzc.supabase.co",
  "sb_publishable_ynPGPgPUqIj8YktqakCYiA_LCdd9gRp",
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  },
);
