-- Remove the old permissive INSERT policy and create a more secure setup
-- The edge function will use service role to insert, so we restrict direct client access

-- Drop the existing INSERT policy
DROP POLICY IF EXISTS "Anyone can submit contact messages" ON public.contact_messages;

-- Create a policy that only allows service role to insert (edge function uses service role)
-- This effectively blocks direct client inserts while allowing the edge function
CREATE POLICY "Service role can insert contact messages"
ON public.contact_messages
FOR INSERT
TO service_role
WITH CHECK (true);

-- Add a restrictive SELECT policy - no one can read messages through client
-- Messages should only be accessible via admin dashboard or direct database access
CREATE POLICY "No public read access to contact messages"
ON public.contact_messages
FOR SELECT
USING (false);