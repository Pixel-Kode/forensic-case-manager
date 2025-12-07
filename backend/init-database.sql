-- Create database
CREATE DATABASE IF NOT EXISTS forensic_db;
USE forensic_db;

-- Create cases table
CREATE TABLE IF NOT EXISTS cases (
  id INT AUTO_INCREMENT PRIMARY KEY,
  case_number VARCHAR(50) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status ENUM('Open', 'Under Investigation', 'Closed', 'Cold Case') DEFAULT 'Open',
  priority ENUM('Low', 'Medium', 'High', 'Critical') DEFAULT 'Medium',
  lead_investigator VARCHAR(100),
  location VARCHAR(255),
  date_reported DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create evidence table
CREATE TABLE IF NOT EXISTS evidence (
  id INT AUTO_INCREMENT PRIMARY KEY,
  case_id INT,
  evidence_type VARCHAR(100),
  description TEXT,
  collected_date DATE,
  collected_by VARCHAR(100),
  storage_location VARCHAR(255),
  chain_of_custody TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (case_id) REFERENCES cases(id) ON DELETE CASCADE
);

-- Insert sample data
INSERT INTO cases (case_number, title, description, status, priority, lead_investigator, location, date_reported) VALUES
('FC-2024-001', 'Digital Fraud Investigation', 'Investigation into online payment fraud scheme', 'Under Investigation', 'High', 'Det. Sarah Johnson', 'New York, NY', '2024-01-15'),
('FC-2024-002', 'Cybersecurity Breach', 'Unauthorized access to corporate network', 'Open', 'Critical', 'Det. Michael Chen', 'San Francisco, CA', '2024-02-20');