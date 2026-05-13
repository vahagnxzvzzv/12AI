import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL  = 'https://tspartjmmjyeaxcwrrkr.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRzcGFydGptbWp5ZWF4Y3dycmtyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg2OTExODgsImV4cCI6MjA5NDI2NzE4OH0.aLjSXIaqXPVLYZirNCP70AZHCKo53Op5bGU7Td_jszc';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);
