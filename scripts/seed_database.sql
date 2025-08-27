-- Crear las tablas si no existen
CREATE TABLE IF NOT EXISTS students (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    school TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS schools (
    name TEXT PRIMARY KEY,
    has_been_selected BOOLEAN DEFAULT FALSE
);

-- Limpiar datos existentes
DELETE FROM students;
DELETE FROM schools;

-- Insertar colegios
INSERT INTO schools (name, has_been_selected) VALUES
('Colegio San José', FALSE),
('Instituto Nacional', FALSE),
('Colegio Santa María', FALSE),
('Liceo Técnico', FALSE),
('Colegio Los Andes', FALSE),
('Instituto Comercial', FALSE),
('Colegio La Salle', FALSE),
('Liceo Científico', FALSE);

-- Insertar estudiantes
INSERT INTO students (id, name, school) VALUES
('1', 'Ana García', 'Colegio San José'),
('2', 'Carlos Rodríguez', 'Colegio San José'),
('3', 'María López', 'Instituto Nacional'),
('4', 'Pedro Martínez', 'Instituto Nacional'),
('5', 'Laura Fernández', 'Colegio Santa María'),
('6', 'Diego Silva', 'Colegio Santa María'),
('7', 'Carmen Torres', 'Liceo Técnico'),
('8', 'Roberto Díaz', 'Liceo Técnico'),
('9', 'Patricia Morales', 'Colegio Los Andes'),
('10', 'Andrés Vargas', 'Colegio Los Andes'),
('11', 'Sofía Herrera', 'Instituto Comercial'),
('12', 'Miguel Castillo', 'Instituto Comercial'),
('13', 'Valentina Ruiz', 'Colegio La Salle'),
('14', 'Sebastián Jiménez', 'Colegio La Salle'),
('15', 'Isabella Cruz', 'Liceo Científico'),
('16', 'Mateo Ramírez', 'Liceo Científico');
