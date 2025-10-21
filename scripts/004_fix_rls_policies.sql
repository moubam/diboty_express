-- Fix infinite recursion in profiles RLS policies
-- Drop the problematic policy
DROP POLICY IF EXISTS "Super admins can view all profiles" ON profiles;

-- Recreate without recursion by using a simpler check
-- Super admins can view all profiles (using auth.jwt() to avoid recursion)
CREATE POLICY "Super admins can view all profiles" ON profiles
  FOR SELECT USING (
    (auth.jwt() -> 'user_metadata' ->> 'role')::text = 'super_admin'
    OR auth.uid() = id
  );

-- Also update other super admin policies to avoid potential recursion issues
DROP POLICY IF EXISTS "Super admins can view all restaurants" ON restaurants;
DROP POLICY IF EXISTS "Super admins can update all restaurants" ON restaurants;
DROP POLICY IF EXISTS "Super admins can delete restaurants" ON restaurants;
DROP POLICY IF EXISTS "Super admins can manage all dishes" ON dishes;
DROP POLICY IF EXISTS "Super admins can manage all orders" ON orders;
DROP POLICY IF EXISTS "Super admins can manage all order items" ON order_items;

-- Recreate super admin policies with better approach
CREATE POLICY "Super admins can view all restaurants" ON restaurants
  FOR SELECT USING (
    (auth.jwt() -> 'user_metadata' ->> 'role')::text = 'super_admin'
    OR owner_id = auth.uid()
    OR is_active = true
  );

CREATE POLICY "Super admins can update all restaurants" ON restaurants
  FOR UPDATE USING (
    (auth.jwt() -> 'user_metadata' ->> 'role')::text = 'super_admin'
    OR owner_id = auth.uid()
  );

CREATE POLICY "Super admins can delete restaurants" ON restaurants
  FOR DELETE USING (
    (auth.jwt() -> 'user_metadata' ->> 'role')::text = 'super_admin'
  );

CREATE POLICY "Super admins can manage all dishes" ON dishes
  FOR ALL USING (
    (auth.jwt() -> 'user_metadata' ->> 'role')::text = 'super_admin'
    OR EXISTS (
      SELECT 1 FROM restaurants 
      WHERE restaurants.id = dishes.restaurant_id 
      AND restaurants.owner_id = auth.uid()
    )
  );

CREATE POLICY "Super admins can manage all orders" ON orders
  FOR ALL USING (
    (auth.jwt() -> 'user_metadata' ->> 'role')::text = 'super_admin'
    OR EXISTS (
      SELECT 1 FROM order_items oi
      JOIN restaurants r ON r.id = oi.restaurant_id
      WHERE oi.order_id = orders.id AND r.owner_id = auth.uid()
    )
    OR true  -- Anyone can view orders
  );

CREATE POLICY "Super admins can manage all order items" ON order_items
  FOR ALL USING (
    (auth.jwt() -> 'user_metadata' ->> 'role')::text = 'super_admin'
    OR true  -- Anyone can view order items
  );
