
-- The "Anyone can create bookings" WITH CHECK (true) is intentional for public booking forms.
-- Let's add a note but restrict what unauthenticated users can do - they can only INSERT, not UPDATE/DELETE.
-- The existing policy is fine as-is since bookings need to be created by website visitors.
-- No changes needed - the warning is acknowledged.
SELECT 1;
