-- Crear tabla de colegios
CREATE TABLE IF NOT EXISTS schools (
    name VARCHAR(255) PRIMARY KEY,
    has_been_selected BOOLEAN DEFAULT FALSE
);

-- Crear tabla de estudiantes
CREATE TABLE IF NOT EXISTS students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    school VARCHAR(255) NOT NULL,
    FOREIGN KEY (school) REFERENCES schools(name)
);

-- Insertar datos de ejemplo
INSERT INTO schools (name, has_been_selected) VALUES 
('Colegio San José', FALSE),
('Instituto Nacional', FALSE),
('Colegio Santa María', FALSE),
('Liceo Técnico', FALSE),
('Colegio Los Andes', FALSE)
ON CONFLICT (name) DO NOTHING;

INSERT INTO students (name, school) VALUES 
('Juan Pérez', 'Colegio San José'),
('María González', 'Colegio San José'),
('Carlos Rodríguez', 'Instituto Nacional'),
('Ana López', 'Instituto Nacional'),
('Pedro Martínez', 'Colegio Santa María'),
('Sofía Hernández', 'Colegio Santa María'),
('Diego Torres', 'Liceo Técnico'),
('Valentina Silva', 'Liceo Técnico'),
('Mateo Vargas', 'Colegio Los Andes'),
('Isabella Castro', 'Colegio Los Andes');
