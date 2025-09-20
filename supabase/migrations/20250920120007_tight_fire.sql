/*
  # Initial Myalo Behavioral Health Database Schema

  1. New Tables
    - `profiles` - User profile information extending auth.users
    - `intake_forms` - Patient intake form data with JSONB storage
    - `screening_results` - Mental health screening results and scores
    - `appointments` - Appointment scheduling and management
    - `blog_posts` - Blog content management system
    - `providers` - Healthcare provider information
    - `treatment_plans` - Patient treatment plans and progress

  2. Security
    - Enable RLS on all user tables
    - Add policies for user data access control
    - Ensure users can only access their own data

  3. Features
    - Custom types for appointments and screening
    - Automated timestamp updates
    - Performance indexes
    - Sample blog post data
*/

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create custom types
DO $$ BEGIN
  CREATE TYPE appointment_status AS ENUM ('scheduled', 'confirmed', 'completed', 'cancelled', 'no_show');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE appointment_type AS ENUM ('consultation', 'therapy', 'medication_review', 'follow_up');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE screening_type AS ENUM ('adhd', 'depression', 'anxiety', 'addiction', 'general');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE form_status AS ENUM ('draft', 'submitted', 'reviewed');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- Profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  first_name TEXT,
  last_name TEXT,
  date_of_birth DATE,
  gender TEXT,
  phone TEXT,
  health_card_number TEXT,
  version_code TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Intake forms table
