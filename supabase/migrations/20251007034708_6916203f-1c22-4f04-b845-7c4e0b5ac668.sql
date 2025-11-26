-- Create externs table
CREATE TABLE public.externs (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  photo TEXT,
  school TEXT NOT NULL,
  program TEXT NOT NULL,
  expected_graduation TEXT NOT NULL,
  status TEXT NOT NULL,
  current_unit TEXT NOT NULL,
  facility TEXT NOT NULL,
  hours_completed INTEGER NOT NULL DEFAULT 0,
  hours_required INTEGER NOT NULL,
  readiness_score NUMERIC NOT NULL,
  readiness_level TEXT NOT NULL,
  start_date TEXT NOT NULL,
  last_check_in TEXT,
  preceptor TEXT,
  manager TEXT NOT NULL,
  performance_rating NUMERIC NOT NULL,
  skills_completed INTEGER NOT NULL DEFAULT 0,
  skills_required INTEGER NOT NULL,
  is_conversion_eligible BOOLEAN NOT NULL DEFAULT false,
  interview_date TEXT,
  offer_date TEXT,
  hire_date TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.externs ENABLE ROW LEVEL SECURITY;

-- Create policies for externs
CREATE POLICY "Users can view all externs"
ON public.externs
FOR SELECT
USING (true);

CREATE POLICY "Authenticated users can insert externs"
ON public.externs
FOR INSERT
TO authenticated
WITH CHECK (true);

CREATE POLICY "Authenticated users can update externs"
ON public.externs
FOR UPDATE
TO authenticated
USING (true);

CREATE POLICY "Authenticated users can delete externs"
ON public.externs
FOR DELETE
TO authenticated
USING (true);