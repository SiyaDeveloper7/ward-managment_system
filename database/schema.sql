-- Ward Management System - Database Schema
-- MySQL 8.0+
-- Created: 2024

-- Drop database if exists and create fresh database
DROP DATABASE IF EXISTS ward_management_system;
CREATE DATABASE ward_management_system CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ward_management_system;

-- ============================================================================
-- TABLES CREATION
-- ============================================================================

-- 1. Roles Table
CREATE TABLE roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name ENUM('ADMIN', 'DOCTOR', 'NURSE', 'RECEPTIONIST') NOT NULL UNIQUE,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Users Table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role_id INT NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE RESTRICT ON UPDATE CASCADE,
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_role (role_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Patients Table
CREATE TABLE patients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    date_of_birth DATE NOT NULL,
    gender ENUM('MALE', 'FEMALE', 'OTHER') NOT NULL,
    contact_number VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    address TEXT,
    blood_type ENUM('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-') NULL,
    emergency_contact_name VARCHAR(100),
    emergency_contact_number VARCHAR(20),
    insurance_number VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL ON UPDATE CASCADE,
    INDEX idx_name (first_name, last_name),
    INDEX idx_contact (contact_number),
    INDEX idx_dob (date_of_birth)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Doctors Table
CREATE TABLE doctors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    specialization VARCHAR(100) NOT NULL,
    license_number VARCHAR(50) NOT NULL UNIQUE,
    contact_number VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE,
    INDEX idx_specialization (specialization),
    INDEX idx_license (license_number),
    INDEX idx_availability (is_available)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Nurses Table
CREATE TABLE nurses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    license_number VARCHAR(50) NOT NULL UNIQUE,
    contact_number VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    assigned_ward_id INT NULL,
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (assigned_ward_id) REFERENCES wards(id) ON DELETE SET NULL ON UPDATE CASCADE,
    INDEX idx_license (license_number),
    INDEX idx_ward (assigned_ward_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Wards Table
CREATE TABLE wards (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    type ENUM('GENERAL', 'ICU', 'EMERGENCY', 'PEDIATRIC', 'MATERNITY', 'SURGERY', 'ISOLATION') NOT NULL,
    capacity INT NOT NULL,
    floor_number INT NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_type (type),
    INDEX idx_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Beds Table
CREATE TABLE beds (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ward_id INT NOT NULL,
    bed_number VARCHAR(10) NOT NULL,
    is_occupied BOOLEAN DEFAULT FALSE,
    patient_id INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (ward_id) REFERENCES wards(id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE SET NULL ON UPDATE CASCADE,
    UNIQUE KEY unique_bed (ward_id, bed_number),
    INDEX idx_ward (ward_id),
    INDEX idx_occupied (is_occupied),
    INDEX idx_patient (patient_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Appointments Table
CREATE TABLE appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    appointment_date DATETIME NOT NULL,
    status ENUM('SCHEDULED', 'CONFIRMED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'NO_SHOW') DEFAULT 'SCHEDULED',
    reason VARCHAR(255),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE CASCADE ON UPDATE CASCADE,
    INDEX idx_patient (patient_id),
    INDEX idx_doctor (doctor_id),
    INDEX idx_date (appointment_date),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Patient Visits Table
CREATE TABLE patient_visits (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    visit_date DATETIME NOT NULL,
    diagnosis TEXT,
    symptoms TEXT,
    notes TEXT,
    follow_up_required BOOLEAN DEFAULT FALSE,
    follow_up_date DATE NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE CASCADE ON UPDATE CASCADE,
    INDEX idx_patient (patient_id),
    INDEX idx_doctor (doctor_id),
    INDEX idx_date (visit_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. Prescriptions Table
CREATE TABLE prescriptions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    medication VARCHAR(255) NOT NULL,
    dosage VARCHAR(100) NOT NULL,
    frequency VARCHAR(100) NOT NULL,
    duration VARCHAR(50) NOT NULL,
    instructions TEXT,
    prescribed_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE CASCADE ON UPDATE CASCADE,
    INDEX idx_patient (patient_id),
    INDEX idx_doctor (doctor_id),
    INDEX idx_date (prescribed_date),
    INDEX idx_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. Consumables Table
CREATE TABLE consumables (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    quantity INT NOT NULL DEFAULT 0,
    unit VARCHAR(50) NOT NULL, -- e.g., 'pieces', 'boxes', 'ml', 'mg'
    minimum_stock_level INT DEFAULT 10,
    category VARCHAR(100),
    supplier VARCHAR(100),
    unit_price DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_name (name),
    INDEX idx_category (category),
    INDEX idx_stock (quantity)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. Consumable Usage Table
CREATE TABLE consumable_usage (
    id INT AUTO_INCREMENT PRIMARY KEY,
    consumable_id INT NOT NULL,
    patient_id INT NOT NULL,
    quantity INT NOT NULL,
    usage_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    used_by INT NOT NULL, -- nurse_id or doctor_id
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (consumable_id) REFERENCES consumables(id) ON DELETE RESTRICT ON UPDATE CASCADE,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (used_by) REFERENCES users(id) ON DELETE RESTRICT ON UPDATE CASCADE,
    INDEX idx_consumable (consumable_id),
    INDEX idx_patient (patient_id),
    INDEX idx_date (usage_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. Admissions Table (For patient admissions to wards)
CREATE TABLE admissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    bed_id INT NOT NULL,
    doctor_id INT NOT NULL,
    admission_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    discharge_date DATETIME NULL,
    status ENUM('ADMITTED', 'DISCHARGED', 'TRANSFERRED') DEFAULT 'ADMITTED',
    reason_for_admission TEXT,
    discharge_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (bed_id) REFERENCES beds(id) ON DELETE RESTRICT ON UPDATE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE RESTRICT ON UPDATE CASCADE,
    INDEX idx_patient (patient_id),
    INDEX idx_bed (bed_id),
    INDEX idx_doctor (doctor_id),
    INDEX idx_admission_date (admission_date),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TRIGGERS
-- ============================================================================

-- Trigger to update bed occupancy when admission occurs
DELIMITER $$

CREATE TRIGGER after_admission_insert
AFTER INSERT ON admissions
FOR EACH ROW
BEGIN
    UPDATE beds SET is_occupied = TRUE, patient_id = NEW.patient_id WHERE id = NEW.bed_id;
END$$

CREATE TRIGGER after_admission_update
AFTER UPDATE ON admissions
FOR EACH ROW
BEGIN
    IF NEW.status = 'DISCHARGED' AND OLD.status != 'DISCHARGED' THEN
        UPDATE beds SET is_occupied = FALSE, patient_id = NULL WHERE id = NEW.bed_id;
        SET NEW.discharge_date = NOW();
    END IF;
END$$

CREATE TRIGGER after_admission_delete
AFTER DELETE ON admissions
FOR EACH ROW
BEGIN
    UPDATE beds SET is_occupied = FALSE, patient_id = NULL WHERE id = OLD.bed_id;
END$$

DELIMITER ;

-- ============================================================================
-- STORED PROCEDURES
-- ============================================================================

-- Procedure to get ward occupancy statistics
DELIMITER $$

CREATE PROCEDURE GetWardStatistics()
BEGIN
    SELECT 
        w.id,
        w.name,
        w.type,
        w.capacity,
        COUNT(DISTINCT b.id) as total_beds,
        SUM(CASE WHEN b.is_occupied = TRUE THEN 1 ELSE 0 END) as occupied_beds,
        SUM(CASE WHEN b.is_occupied = FALSE THEN 1 ELSE 0 END) as available_beds,
        CONCAT(ROUND((SUM(CASE WHEN b.is_occupied = TRUE THEN 1 ELSE 0 END) / COUNT(DISTINCT b.id)) * 100, 2), '%') as occupancy_rate
    FROM wards w
    LEFT JOIN beds b ON w.id = b.ward_id
    WHERE w.is_active = TRUE
    GROUP BY w.id, w.name, w.type, w.capacity
    ORDER BY w.name;
END$$

DELIMITER ;

-- ============================================================================
-- VIEWS
-- ============================================================================

-- View for patient details with latest admission info
CREATE VIEW vw_patient_details AS
SELECT 
    p.id,
    CONCAT(p.first_name, ' ', p.last_name) as full_name,
    p.date_of_birth,
    TIMESTAMPDIFF(YEAR, p.date_of_birth, CURDATE()) as age,
    p.gender,
    p.contact_number,
    p.email,
    p.blood_type,
    w.name as current_ward,
    b.bed_number as current_bed,
    a.status as admission_status,
    d.first_name as attending_doctor_first_name,
    d.last_name as attending_doctor_last_name,
    d.specialization
FROM patients p
LEFT JOIN admissions a ON p.id = a.patient_id AND a.status = 'ADMITTED'
LEFT JOIN beds b ON a.bed_id = b.id
LEFT JOIN wards w ON b.ward_id = w.id
LEFT JOIN doctors d ON a.doctor_id = d.id;

-- View for doctor's schedule
CREATE VIEW vw_doctor_schedule AS
SELECT 
    d.id,
    CONCAT(d.first_name, ' ', d.last_name) as doctor_name,
    d.specialization,
    a.id as appointment_id,
    a.appointment_date,
    a.status,
    CONCAT(p.first_name, ' ', p.last_name) as patient_name,
    a.reason
FROM doctors d
LEFT JOIN appointments a ON d.id = a.doctor_id AND a.appointment_date >= CURDATE()
LEFT JOIN patients p ON a.patient_id = p.id
ORDER BY d.id, a.appointment_date;

-- ============================================================================
-- SAMPLE DATA INSERTION
-- ============================================================================

-- Insert Roles
INSERT INTO roles (name, description) VALUES
('ADMIN', 'System administrator with full access'),
('DOCTOR', 'Medical doctor with patient care access'),
('NURSE', 'Nurse with ward and patient care access'),
('RECEPTIONIST', 'Front desk staff with scheduling access');

-- Insert Admin User (password: admin123 - use bcrypt in production)
INSERT INTO users (username, email, password_hash, role_id) VALUES
('admin', 'admin@hospital.com', '$2b$10$rKZJqY8Z1Q1Y1Y1Y1Y1Y1OqZqZqZqZqZqZqZqZqZqZqZqZqZqZqZqZqZqZqZq', 1);

-- Insert Sample Wards
INSERT INTO wards (name, type, capacity, floor_number, description) VALUES
('General Ward A', 'GENERAL', 20, 1, 'General medical care ward'),
('General Ward B', 'GENERAL', 20, 1, 'General medical care ward'),
('ICU', 'ICU', 10, 2, 'Intensive Care Unit'),
('Emergency Ward', 'EMERGENCY', 15, 1, 'Emergency and trauma care'),
('Pediatric Ward', 'PEDIATRIC', 12, 3, 'Children''s ward'),
('Maternity Ward', 'MATERNITY', 15, 3, 'Maternity and newborn care'),
('Surgery Ward', 'SURGERY', 8, 2, 'Pre and post-operative care'),
('Isolation Ward', 'ISOLATION', 5, 4, 'Infectious disease isolation');

-- Insert Beds for each ward
INSERT INTO beds (ward_id, bed_number) 
SELECT id, CONCAT('B', LPAD(n, 2, '0'))
FROM wards, (SELECT @n:=0) n
CROSS JOIN (SELECT 1 as num UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION 
            SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9 UNION SELECT 10 UNION
            SELECT 11 UNION SELECT 12 UNION SELECT 13 UNION SELECT 14 UNION SELECT 15 UNION
            SELECT 16 UNION SELECT 17 UNION SELECT 18 UNION SELECT 19 UNION SELECT 20) numbers
WHERE n <= capacity;

-- Insert Sample Consumables
INSERT INTO consumables (name, description, quantity, unit, minimum_stock_level, category, supplier, unit_price) VALUES
('Syringes 5ml', 'Disposable syringes 5ml', 500, 'pieces', 100, 'Medical Equipment', 'MedSupply Co', 0.50),
('Syringes 10ml', 'Disposable syringes 10ml', 300, 'pieces', 50, 'Medical Equipment', 'MedSupply Co', 0.75),
('Paracetamol 500mg', 'Paracetamol tablets 500mg', 1000, 'pieces', 200, 'Medication', 'PharmaCorp', 0.10),
('Ibuprofen 400mg', 'Ibuprofen tablets 400mg', 500, 'pieces', 100, 'Medication', 'PharmaCorp', 0.15),
('Antiseptic Solution', '500ml antiseptic solution', 50, 'bottles', 10, 'Medical Equipment', 'CleanHealth', 5.00),
('Gloves - Large', 'Latex gloves large', 2000, 'pieces', 500, 'Protective Equipment', 'SafetyFirst', 0.10),
('Gloves - Medium', 'Latex gloves medium', 2000, 'pieces', 500, 'Protective Equipment', 'SafetyFirst', 0.10),
('Surgical Masks', 'Disposable surgical masks', 1000, 'pieces', 200, 'Protective Equipment', 'SafetyFirst', 0.25),
('Blood Pressure Cuff', 'Adult BP cuff', 20, 'pieces', 5, 'Medical Equipment', 'MedEquip', 15.00),
('Thermometer Digital', 'Digital thermometer', 30, 'pieces', 10, 'Medical Equipment', 'MedEquip', 8.00);

-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================

-- Composite indexes for common queries
CREATE INDEX idx_appointments_doctor_date ON appointments(doctor_id, appointment_date);
CREATE INDEX idx_appointments_patient_date ON appointments(patient_id, appointment_date);
CREATE INDEX idx_prescriptions_patient_active ON prescriptions(patient_id, is_active);
CREATE INDEX idx_patient_visits_patient_date ON patient_visits(patient_id, visit_date);

-- ============================================================================
-- COMPLETION
-- ============================================================================

-- Display summary
SELECT 'Database setup completed successfully!' as status;
SELECT COUNT(*) as total_roles FROM roles;
SELECT COUNT(*) as total_wards FROM wards;
SELECT COUNT(*) as total_beds FROM beds;
SELECT COUNT(*) as total_consumables FROM consumables;