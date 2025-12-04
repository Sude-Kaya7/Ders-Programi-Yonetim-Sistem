-- backend/database.sql
-- PostgreSQL Users ve Departments Tablolarının Şeması 

-- 1. Departments Tablosu
CREATE TABLE departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

INSERT INTO departments (name) VALUES ('Yazılım Mühendisliği');

[cite_start]-- 2. User Rollerini Tanımlama (admin, dean, department_rep) [cite: 207, 208, 209]
CREATE TYPE user_role AS ENUM ('admin', 'dean', 'department_rep');

[cite_start]-- 3. Users Tablosu Tanımı [cite: 204]
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,         
    role user_role NOT NULL,             
    department_id INTEGER REFERENCES departments(id) NULL, 
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Örnek Kullanıcılar 
INSERT INTO users (full_name, email, password_hash, role, department_id) VALUES
('Ayşe Yılmaz', 'ayse.yilmaz@fakulte.edu.tr', 'hashed_ayse_password', 'department_rep', 1);

INSERT INTO users (full_name, email, password_hash, role, department_id) VALUES
('Mehmet Demir', 'mehmet.demir@fakulte.edu.tr', 'hashed_mehmet_password', 'dean', NULL);