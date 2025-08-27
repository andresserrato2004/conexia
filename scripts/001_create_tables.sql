-- Crear tabla de colegios
CREATE TABLE IF NOT EXISTS public.schools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  has_been_selected BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear tabla de estudiantes
CREATE TABLE IF NOT EXISTS public.students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  school TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  FOREIGN KEY (school) REFERENCES schools(name) ON DELETE CASCADE
);

-- Insertar datos de ejemplo
INSERT INTO public.schools (name, has_been_selected) VALUES
  ('Colegio San José', FALSE),
  ('Instituto Nacional', FALSE),
  ('Colegio Santa María', FALSE),
  ('Liceo Técnico', FALSE),
  ('Colegio Los Andes', FALSE),
  ('Instituto Comercial', FALSE)
ON CONFLICT (name) DO NOTHING;

INSERT INTO public.students (name, school) VALUES
  ('Ana García', 'Colegio San José'),
  ('Carlos Rodríguez', 'Colegio San José'),
  ('María López', 'Instituto Nacional'),
  ('Pedro Martínez', 'Instituto Nacional'),
  ('Sofía González', 'Colegio Santa María'),
  ('Diego Fernández', 'Colegio Santa María'),
  ('Valentina Silva', 'Liceo Técnico'),
  ('Mateo Herrera', 'Liceo Técnico'),
  ('Isabella Torres', 'Colegio Los Andes'),
  ('Sebastián Morales', 'Colegio Los Andes'),
  ('Camila Vargas', 'Instituto Comercial'),
  ('Nicolás Jiménez', 'Instituto Comercial')
ON CONFLICT DO NOTHING;
