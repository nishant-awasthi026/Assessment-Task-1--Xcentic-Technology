-- Task Manager DB Schema

CREATE DATABASE IF NOT EXISTS taskmanager;
USE taskmanager;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    email      VARCHAR(255) NOT NULL UNIQUE,
    password   VARCHAR(255) NOT NULL,
    role       ENUM('admin', 'user') NOT NULL DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_email (email)
);

-- Tasks table
CREATE TABLE IF NOT EXISTS tasks (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    title       VARCHAR(255) NOT NULL,
    description TEXT,
    status      ENUM('pending', 'in_progress', 'done') NOT NULL DEFAULT 'pending',
    owner_id    INT NOT NULL,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE,

    -- Index on owner_id so filtering tasks by user is fast
    INDEX idx_owner_id (owner_id),

    -- Index on status for filtering by task status
    INDEX idx_status (status)
);

-- Seed Pass: admin123, mail: admin@test.com  
INSERT INTO users (name, email, password, role)
VALUES ('Admin User', 'admin@test.com', '$2a$10$ztbStRtSIdfeANJ5eZrA7eWlyh0bMDoBnOrX89shVFPHBeTdqnLPe', 'admin')
ON DUPLICATE KEY UPDATE id = id;