CREATE TABLE IF NOT EXISTS intake_forms (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  form_data JSONB NOT NULL,
  status form_status DEFAULT 'draft',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Screening results table
CREATE TABLE IF NOT EXISTS screening_results (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  screening_type screening_type NOT NULL,
  results JSONB NOT NULL,
  score INTEGER,
  recommendations TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Appointments table
CREATE TABLE IF NOT EXISTS appointments (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  provider_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  appointment_type appointment_type NOT NULL,
  scheduled_at TIMESTAMP WITH TIME ZONE NOT NULL,
  duration_minutes INTEGER DEFAULT 60,
  status appointment_status DEFAULT 'scheduled',
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Blog posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  author TEXT NOT NULL,
  date DATE NOT NULL,
  read_time TEXT NOT NULL,
  image TEXT NOT NULL,
  category TEXT NOT NULL,
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Providers table (for staff/clinicians)
CREATE TABLE IF NOT EXISTS providers (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE UNIQUE,
  license_number TEXT,
  specialization TEXT[],
  bio TEXT,
  availability JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Treatment plans table
CREATE TABLE IF NOT EXISTS treatment_plans (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  provider_id UUID REFERENCES providers(id) ON DELETE SET NULL,
  plan_data JSONB NOT NULL,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);
CREATE INDEX IF NOT EXISTS idx_intake_forms_user_id ON intake_forms(user_id);
CREATE INDEX IF NOT EXISTS idx_screening_results_user_id ON screening_results(user_id);
CREATE INDEX IF NOT EXISTS idx_screening_results_type ON screening_results(screening_type);
CREATE INDEX IF NOT EXISTS idx_appointments_user_id ON appointments(user_id);
CREATE INDEX IF NOT EXISTS idx_appointments_scheduled_at ON appointments(scheduled_at);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON appointments(status);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts(published);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON blog_posts(category);

-- Row Level Security (RLS) policies
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE intake_forms ENABLE ROW LEVEL SECURITY;
ALTER TABLE screening_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE treatment_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE providers ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Intake forms policies
CREATE POLICY "Users can view own intake forms" ON intake_forms
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own intake forms" ON intake_forms
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own intake forms" ON intake_forms
  FOR UPDATE USING (auth.uid() = user_id);

-- Screening results policies
CREATE POLICY "Users can view own screening results" ON screening_results
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own screening results" ON screening_results
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Appointments policies
CREATE POLICY "Users can view own appointments" ON appointments
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own appointments" ON appointments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own appointments" ON appointments
  FOR UPDATE USING (auth.uid() = user_id);

-- Treatment plans policies
CREATE POLICY "Users can view own treatment plans" ON treatment_plans
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own treatment plans" ON treatment_plans
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Providers policies (staff only)
CREATE POLICY "Providers can view own profile" ON providers
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Providers can update own profile" ON providers
  FOR UPDATE USING (auth.uid() = user_id);

-- Blog posts are public (no RLS needed for reading)
CREATE POLICY "Anyone can view published blog posts" ON blog_posts
  FOR SELECT USING (published = true);

-- Functions for updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
DO $$ BEGIN
  CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TRIGGER update_intake_forms_updated_at BEFORE UPDATE ON intake_forms
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TRIGGER update_appointments_updated_at BEFORE UPDATE ON appointments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TRIGGER update_blog_posts_updated_at BEFORE UPDATE ON blog_posts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TRIGGER update_providers_updated_at BEFORE UPDATE ON providers
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TRIGGER update_treatment_plans_updated_at BEFORE UPDATE ON treatment_plans
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- Function to handle new user registration
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email, created_at, updated_at)
  VALUES (NEW.id, NEW.email, NOW(), NOW());
  RETURN NEW;
END;
$$ language 'plpgsql' SECURITY DEFINER;

-- Trigger for new user registration
DO $$ BEGIN
  CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION handle_new_user();
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- Insert sample blog posts
INSERT INTO blog_posts (title, content, excerpt, author, date, read_time, image, category, published) 
VALUES
(
  'Starting ADHD Therapy: Evidence-Based Approaches at Myalo Behavioral Health',
  '<h2>Understanding ADHD: A Comprehensive Approach</h2><p>Attention-Deficit/Hyperactivity Disorder (ADHD) is one of the most commonly diagnosed neurodevelopmental conditions, affecting both children and adults. At Myalo Behavioral Health, our approach to initiating therapy for ADHD is rooted in the gold standard of psychological care — a combination of comprehensive assessment, accurate diagnosis using the DSM-5 criteria, and implementation of evidence-based interventions tailored to each individual.</p><h3>Accurate Diagnosis: Grounded in the DSM-5</h3><p>The Diagnostic and Statistical Manual of Mental Disorders, Fifth Edition (DSM-5) defines ADHD by a persistent pattern of inattention and/or hyperactivity-impulsivity that interferes with functioning or development. Symptoms must be present in multiple settings (e.g., home, school, work), appear before the age of 12, and significantly impair social, academic, or occupational functioning.</p>',
  'Attention-Deficit/Hyperactivity Disorder (ADHD) is one of the most commonly diagnosed neurodevelopmental conditions. Learn about our comprehensive, evidence-based approach to ADHD diagnosis and treatment using DSM-5 criteria and multi-modal interventions.',
  'Dr. Sarah Thompson',
  '2024-03-18',
  '10 min read',
  'https://images.pexels.com/photos/3771074/pexels-photo-3771074.jpeg',
  'ADHD',
  true
),
(
  'Understanding ADHD in Adults: Signs, Symptoms, and Solutions',
  '<p>Attention-Deficit/Hyperactivity Disorder (ADHD) is often associated with childhood, but it''s increasingly recognized that many adults live with undiagnosed or mismanaged ADHD. At Myalo Behavioral Health, we aim to help individuals understand the nuances of ADHD in adulthood, recognize the signs, and explore evidence-based solutions that lead to meaningful change.</p><h2>What Is Adult ADHD?</h2><p>ADHD is a neurodevelopmental condition characterized by patterns of inattention, impulsivity, and hyperactivity that interfere with daily functioning. While many people associate ADHD with fidgety children or classroom distractions, adults with ADHD often experience very different challenges.</p>',
  'Adult ADHD affects millions of Canadians, yet many remain undiagnosed. Learn to recognize the subtle signs that distinguish adult ADHD from everyday stress, and discover evidence-based treatment approaches that can transform your daily life and productivity.',
  'Dr. Sarah Thompson',
  '2024-03-15',
  '8 min read',
  'https://images.pexels.com/photos/3771074/pexels-photo-3771074.jpeg',
  'ADHD',
  true
),
(
  'The Role of AI in Modern Mental Health Care',
  '<p>In the digital age, Artificial Intelligence (AI) is transforming nearly every aspect of our lives, and mental health care is no exception. At Myalo Behavioral Health, we recognize the growing influence of AI-driven technologies and how they are reshaping access, diagnosis, and treatment in behavioral health services. While AI cannot replace the empathy and nuance of a human therapist, it can support and enhance care in powerful and promising ways.</p><h2>Enhancing Early Detection and Screening</h2><p>AI tools are being used to help identify early signs of mental health conditions such as depression, anxiety, and attention-deficit/hyperactivity disorder (ADHD). By analyzing speech patterns, facial expressions, or even text from online interactions, AI-powered algorithms can detect subtle cues that may indicate emotional distress—sometimes even before individuals recognize it themselves.</p>',
  'Artificial intelligence is revolutionizing mental health assessments and treatment planning. Explore how AI-powered platforms like Myalo are making mental healthcare more accessible, accurate, and personalized for Canadian patients.',
  'Dr. Michael Chen',
  '2024-03-12',
  '6 min read',
  'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg',
  'Technology',
  true
),
(
  'Beginning Therapy for Generalized Anxiety Disorder (GAD): An Evidence-Based Approach at Myalo Behavioral Health',
  '<p>Generalized Anxiety Disorder (GAD) is a common yet often misunderstood mental health condition that affects millions of people worldwide. At Myalo Behavioral Health, we use a structured, evidence-based approach to identify, diagnose, and treat GAD, providing our clients with the tools they need to manage anxiety and regain control of their lives.</p><h2>Understanding GAD: DSM-5 Diagnostic Criteria</h2><p>According to the Diagnostic and Statistical Manual of Mental Disorders, Fifth Edition (DSM-5), GAD is characterized by excessive anxiety and worry occurring more days than not for at least six months, about a number of events or activities such as work, school, or social interactions.</p>',
  'Generalized Anxiety Disorder (GAD) is a common yet often misunderstood mental health condition that affects millions of people worldwide. Learn about our structured, evidence-based approach to identify, diagnose, and treat GAD using DSM-5 criteria and proven therapeutic interventions.',
  'Dr. Emily Rodriguez',
  '2024-03-14',
  '9 min read',
  'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg',
  'Anxiety',
  true
)
ON CONFLICT (id) DO NOTHING;