import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

//устанавливаем связь между вашим проектом на ПК и БД
export const supabase = createClient(supabaseUrl, supabaseKey);
