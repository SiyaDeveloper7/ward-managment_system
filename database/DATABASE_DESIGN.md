# Ward Management System - Database Design Documentation

## Overview
This document explains the database design, architecture decisions, and schema for the Ward Management System.

## Design Principles

### 1. Normalization
The database follows **Third Normal Form (3NF)** to eliminate redundancy and ensure data integrity:
- Each table has a primary key
- All non-key attributes are dependent on the primary key
- No transitive dependencies exist

### 2. Referential Integrity
- All foreign keys have proper ON DELETE and ON UPDATE constraints
- Cascade deletions are used where appropriate (e.g., deleting a user deletes associated doctor/nurse records)
- RESTRICT is used to prevent accidental deletion of critical data (e.g., consumables with usage records)

### 3. Performance Optimization
- Strategic indexes on frequently queried columns
- Composite indexes for complex queries
- Views for common reporting needs
- Stored procedures for complex operations

## Table Descriptions

### 1. Roles
**Purpose**: Define user roles for access control
**Columns**:
- `id`: Primary key
- `name`: ENUM (ADMIN, DOCTOR, NURSE, RECEPTIONIST) - ensures only valid roles
- `description`: Role description

**Design Decision**: Using ENUM for role names ensures data consistency at the database level.

### 2. Users
**Purpose**: Central authentication table for all system users
**Columns**:
- `id`: Primary key
- `username`, `email`: Unique identifiers
- `password_hash`: Bcrypt hashed password (never store plain text)
- `role_id`: Foreign key to Roles table
- `is_active`: Soft delete flag

**Design Decision**: Separate Users table from role-specific tables allows:
- Single authentication mechanism
- Easy role switching
- Centralized user management

### 3. Patients
**Purpose**: Store patient demographic and medical information
**Columns**:
- `id`: Primary key
- `user_id`: Optional foreign key (for patient portal access)
- Personal details: name, DOB, gender, contact
- Medical info: blood_type, emergency contacts
- Insurance information

**Design Decision**: `user_id` is nullable because not all patients need system access.

### 4. Doctors
**Purpose**: Store doctor-specific information
**Columns**:
- `id`: Primary key
- `user_id`: Required foreign key (all doctors are users)
- Professional details: specialization, license number
- Availability status

**Design Decision**: `is_available` flag allows scheduling without modifying the record.

### 5. Nurses
**Purpose**: Store nurse-specific information
**Columns**:
- `id`: Primary key
- `user_id`: Required foreign key
- `assigned_ward_id`: Current ward assignment (nullable)
- Availability status

**Design Decision**: Nurses can be assigned to a ward but this is flexible to allow rotations.

### 6. Wards
**Purpose**: Define hospital wards
**Columns**:
- `id`: Primary key
- `name`: Unique ward identifier
- `type`: ENUM (GENERAL, ICU, EMERGENCY, etc.)
- `capacity`: Maximum patient capacity
- `floor_number`: Physical location
- `is_active`: Soft delete for wards

**Design Decision**: Using ENUM for ward types ensures consistency and allows filtering by type.

### 7. Beds
**Purpose**: Track individual beds within wards
**Columns**:
- `id`: Primary key
- `ward_id`: Foreign key to Wards
- `bed_number`: Bed identifier within ward
- `is_occupied`: Current occupancy status
- `patient_id`: Currently assigned patient (nullable)

**Design Decision**: Unique constraint on (ward_id, bed_number) prevents duplicate bed numbers.

### 8. Appointments
**Purpose**: Manage patient appointments with doctors
**Columns**:
- `id`: Primary key
- `patient_id`, `doctor_id`: Foreign keys
- `appointment_date`: Scheduled date and time
- `status`: ENUM for appointment lifecycle
- `reason`, `notes`: Appointment details

**Design Decision**: Status enum allows easy filtering and reporting.

### 9. Patient Visits
**Purpose**: Record actual patient visits and consultations
**Columns**:
- `id`: Primary key
- `patient_id`, `doctor_id`: Foreign keys
- `visit_date`: Visit timestamp
- `diagnosis`, `symptoms`, `notes`: Medical details
- `follow_up_required`, `follow_up_date`: Follow-up tracking

**Design Decision**: Separate from appointments as not all appointments result in visits.

### 10. Prescriptions
**Purpose**: Track medications prescribed to patients
**Columns**:
- `id`: Primary key
- `patient_id`, `doctor_id`: Foreign keys
- Medication details: medication, dosage, frequency, duration
- `instructions`: Additional notes
- `is_active`: Active status flag

**Design Decision**: `is_active` allows deactivating prescriptions without deleting records.

### 11. Consumables
**Purpose**: Inventory management for medical supplies
**Columns**:
- `id`: Primary key
- `name`, `description`: Item details
- `quantity`, `unit`: Current stock level
- `minimum_stock_level`: Reorder threshold
- `category`, `supplier`: Organization
- `unit_price`: Cost tracking

**Design Decision**: `minimum_stock_level` enables low-stock alerts.

### 12. Consumable Usage
**Purpose**: Track consumable usage per patient
**Columns**:
- `id`: Primary key
- `consumable_id`, `patient_id`: Foreign keys
- `quantity`: Amount used
- `used_by`: User who recorded usage (nurse/doctor)
- `usage_date`: Timestamp
- `notes`: Additional context

