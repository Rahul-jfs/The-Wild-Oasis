import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://qqlhmynyrtgvlgoiqdnv.supabase.co";
const supabaseKey = "sb_publishable_aHhgdEP0mMeFsv20R_I8tg_ORaz8O6k";
const supabase = createClient(supabaseUrl, supabaseKey);
export default supabase;
