-- Add more diverse crop diseases for better variation
INSERT INTO diseases (name, description, symptoms, affected_crops, severity_levels) VALUES
('Bacterial Wilt', 'Bacterial disease affecting many crops', ARRAY['Sudden wilting', 'Vascular browning', 'Plant collapse', 'Yellowing'], ARRAY['Tomato', 'Potato', 'Eggplant'], ARRAY['Low', 'Medium', 'High']),
('Rust', 'Fungal disease causing rust-colored spots', ARRAY['Orange pustules', 'Rust-colored spots', 'Leaf yellowing', 'Premature defoliation'], ARRAY['Wheat', 'Corn', 'Bean'], ARRAY['Low', 'Medium', 'High']),
('Mosaic Virus', 'Viral disease causing mosaic patterns', ARRAY['Mottled leaves', 'Stunted growth', 'Yellowing patches', 'Reduced yield'], ARRAY['Tobacco', 'Cucumber', 'Pepper'], ARRAY['Low', 'Medium', 'High']),
('Black Spot', 'Fungal disease with black spots', ARRAY['Black circular spots', 'Yellowing leaves', 'Defoliation'], ARRAY['Rose', 'Apple', 'Pear'], ARRAY['Low', 'Medium', 'High']),
('Downy Mildew', 'Fungal disease in humid conditions', ARRAY['Yellow patches', 'Fuzzy white growth', 'Leaf drop'], ARRAY['Grape', 'Lettuce', 'Onion'], ARRAY['Low', 'Medium', 'High']),
('Leaf Curl', 'Viral disease causing leaf curling', ARRAY['Leaf curling', 'Yellowing', 'Stunted growth', 'Reduced fruit size'], ARRAY['Tomato', 'Chili', 'Peach'], ARRAY['Low', 'Medium', 'High']),
('Root Rot', 'Fungal disease affecting roots', ARRAY['Root decay', 'Yellowing leaves', 'Wilting', 'Poor growth'], ARRAY['Most crops'], ARRAY['Low', 'Medium', 'High']),
('Anthracnose', 'Fungal disease with dark lesions', ARRAY['Dark sunken spots', 'Premature fruit drop', 'Leaf spots'], ARRAY['Mango', 'Bean', 'Cucumber'], ARRAY['Low', 'Medium', 'High']);

-- Add more natural treatments
INSERT INTO natural_treatments (treatment_name, ingredients, instructions, application_frequency, effectiveness_rating, disease_id)
SELECT 
  'Garlic Spray', 
  ARRAY['Garlic cloves', 'Water', 'Soap'], 
  'Blend 6 garlic cloves with 1 liter water. Add soap. Strain and spray.',
  'Twice weekly',
  4,
  id FROM diseases WHERE name = 'Bacterial Wilt';

INSERT INTO natural_treatments (treatment_name, ingredients, instructions, application_frequency, effectiveness_rating, disease_id)
SELECT 
  'Turmeric Paste', 
  ARRAY['Turmeric powder', 'Water'], 
  'Mix turmeric powder with water to make paste. Apply on affected areas.',
  'Weekly',
  3,
  id FROM diseases WHERE name = 'Rust';

INSERT INTO natural_treatments (treatment_name, ingredients, instructions, application_frequency, effectiveness_rating, disease_id)
SELECT 
  'Banana Peel Extract', 
  ARRAY['Banana peels', 'Water'], 
  'Boil banana peels in water for 10 minutes. Cool and spray.',
  'Weekly',
  3,
  id FROM diseases WHERE name = 'Mosaic Virus';

INSERT INTO natural_treatments (treatment_name, ingredients, instructions, application_frequency, effectiveness_rating, disease_id)
SELECT 
  'Cinnamon Spray', 
  ARRAY['Cinnamon powder', 'Water', 'Dish soap'], 
  'Mix 1 tsp cinnamon powder in 1 liter water with few drops soap.',
  'Bi-weekly',
  4,
  id FROM diseases WHERE name = 'Black Spot';

-- Add more commercial products
INSERT INTO commercial_products (product_name, brand, active_ingredients, price_inr, volume_size, application_method, effectiveness_rating, amazon_link, flipkart_link, disease_id)
SELECT 
  'Streptocyclin',
  'Dhanuka',
  ARRAY['Streptomycin', 'Tetracycline'],
  320.00,
  '100g',
  'Foliar spray',
  5,
  'https://amazon.in/search?k=streptocyclin',
  'https://flipkart.com/search?q=streptocyclin',
  id FROM diseases WHERE name = 'Bacterial Wilt';

INSERT INTO commercial_products (product_name, brand, active_ingredients, price_inr, volume_size, application_method, effectiveness_rating, amazon_link, flipkart_link, disease_id)
SELECT 
  'Tilt',
  'Syngenta',
  ARRAY['Propiconazole'],
  580.00,
  '250ml',
  'Foliar spray',
  5,
  'https://amazon.in/search?k=tilt+fungicide',
  'https://flipkart.com/search?q=tilt+fungicide',
  id FROM diseases WHERE name = 'Rust';

INSERT INTO commercial_products (product_name, brand, active_ingredients, price_inr, volume_size, application_method, effectiveness_rating, amazon_link, flipkart_link, disease_id)
SELECT 
  'Calixin',
  'BASF',
  ARRAY['Tridemorph'],
  450.00,
  '250ml',
  'Foliar spray',
  4,
  'https://amazon.in/search?k=calixin',
  'https://flipkart.com/search?q=calixin',
  id FROM diseases WHERE name = 'Downy Mildew';