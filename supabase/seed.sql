-- ============================================================
-- BEST DEAL — DEMO DATA
-- Run this in: Supabase Dashboard -> SQL Editor -> New query -> Run
-- Run it AFTER schema.sql. It is safe to re-run (idempotent):
--   - products skip on duplicate slug
--   - orders skip on duplicate order_number
-- ============================================================

-- ------------------------------------------------------------
-- PRODUCTS  (12 items: a mix of featured + non-featured,
--            varying stock, ratings, and multi-image galleries)
-- ------------------------------------------------------------
insert into public.products
  (title, slug, description, features, price, compare_at_price, images, stock, featured, active, rating, reviews_count)
values
(
  'RC Plane 2.4 GHz Remote Controlled Jet Fighter Aircraft',
  'rc-plane-2-4-ghz-remote-controlled-aeroplane-jet-fighter-quadcopter-aircraft',
  'A beginner-friendly remote control jet that flies smooth and fast. Stable in the air, quick to charge, and built to survive a few crash landings.',
  array['Smooth high-speed flying fun','Easy remote control action','Realistic fighter jet design','Stable flight for beginners','Fast charging, longer playtime'],
  1499, 2499,
  array[
    'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80',
    'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800&q=80'
  ],
  120, true, true, 4.8, 10342
),
(
  'AK47 Toy with RGB Suppressor and Smoke Effect',
  'ak47-with-rgb-suppressor-and-smoke',
  'Gel-blaster style toy with RGB lighting and a smoke-effect suppressor. Great for outdoor play with friends.',
  array['RGB light suppressor','Smoke effect barrel','Auto + semi fire modes','Rechargeable battery','Comes with gel beads'],
  1499, 2499,
  array['https://images.unsplash.com/photo-1595590424283-b8f17842773f?w=800&q=80'],
  85, true, true, 4.7, 8120
),
(
  'E88 Pro Foldable 4K Camera Drone',
  'e88-pro-foldable-4k-camera-drone',
  'Foldable drone with dual camera, optical-flow hovering and trajectory flight. Folds down to pocket size.',
  array['Dual 4K camera','Optical flow hovering','One-key takeoff & landing','Foldable, pocket-sized','App controlled'],
  1799, 2399,
  array[
    'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80',
    'https://images.unsplash.com/photo-1521405924368-64c5b84bec60?w=800&q=80'
  ],
  60, true, true, 4.6, 5310
),
(
  'Y-Series RC Stunt Drone with 360 Flip & LED Lights',
  'y-series-rc-drone-with-360-flip-and-led-lights',
  'Triangle-frame stunt drone with 360-degree flips and bright LED night lighting. Headless mode makes it easy to fly.',
  array['360-degree flips','RGB LED night lights','Headless mode','Altitude hold','One-key return'],
  1699, 2299,
  array['https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800&q=80'],
  72, true, true, 4.5, 4012
),
(
  'Mini Pocket Drone for Kids with Auto-Hover',
  'mini-pocket-drone-kids-auto-hover',
  'Tiny, durable drone sized for small hands. Auto-hover keeps it steady so first-time pilots stay in control.',
  array['Palm-sized & lightweight','Auto-hover stability','Propeller guards included','3 speed modes','USB rechargeable'],
  999, 1599,
  array['https://images.unsplash.com/photo-1521405924368-64c5b84bec60?w=800&q=80'],
  150, true, true, 4.4, 2890
),
(
  'High-Speed RC Off-Road Monster Truck 1:16',
  'rc-off-road-monster-truck-1-16',
  '4WD off-road RC truck that climbs gravel, grass and sand. Big grippy tyres and a shock-absorbing suspension soak up the bumps.',
  array['4WD all-terrain grip','Up to 20 km/h top speed','Shockproof suspension','2.4 GHz anti-interference remote','Rechargeable battery pack'],
  1899, 2999,
  array['https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&q=80'],
  48, true, true, 4.6, 3375
),
(
  'RC Drift Sports Car with LED Headlights 1:18',
  'rc-drift-sports-car-led-1-18',
  'A sleek RC sports car built for drifting on smooth floors. Working LED headlights and a responsive 2.4 GHz remote.',
  array['Drift-tuned rear tyres','Working LED headlights','Full-function 2.4 GHz control','Rechargeable battery','Detailed sports-car body'],
  1299, 1999,
  array['https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80'],
  90, false, true, 4.3, 1980
),
(
  'Educational STEM Building Blocks Robot Kit',
  'stem-building-blocks-robot-kit',
  'Snap-together robotics kit that teaches kids the basics of building and motors. Hundreds of pieces, one buildable motorised robot.',
  array['STEM learning toy','Motorised moving parts','300+ building pieces','Step-by-step manual','Ages 6+'],
  1199, 1799,
  array['https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80'],
  130, false, true, 4.7, 2540
),
(
  'Remote Control Robot Dog with Voice Commands',
  'rc-robot-dog-voice-commands',
  'Interactive robot dog that walks, dances, barks and responds to voice and remote commands. A playful companion that recharges by USB.',
  array['Voice & remote control','Walks, dances & barks','Touch-sensitive head','Programmable actions','USB rechargeable'],
  2199, 3299,
  array['https://images.unsplash.com/photo-1546776230-bb86256870ce?w=800&q=80'],
  40, true, true, 4.5, 1620
),
(
  'Classic Wooden Train Set 50-Piece Track',
  'wooden-train-set-50-piece-track',
  'A timeless 50-piece wooden train set with connecting tracks, bridges and carriages. Smooth-sanded, non-toxic paint, endless layouts.',
  array['50 connecting pieces','Non-toxic painted wood','Magnetic carriages','Bridges & junctions','Ages 3+'],
  899, 1399,
  array['https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&q=80'],
  200, false, true, 4.8, 4310
),
(
  'Pro FPV Racing Drone with Goggles Bundle',
  'pro-fpv-racing-drone-goggles-bundle',
  'First-person-view racing drone bundled with FPV goggles for an immersive cockpit feel. Built for speed and tight, twitchy turns.',
  array['Immersive FPV goggles','Live HD video feed','High-speed racing motors','Carbon-fibre frame','Spare propellers included'],
  4999, 6999,
  array['https://images.unsplash.com/photo-1579829366248-204fe8413f31?w=800&q=80'],
  25, true, true, 4.6, 980
),
(
  'Glow-in-the-Dark Bouncing Stunt Buggy',
  'glow-bouncing-stunt-buggy',
  'Double-sided stunt buggy that keeps driving even when flipped. Glow accents and LED wheels light up night-time play.',
  array['Drives on both sides','360-degree spins & flips','Glowing LED wheels','Rugged crash-proof shell','Rechargeable battery'],
  1099, 1699,
  array['https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&q=80'],
  110, false, true, 4.2, 1450
)
on conflict (slug) do nothing;


