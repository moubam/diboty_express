-- Seed data for DIBOTY EXPRESS (Fixed version)
-- This creates sample profiles, restaurants and dishes for demonstration

-- First, insert sample restaurant owner profiles
-- These are placeholder profiles that will own the demo restaurants
INSERT INTO profiles (id, email, role, created_at, updated_at) VALUES
  ('00000000-0000-0000-0000-000000000001', 'owner1@legourmet.fr', 'restaurant', NOW(), NOW()),
  ('00000000-0000-0000-0000-000000000002', 'owner2@bellaitalia.it', 'restaurant', NOW(), NOW()),
  ('00000000-0000-0000-0000-000000000003', 'owner3@sushimaster.jp', 'restaurant', NOW(), NOW()),
  ('00000000-0000-0000-0000-000000000004', 'owner4@spicegarden.in', 'restaurant', NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

-- Insert sample restaurants
INSERT INTO restaurants (id, owner_id, name, description, address, phone, image_url, is_active) VALUES
  ('11111111-1111-1111-1111-111111111111', '00000000-0000-0000-0000-000000000001', 'Le Gourmet Français', 'Restaurant français authentique avec une cuisine raffinée et des plats traditionnels préparés avec passion.', '123 Rue de la Paix, Paris', '+33 1 23 45 67 89', '/french-restaurant.jpg', true),
  ('22222222-2222-2222-2222-222222222222', '00000000-0000-0000-0000-000000000002', 'Bella Italia', 'Cuisine italienne traditionnelle avec des pâtes fraîches et des pizzas cuites au feu de bois.', '456 Via Roma, Milan', '+39 02 1234 5678', '/italian-restaurant.jpg', true),
  ('33333333-3333-3333-3333-333333333333', '00000000-0000-0000-0000-000000000003', 'Sushi Master', 'Restaurant japonais spécialisé dans les sushis frais et la cuisine japonaise authentique.', '789 Tokyo Street, Tokyo', '+81 3 1234 5678', '/japanese-restaurant.jpg', true),
  ('44444444-4444-4444-4444-444444444444', '00000000-0000-0000-0000-000000000004', 'Spice Garden', 'Restaurant indien avec des currys épicés et des plats tandoori traditionnels.', '321 Mumbai Road, Mumbai', '+91 22 1234 5678', '/indian-restaurant.jpg', true)
ON CONFLICT (id) DO NOTHING;

-- Insert sample dishes
INSERT INTO dishes (restaurant_id, name, description, price, image_url, category, is_available) VALUES
  -- Le Gourmet Français
  ('11111111-1111-1111-1111-111111111111', 'Coq au Vin', 'Poulet mijoté dans du vin rouge avec des champignons et des oignons perlés', 24.99, '/coq-au-vin.jpg', 'Plats Principaux', true),
  ('11111111-1111-1111-1111-111111111111', 'Bouillabaisse', 'Soupe de poisson provençale avec des fruits de mer frais', 28.99, '/bouillabaisse.jpg', 'Plats Principaux', true),
  ('11111111-1111-1111-1111-111111111111', 'Crème Brûlée', 'Dessert crémeux avec une croûte de sucre caramélisé', 8.99, '/creme-brulee.jpg', 'Desserts', true),
  ('11111111-1111-1111-1111-111111111111', 'Escargots de Bourgogne', 'Escargots au beurre persillé', 14.99, '/escargots.jpg', 'Entrées', true),
  ('11111111-1111-1111-1111-111111111111', 'Tarte Tatin', 'Tarte aux pommes caramélisées renversée', 9.99, '/tarte-tatin.jpg', 'Desserts', true),
  
  -- Bella Italia
  ('22222222-2222-2222-2222-222222222222', 'Pizza Margherita', 'Pizza classique avec tomates, mozzarella et basilic frais', 16.99, '/pizza-margherita.jpg', 'Pizzas', true),
  ('22222222-2222-2222-2222-222222222222', 'Spaghetti Carbonara', 'Pâtes avec sauce crémeuse aux œufs, pancetta et parmesan', 18.99, '/carbonara.jpg', 'Pâtes', true),
  ('22222222-2222-2222-2222-222222222222', 'Tiramisu', 'Dessert italien classique au café et mascarpone', 7.99, '/tiramisu.jpg', 'Desserts', true),
  ('22222222-2222-2222-2222-222222222222', 'Risotto aux Champignons', 'Riz crémeux avec champignons porcini et parmesan', 19.99, '/risotto.jpg', 'Plats Principaux', true),
  ('22222222-2222-2222-2222-222222222222', 'Bruschetta', 'Pain grillé avec tomates fraîches, basilic et huile d''olive', 8.99, '/bruschetta.jpg', 'Entrées', true),
  
  -- Sushi Master
  ('33333333-3333-3333-3333-333333333333', 'Plateau Sushi Mixte', 'Assortiment de 12 pièces de sushi et sashimi', 32.99, '/sushi-platter.jpg', 'Sushi', true),
  ('33333333-3333-3333-3333-333333333333', 'Ramen Tonkotsu', 'Nouilles dans un bouillon de porc riche avec œuf mariné', 15.99, '/ramen.jpg', 'Plats Principaux', true),
  ('33333333-3333-3333-3333-333333333333', 'Tempura Mixte', 'Crevettes et légumes frits dans une pâte légère', 18.99, '/tempura.jpg', 'Entrées', true),
  ('33333333-3333-3333-3333-333333333333', 'Mochi Glacé', 'Glace enrobée de pâte de riz mochi (3 pièces)', 6.99, '/mochi.jpg', 'Desserts', true),
  ('33333333-3333-3333-3333-333333333333', 'Gyoza', 'Raviolis japonais frits avec sauce soja', 9.99, '/gyoza.jpg', 'Entrées', true),
  
  -- Spice Garden
  ('44444444-4444-4444-4444-444444444444', 'Poulet Tikka Masala', 'Poulet mariné dans une sauce tomate crémeuse épicée', 17.99, '/tikka-masala.jpg', 'Plats Principaux', true),
  ('44444444-4444-4444-4444-444444444444', 'Biryani d''Agneau', 'Riz basmati parfumé avec agneau tendre et épices', 21.99, '/biryani.jpg', 'Plats Principaux', true),
  ('44444444-4444-4444-4444-444444444444', 'Naan au Fromage', 'Pain indien moelleux garni de fromage fondu', 4.99, '/naan.jpg', 'Accompagnements', true),
  ('44444444-4444-4444-4444-444444444444', 'Samosas', 'Beignets triangulaires farcis aux légumes épicés (4 pièces)', 7.99, '/samosas.jpg', 'Entrées', true),
  ('44444444-4444-4444-4444-444444444444', 'Gulab Jamun', 'Boulettes de lait frites dans un sirop de rose (3 pièces)', 5.99, '/gulab-jamun.jpg', 'Desserts', true)
ON CONFLICT (id) DO NOTHING;

-- Success message
SELECT 'Seed data inserted successfully! 4 restaurants and 20 dishes created.' AS message;
