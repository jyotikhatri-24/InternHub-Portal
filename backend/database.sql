-- InternHub Database Schema
-- Run this in MySQL/PhpMyAdmin to create the database

CREATE DATABASE IF NOT EXISTS internhub_db;
USE internhub_db;

-- Admins Table
CREATE TABLE admins (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Interns Table
CREATE TABLE interns (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    college VARCHAR(255),
    department VARCHAR(100),
    year INT,
    join_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tasks Table
CREATE TABLE tasks (
    id INT PRIMARY KEY AUTO_INCREMENT,
    intern_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    assigned_date DATE NOT NULL,
    due_date DATE NOT NULL,
    status ENUM('pending', 'submitted', 'approved', 'rejected') DEFAULT 'pending',
    submission_link VARCHAR(500),
    submission_date DATETIME,
    feedback TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (intern_id) REFERENCES interns(id) ON DELETE CASCADE
);

-- Certificates Table
CREATE TABLE certificates (
    id INT PRIMARY KEY AUTO_INCREMENT,
    intern_id INT NOT NULL,
    issue_date DATE NOT NULL,
    certificate_id VARCHAR(50) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (intern_id) REFERENCES interns(id) ON DELETE CASCADE
);

-- Insert demo admin (password: admin123)
INSERT INTO admins (email, password, name) VALUES
('admin@demo.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Admin User');

-- Insert demo intern (password: intern123)
INSERT INTO interns (email, password, first_name, last_name, phone, college, department, year, join_date) VALUES
('intern@demo.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'John', 'Doe', '+1234567890', 'MIT', 'Computer Science', 3, '2024-01-15');

-- Insert demo tasks
INSERT INTO tasks (intern_id, title, description, assigned_date, due_date, status, submission_link, submission_date, feedback) VALUES
(1, 'Complete React Tutorial', 'Build a todo app using React hooks and context API', '2024-01-20', '2024-02-01', 'approved', 'https://github.com/johndoe/react-todo', '2024-01-28 10:30:00', 'Excellent work!'),
(1, 'Database Design Project', 'Design normalized database for e-commerce', '2024-01-22', '2024-02-05', 'submitted', 'https://github.com/johndoe/ecommerce-db', '2024-01-30 14:15:00', NULL),
(1, 'API Integration Task', 'Integrate REST API with frontend', '2024-01-25', '2024-02-08', 'pending', NULL, NULL, NULL);
