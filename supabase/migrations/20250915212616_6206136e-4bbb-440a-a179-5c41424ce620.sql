-- Create admin role system
CREATE TYPE public.user_role AS ENUM ('admin', 'user');

-- Add role column to profiles table
ALTER TABLE public.profiles ADD COLUMN role public.user_role DEFAULT 'user'::public.user_role;

-- Create policy to allow users to view their own role
CREATE POLICY "Users can view their own role" ON public.profiles
FOR SELECT USING (auth.uid() = user_id);

-- Update existing users to have 'user' role (first user will be admin)
UPDATE public.profiles SET role = 'admin' WHERE id = (SELECT id FROM public.profiles ORDER BY created_at ASC LIMIT 1);