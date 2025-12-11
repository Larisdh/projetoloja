
import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

// Substitua pelas credenciais do seu projeto Supabase (encontradas nas Configurações -> API).
const supabaseUrl = 'https://qyvhpyuemukqwabhrvtj.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF5dmhweXVlbXVrcXdhYmhydnRqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQyMTk2MDAsImV4cCI6MjA3OTc5NTYwMH0.bel_a9-f1it1TNwM3jp73mGnBsAeHx5_yLTITJDQpiQ';

// Aqui criamos e exportamos uma instância única (singleton) do cliente Supabase.
// Isso permite que importemos 'supabase' em qualquer parte do nosso app para interagir com o banco.
export const supabase = createClient(supabaseUrl, supabaseAnonKey);