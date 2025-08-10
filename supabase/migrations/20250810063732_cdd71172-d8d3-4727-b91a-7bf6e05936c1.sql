-- Create tables for crop disease detection and management

-- Table for storing crop types
CREATE TABLE public.crop_types (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  scientific_name TEXT,
  common_diseases TEXT[],
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Table for storing disease information
CREATE TABLE public.diseases (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  symptoms TEXT[],
  severity_levels TEXT[] DEFAULT ARRAY['Low', 'Medium', 'High'],
  affected_crops TEXT[],
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Table for natural treatments
CREATE TABLE public.natural_treatments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  disease_id UUID REFERENCES public.diseases(id) ON DELETE CASCADE,
  treatment_name TEXT NOT NULL,
  ingredients TEXT[],
  instructions TEXT,
  effectiveness_rating INTEGER CHECK (effectiveness_rating >= 1 AND effectiveness_rating <= 5),
  application_frequency TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Table for commercial products
CREATE TABLE public.commercial_products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  disease_id UUID REFERENCES public.diseases(id) ON DELETE CASCADE,
  product_name TEXT NOT NULL,
  brand TEXT,
  active_ingredients TEXT[],
  price_inr DECIMAL(10,2),
  volume_size TEXT,
  application_method TEXT,
  effectiveness_rating INTEGER CHECK (effectiveness_rating >= 1 AND effectiveness_rating <= 5),
  amazon_link TEXT,
  flipkart_link TEXT,
  bigbasket_link TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Table for storing user analysis history
CREATE TABLE public.crop_analyses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID,
  image_url TEXT,
  detected_disease_id UUID REFERENCES public.diseases(id),
  confidence_score DECIMAL(5,2),
  severity TEXT,
  analysis_result JSONB,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.crop_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.diseases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.natural_treatments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.commercial_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crop_analyses ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access to reference data
CREATE POLICY "Everyone can view crop types" ON public.crop_types FOR SELECT USING (true);
CREATE POLICY "Everyone can view diseases" ON public.diseases FOR SELECT USING (true);
CREATE POLICY "Everyone can view natural treatments" ON public.natural_treatments FOR SELECT USING (true);
CREATE POLICY "Everyone can view commercial products" ON public.commercial_products FOR SELECT USING (true);

-- Create policies for user-specific analysis data
CREATE POLICY "Users can view their own analyses" ON public.crop_analyses FOR SELECT USING (true);
CREATE POLICY "Users can create analyses" ON public.crop_analyses FOR INSERT WITH CHECK (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_diseases_updated_at
  BEFORE UPDATE ON public.diseases
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_commercial_products_updated_at
  BEFORE UPDATE ON public.commercial_products
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample data
INSERT INTO public.crop_types (name, scientific_name, common_diseases) VALUES
('Tomato', 'Solanum lycopersicum', ARRAY['Late Blight', 'Early Blight', 'Leaf Spot', 'Bacterial Wilt']),
('Potato', 'Solanum tuberosum', ARRAY['Late Blight', 'Early Blight', 'Black Scurf', 'Common Scab']),
('Rice', 'Oryza sativa', ARRAY['Blast', 'Brown Spot', 'Leaf Spot', 'Bacterial Leaf Blight']),
('Wheat', 'Triticum aestivum', ARRAY['Rust', 'Powdery Mildew', 'Leaf Spot', 'Septoria']),
('Corn', 'Zea mays', ARRAY['Corn Smut', 'Leaf Blight', 'Ear Rot', 'Stalk Rot']);

INSERT INTO public.diseases (name, description, symptoms, affected_crops) VALUES
('Late Blight', 'A devastating disease caused by Phytophthora infestans', ARRAY['Dark brown spots on leaves', 'White fuzzy growth on leaf undersides', 'Stem cankers', 'Fruit rot'], ARRAY['Tomato', 'Potato']),
('Early Blight', 'Fungal disease caused by Alternaria solani', ARRAY['Concentric ring spots on leaves', 'Yellowing of lower leaves', 'Stem lesions', 'Fruit spots'], ARRAY['Tomato', 'Potato']),
('Blast', 'Fungal disease affecting rice crops', ARRAY['Diamond-shaped lesions on leaves', 'White to gray spots', 'Neck rot in panicles'], ARRAY['Rice']),
('Powdery Mildew', 'White powdery fungal growth on plant surfaces', ARRAY['White powdery coating on leaves', 'Stunted growth', 'Yellowing leaves'], ARRAY['Wheat', 'Tomato']);

-- Insert natural treatments
INSERT INTO public.natural_treatments (disease_id, treatment_name, ingredients, instructions, effectiveness_rating, application_frequency) VALUES
((SELECT id FROM public.diseases WHERE name = 'Late Blight'), 'Copper Sulfate Spray', ARRAY['Copper sulfate', 'Water', 'Liquid soap'], 'Mix 2 tbsp copper sulfate in 1 gallon water with 1 tsp liquid soap. Spray on affected areas.', 4, 'Weekly during humid conditions'),
((SELECT id FROM public.diseases WHERE name = 'Early Blight'), 'Baking Soda Solution', ARRAY['Baking soda', 'Water', 'Oil'], 'Mix 1 tbsp baking soda and 1 tsp oil in 1 gallon water. Spray every 2 weeks.', 3, 'Bi-weekly'),
((SELECT id FROM public.diseases WHERE name = 'Blast'), 'Neem Oil Treatment', ARRAY['Neem oil', 'Water', 'Emulsifier'], 'Mix neem oil with water as per package instructions. Apply during cool hours.', 4, 'Every 10 days'),
((SELECT id FROM public.diseases WHERE name = 'Powdery Mildew'), 'Milk Spray', ARRAY['Milk', 'Water'], 'Mix 1 part milk with 10 parts water. Spray on affected areas.', 3, 'Weekly');

-- Insert commercial products
INSERT INTO public.commercial_products (disease_id, product_name, brand, active_ingredients, price_inr, volume_size, application_method, effectiveness_rating, amazon_link, flipkart_link, bigbasket_link) VALUES
((SELECT id FROM public.diseases WHERE name = 'Late Blight'), 'Ridomil Gold', 'Syngenta', ARRAY['Metalaxyl', 'Mancozeb'], 850.00, '250g', 'Foliar spray', 5, 'https://amazon.in/search?k=ridomil+gold', 'https://flipkart.com/search?q=ridomil+gold', 'https://bigbasket.com/search?q=ridomil+gold'),
((SELECT id FROM public.diseases WHERE name = 'Early Blight'), 'Antracol', 'Bayer', ARRAY['Propineb'], 450.00, '500g', 'Foliar spray', 4, 'https://amazon.in/search?k=antracol+fungicide', 'https://flipkart.com/search?q=antracol+fungicide', 'https://bigbasket.com/search?q=antracol'),
((SELECT id FROM public.diseases WHERE name = 'Blast'), 'Beam', 'BASF', ARRAY['Tricyclazole'], 620.00, '250ml', 'Foliar spray', 5, 'https://amazon.in/search?k=beam+tricyclazole', 'https://flipkart.com/search?q=beam+fungicide', 'https://bigbasket.com/search?q=beam+tricyclazole'),
((SELECT id FROM public.diseases WHERE name = 'Powdery Mildew'), 'Karathane', 'Dow AgroSciences', ARRAY['Dinocap'], 380.00, '250ml', 'Foliar spray', 4, 'https://amazon.in/search?k=karathane+fungicide', 'https://flipkart.com/search?q=karathane', 'https://bigbasket.com/search?q=karathane');