**Design Decision**: Tracking `used_by` enables accountability and audit trails.

### 13. Admissions
**Purpose**: Manage patient admissions to wards
**Columns**:
- `id`: Primary key
- `patient_id`, `bed_id`, `doctor_id`: Foreign keys
- `admission_date`, `discharge_date`: Duration tracking
- `status`: Current admission status
- `reason_for_admission`, `discharge_notes`: Medical context

**Design Decision**: Status tracking enables active admission filtering.

## Key Relationships

1. **User Authentication Flow**:
   - Users → Roles (many-to-one)
   - Doctors/Nurses → Users (one-to-one)

2. **Patient Care Flow**:
   - Patients → Doctors (many-to-many via appointments/visits)
   - Patients → Wards (many-to-many via admissions)
   - Patients → Beds (many-to-one at any time)

3. **Inventory Flow**:
   - Consumables → Consumable Usage (one-to-many)
   - Consumable Usage → Patients (many-to-one)
   - Consumable Usage → Users (many-to-one for accountability)

## Triggers

### 1. after_admission_insert
**Purpose**: Automatically mark bed as occupied when patient is admitted
**Logic**: Updates bed.is_occupied = TRUE and sets bed.patient_id

### 2. after_admission_update
**Purpose**: Automatically free bed when patient is discharged
**Logic**: Updates bed.is_occupied = FALSE, sets bed.patient_id = NULL, sets discharge_date

### 3. after_admission_delete
**Purpose**: Clean up bed status if admission record is deleted
**Logic**: Similar to discharge logic

**Design Decision**: Triggers ensure data consistency without requiring application logic.

## Stored Procedures

### GetWardStatistics()
**Purpose**: Generate ward occupancy report
**Returns**: Ward details with bed counts and occupancy rates

**Design Decision**: Encapsulates complex query logic for reusability.

## Views

### 1. vw_patient_details
**Purpose**: Comprehensive patient view with current admission info
**Use Cases**: Patient lookup, admission status, assigned doctor

### 2. vw_doctor_schedule
**Purpose**: Doctor schedule with upcoming appointments
**Use Cases**: Scheduling, workload management

**Design Decision**: Views simplify complex queries and improve performance.

## Indexes Strategy

### Single Column Indexes
- Frequently filtered columns: status, is_active, is_available
- Search columns: username, email, name fields

### Composite Indexes
- Multi-column queries: (doctor_id, appointment_date), (patient_id, visit_date)
- Optimizes common JOIN operations

### Unique Constraints
- Business rule enforcement: usernames, emails, license numbers
- Data integrity: (ward_id, bed_number)

## Security Considerations

1. **Password Storage**: Never store plain text passwords. Use bcrypt with appropriate cost factor.
2. **Sensitive Data**: Consider encryption for PII (Personally Identifiable Information)
3. **Access Control**: Implement row-level security at application level
4. **Audit Trail**: Consider adding audit logging tables for critical operations

## Scalability Considerations

1. **Partitioning**: Consider table partitioning by date for appointments and visits
2. **Archive Strategy**: Implement archiving for historical data (e.g., old prescriptions)
3. **Connection Pooling**: Use connection pooling in application
4. **Read Replicas**: Consider read replicas for reporting queries

## Backup Strategy

1. **Full Backups**: Daily full database backups
2. **Incremental Backups**: Hourly incremental backups
3. **Point-in-Time Recovery**: Enable binary logging
4. **Backup Validation**: Regular restore testing

## Migration Strategy

1. **Version Control**: Store all schema changes in version-controlled migration files
2. **Rollback Scripts**: Always provide rollback scripts for each migration
3. **Testing**: Test migrations in staging environment first
4. **Zero Downtime**: Use online DDL where possible for production changes

## Performance Monitoring

Monitor the following metrics:
- Slow query log
- Index usage statistics
- Table scan rates
- Connection pool usage
- Replication lag (if using replicas)

## Data Retention Policy

- Active patient data: Keep indefinitely
- Appointment history: 7 years
- Prescription history: 7 years
- Audit logs: 1 year
- Archived records: Per hospital policy

## Compliance

This database design considers:
- **HIPAA**: Patient data protection and access control
- **GDPR**: Right to be forgotten (soft deletes implemented)
- **Data Privacy**: Minimal PII collection and proper encryption

## Future Enhancements

1. **Billing Module**: Add tables for invoices, payments, insurance claims
2. **Lab Results**: Add lab tests and results tracking
3. **Medical Imaging**: Add medical image references and metadata
4. **Telemedicine**: Add video consultation tracking
5. **Patient Portal**: Add patient self-service features
6. **Staff Scheduling**: Add shift management and scheduling
7. **Inventory Alerts**: Implement automated reorder notifications
8. **Analytics**: Add data warehouse for business intelligence

## Conclusion

This database design provides a solid foundation for the Ward Management System with:
- Normalized structure for data integrity
- Optimized indexes for performance
- Proper relationships for data consistency
- Scalability for future growth
- Security best practices
- Compliance with healthcare regulations

The schema is production-ready and can be implemented directly using the provided SQL script.