-- ------------------------------------------------------------
-- ORDERS  (8 demo orders across the status pipeline so the
--          admin dashboard shows revenue, pending count, etc.)
--   items is jsonb: [{id,title,price,qty,image}]
--   order_number is set explicitly so they are trackable at /track
-- ------------------------------------------------------------
insert into public.orders
  (order_number, customer_name, email, phone, address, city, pincode, items, subtotal, shipping, total, payment_method, status)
values
(
  'DS-DEMO001', 'Aarav Sharma', 'aarav@example.com', '9876543210',
  '14 MG Road, Near City Mall', 'Bengaluru', '560001',
  '[{"id":"demo","title":"RC Plane 2.4 GHz Remote Controlled Jet Fighter Aircraft","price":1499,"qty":1,"image":"https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&q=80"}]'::jsonb,
  1499, 0, 1499, 'COD', 'delivered'
),
(
  'DS-DEMO002', 'Priya Menon', 'priya@example.com', '9123456780',
  '88 Anna Salai', 'Chennai', '600002',
  '[{"id":"demo","title":"E88 Pro Foldable 4K Camera Drone","price":1799,"qty":1,"image":"https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&q=80"},{"id":"demo","title":"Mini Pocket Drone for Kids with Auto-Hover","price":999,"qty":1,"image":"https://images.unsplash.com/photo-1521405924368-64c5b84bec60?w=400&q=80"}]'::jsonb,
  2798, 0, 2798, 'COD', 'shipped'
),
(
  'DS-DEMO003', 'Rohan Gupta', 'rohan@example.com', '9988776655',
  '5 Park Street', 'Kolkata', '700016',
  '[{"id":"demo","title":"Pro FPV Racing Drone with Goggles Bundle","price":4999,"qty":1,"image":"https://images.unsplash.com/photo-1579829366248-204fe8413f31?w=400&q=80"}]'::jsonb,
  4999, 0, 4999, 'COD', 'confirmed'
),
(
  'DS-DEMO004', 'Sneha Reddy', 'sneha@example.com', '9001122334',
  '23 Banjara Hills', 'Hyderabad', '500034',
  '[{"id":"demo","title":"Remote Control Robot Dog with Voice Commands","price":2199,"qty":1,"image":"https://images.unsplash.com/photo-1546776230-bb86256870ce?w=400&q=80"}]'::jsonb,
  2199, 0, 2199, 'COD', 'pending'
),
(
  'DS-DEMO005', 'Vikram Singh', 'vikram@example.com', '9870011223',
  '67 Sector 17', 'Chandigarh', '160017',
  '[{"id":"demo","title":"High-Speed RC Off-Road Monster Truck 1:16","price":1899,"qty":2,"image":"https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&q=80"}]'::jsonb,
  3798, 0, 3798, 'COD', 'pending'
),
(
  'DS-DEMO006', 'Ananya Iyer', 'ananya@example.com', '9234567811',
  '12 FC Road', 'Pune', '411004',
  '[{"id":"demo","title":"Educational STEM Building Blocks Robot Kit","price":1199,"qty":1,"image":"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=80"},{"id":"demo","title":"Classic Wooden Train Set 50-Piece Track","price":899,"qty":1,"image":"https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=400&q=80"}]'::jsonb,
  2098, 0, 2098, 'COD', 'delivered'
),
(
  'DS-DEMO007', 'Karthik Nair', 'karthik@example.com', '9456781230',
  '9 Marine Drive', 'Mumbai', '400020',
  '[{"id":"demo","title":"RC Drift Sports Car with LED Headlights 1:18","price":1299,"qty":1,"image":"https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&q=80"}]'::jsonb,
  1299, 0, 1299, 'COD', 'cancelled'
),
(
  'DS-DEMO008', 'Meera Joshi', 'meera@example.com', '9678123450',
  '31 Civil Lines', 'Jaipur', '302006',
  '[{"id":"demo","title":"Y-Series RC Stunt Drone with 360 Flip & LED Lights","price":1699,"qty":1,"image":"https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=400&q=80"},{"id":"demo","title":"Glow-in-the-Dark Bouncing Stunt Buggy","price":1099,"qty":1,"image":"https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&q=80"}]'::jsonb,
  2798, 0, 2798, 'COD', 'shipped'
)
on conflict (order_number) do nothing;
