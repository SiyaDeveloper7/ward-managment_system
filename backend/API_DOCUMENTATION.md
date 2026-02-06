# Ward Management System - API Documentation

## Overview
This document provides comprehensive documentation for all REST API endpoints in the Ward Management System.

**Base URL**: `http://localhost:3000/api/v1`

**Authentication**: JWT Bearer Token

## Authentication

### Login
**POST** `/auth/login`

**Request Body**:
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response**:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "admin",
    "email": "admin@hospital.com",
    "role": "ADMIN"
  }
}
```

### Register
**POST** `/auth/register`

**Request Body**:
```json
{
  "username": "johndoe",
  "email": "john@hospital.com",
  "password": "password123",
  "roleId": 2
}
```

**Response**:
```json
{
  "id": 2,
  "username": "johndoe",
  "email": "john@hospital.com",
  "roleId": 2,
  "isActive": true,
  "createdAt": "2024-01-15T10:00:00Z"
}
```

### Get Profile
**GET** `/auth/profile`

**Headers**: `Authorization: Bearer {token}`

**Response**:
```json
{
  "id": 1,
  "username": "admin",
  "email": "admin@hospital.com",
  "role": {
    "id": 1,
    "name": "ADMIN",
    "description": "System administrator with full access"
  },
  "isActive": true,
  "createdAt": "2024-01-15T10:00:00Z"
}
```

## Users

### Get All Users
**GET** `/users`
- **Roles**: ADMIN

**Response**:
```json
[
  {
    "id": 1,
    "username": "admin",
    "email": "admin@hospital.com",
    "roleId": 1,
    "isActive": true,
    "createdAt": "2024-01-15T10:00:00Z",
    "role": {
      "id": 1,
      "name": "ADMIN"
    }
  }
]
```

### Get User by ID
**GET** `/users/:id`
- **Roles**: ADMIN

**Response**:
```json
{
  "id": 1,
  "username": "admin",
  "email": "admin@hospital.com",
  "role": {
    "id": 1,
    "name": "ADMIN",
    "description": "System administrator with full access"
  }
}
```

### Create User
**POST** `/users`
- **Roles**: ADMIN

**Request Body**:
```json
{
  "username": "newuser",
  "email": "newuser@hospital.com",
  "passwordHash": "$2b$10$hashedpassword...",
  "roleId": 2,
  "isActive": true
}
```

### Update User
**PUT** `/users/:id`
- **Roles**: ADMIN

**Request Body**:
```json
{
  "email": "updated@hospital.com",
  "isActive": false
}
```

### Delete User (Soft Delete)
**DELETE** `/users/:id`
- **Roles**: ADMIN

## Roles

### Get All Roles
**GET** `/roles`
- **Roles**: ADMIN

**Response**:
```json
[
  {
    "id": 1,
    "name": "ADMIN",
    "description": "System administrator with full access",
    "createdAt": "2024-01-15T10:00:00Z"
  },
  {
    "id": 2,
    "name": "DOCTOR",
    "description": "Medical doctor with patient care access",
    "createdAt": "2024-01-15T10:00:00Z"
  }
]
```

### Get Role by ID
**GET** `/roles/:id`
- **Roles**: ADMIN

### Create Role
**POST** `/roles`
- **Roles**: ADMIN

**Request Body**:
```json
{
  "name": "RECEPTIONIST",
  "description": "Front desk staff with scheduling access"
}
```

### Update Role
**PUT** `/roles/:id`
- **Roles**: ADMIN

### Delete Role
**DELETE** `/roles/:id`
- **Roles**: ADMIN

## Patients

### Get All Patients
**GET** `/patients`
- **Roles**: ADMIN, DOCTOR, NURSE, RECEPTIONIST

**Query Parameters**:
- `search` (optional): Search by name or contact number

**Response**:
```json
[
  {
    "id": 1,
    "userId": null,
    "firstName": "John",
    "lastName": "Doe",
    "dateOfBirth": "1985-05-15",
    "gender": "MALE",
    "contactNumber": "+1234567890",
    "email": "john.doe@email.com",
    "bloodType": "O+",
    "createdAt": "2024-01-15T10:00:00Z"
  }
]
```

### Get Patient by ID
**GET** `/patients/:id`
- **Roles**: ADMIN, DOCTOR, NURSE

**Response**:
```json
{
  "id": 1,
  "firstName": "John",
  "lastName": "Doe",
  "dateOfBirth": "1985-05-15",
  "gender": "MALE",
  "contactNumber": "+1234567890",
  "email": "john.doe@email.com",
  "bloodType": "O+",
  "appointments": [],
  "visits": [],
  "prescriptions": []
}
```

### Create Patient
**POST** `/patients`
- **Roles**: ADMIN, RECEPTIONIST

**Request Body**:
```json
{
  "firstName": "Jane",
  "lastName": "Smith",
  "dateOfBirth": "1990-03-20",
  "gender": "FEMALE",
  "contactNumber": "+1234567891",
  "email": "jane.smith@email.com",
  "bloodType": "A+",
  "emergencyContactName": "Bob Smith",
  "emergencyContactNumber": "+1234567892"
}
```

### Update Patient
**PUT** `/patients/:id`
- **Roles**: ADMIN, RECEPTIONIST

**Request Body**:
```json
{
  "email": "jane.updated@email.com",
  "contactNumber": "+1234567899"
}
```

### Delete Patient
**DELETE** `/patients/:id`
- **Roles**: ADMIN

### Search Patients
**GET** `/patients/search/:query`
- **Roles**: ADMIN, DOCTOR, NURSE, RECEPTIONIST

## Doctors

### Get All Doctors
**GET** `/doctors`
- **Roles**: ADMIN, DOCTOR, NURSE, RECEPTIONIST

**Query Parameters**:
- `search` (optional): Search by name
- `specialization` (optional): Filter by specialization

**Response**:
```json
[
  {
    "id": 1,
    "userId": 2,
    "firstName": "Dr. Sarah",
    "lastName": "Johnson",
    "specialization": "Cardiology",
    "licenseNumber": "MD12345",
    "contactNumber": "+1234567893",
    "isAvailable": true,
    "createdAt": "2024-01-15T10:00:00Z"
  }
]
```

### Get Doctor by ID
**GET** `/doctors/:id`
- **Roles**: ADMIN, DOCTOR, NURSE

### Get Available Doctors
**GET** `/doctors/available/all`
- **Roles**: ADMIN, DOCTOR, NURSE, RECEPTIONIST

### Get Doctors by Specialization
**GET** `/doctors/specialization/:specialization`
- **Roles**: ADMIN, DOCTOR, NURSE, RECEPTIONIST

### Create Doctor
**POST** `/doctors`
- **Roles**: ADMIN

**Request Body**:
```json
{
  "userId": 3,
  "firstName": "Dr. Michael",
  "lastName": "Brown",
  "specialization": "Neurology",
  "licenseNumber": "MD67890",
  "contactNumber": "+1234567894",
  "isAvailable": true
}
```

### Update Doctor
**PUT** `/doctors/:id`
- **Roles**: ADMIN

### Delete Doctor
**DELETE** `/doctors/:id`
- **Roles**: ADMIN

## Nurses

### Get All Nurses
**GET** `/nurses`
- **Roles**: ADMIN, DOCTOR, NURSE

**Query Parameters**:
- `search` (optional): Search by name
- `wardId` (optional): Filter by ward ID

**Response**:
```json
[
  {
    "id": 1,
    "userId": 4,
    "firstName": "Emily",
    "lastName": "Davis",
    "licenseNumber": "RN12345",
    "contactNumber": "+1234567895",
    "assignedWardId": 1,
    "isAvailable": true,
    "createdAt": "2024-01-15T10:00:00Z"
  }
]
```

### Get Nurse by ID
**GET** `/nurses/:id`
- **Roles**: ADMIN, DOCTOR, NURSE

### Get Available Nurses
**GET** `/nurses/available/all`
- **Roles**: ADMIN, DOCTOR, NURSE

### Get Nurses by Ward
**GET** `/nurses/ward/:wardId`
- **Roles**: ADMIN, DOCTOR, NURSE

### Create Nurse
**POST** `/nurses`
- **Roles**: ADMIN

**Request Body**:
```json
{
  "userId": 5,
  "firstName": "Lisa",
  "lastName": "Wilson",
  "licenseNumber": "RN67890",
  "contactNumber": "+1234567896",
  "assignedWardId": 1,
  "isAvailable": true
}
```

### Update Nurse
**PUT** `/nurses/:id`
- **Roles**: ADMIN

### Assign Nurse to Ward
**PUT** `/nurses/:id/assign-ward/:wardId`
- **Roles**: ADMIN

### Delete Nurse
**DELETE** `/nurses/:id`
- **Roles**: ADMIN

## Wards

### Get All Wards
**GET** `/wards`
- **Roles**: ADMIN, DOCTOR, NURSE, RECEPTIONIST

**Response**:
```json
[
  {
    "id": 1,
    "name": "General Ward A",
    "type": "GENERAL",
    "capacity": 20,
    "floorNumber": 1,
    "description": "General medical care ward",
    "isActive": true,
    "createdAt": "2024-01-15T10:00:00Z"
  }
]
```

### Get Ward Statistics
**GET** `/wards/statistics`
- **Roles**: ADMIN, DOCTOR, NURSE

**Response**:
```json
[
  {
    "id": 1,
    "name": "General Ward A",
    "type": "GENERAL",
    "capacity": 20,
    "totalBeds": 20,
    "occupiedBeds": 15,
    "availableBeds": 5,
    "occupancyRate": 75
  }
]
```

### Get Ward by ID
**GET** `/wards/:id`
- **Roles**: ADMIN, DOCTOR, NURSE

### Create Ward
**POST** `/wards`
- **Roles**: ADMIN

**Request Body**:
```json
{
  "name": "ICU East",
  "type": "ICU",
  "capacity": 10,
  "floorNumber": 2,
  "description": "Intensive Care Unit East Wing"
}
```

### Update Ward
**PUT** `/wards/:id`
- **Roles**: ADMIN

### Delete Ward (Soft Delete)
**DELETE** `/wards/:id`
- **Roles**: ADMIN

## Beds

### Get All Beds
**GET** `/beds`
- **Roles**: ADMIN, DOCTOR, NURSE, RECEPTIONIST

**Query Parameters**:
- `wardId` (optional): Filter by ward ID

**Response**:
```json
[
  {
    "id": 1,
    "wardId": 1,
    "bedNumber": "B01",
    "isOccupied": true,
    "patientId": 1,
    "createdAt": "2024-01-15T10:00:00Z"
  }
]
```

### Get Available Beds
**GET** `/beds/available`
- **Roles**: ADMIN, DOCTOR, NURSE, RECEPTIONIST

**Query Parameters**:
- `wardId` (optional): Filter by ward ID

### Get Occupied Beds
**GET** `/beds/occupied`
- **Roles**: ADMIN, DOCTOR, NURSE

**Query Parameters**:
- `wardId` (optional): Filter by ward ID

### Get Bed by ID
**GET** `/beds/:id`
- **Roles**: ADMIN, DOCTOR, NURSE

### Create Bed
**POST** `/beds`
- **Roles**: ADMIN

**Request Body**:
```json
{
  "wardId": 1,
  "bedNumber": "B21",
  "isOccupied": false
}
```

### Update Bed
**PUT** `/beds/:id`
- **Roles**: ADMIN

### Assign Patient to Bed
**PUT** `/beds/:id/assign/:patientId`
- **Roles**: ADMIN, NURSE

### Release Bed
**PUT** `/beds/:id/release`
- **Roles**: ADMIN, NURSE

### Delete Bed
**DELETE** `/beds/:id`
- **Roles**: ADMIN

## Appointments

### Get All Appointments
**GET** `/appointments`
- **Roles**: ADMIN, DOCTOR, NURSE, RECEPTIONIST

**Query Parameters**:
- `patientId` (optional): Filter by patient ID
- `doctorId` (optional): Filter by doctor ID
- `status` (optional): Filter by status (SCHEDULED, CONFIRMED, IN_PROGRESS, COMPLETED, CANCELLED, NO_SHOW)

**Response**:
```json
[
  {
    "id": 1,
    "patientId": 1,
    "doctorId": 1,
    "appointmentDate": "2024-01-20T14:30:00Z",
    "status": "SCHEDULED",
    "reason": "Regular checkup",
    "createdAt": "2024-01-15T10:00:00Z"
  }
]
```

### Get Upcoming Appointments
**GET** `/appointments/upcoming`
- **Roles**: ADMIN, DOCTOR, NURSE, RECEPTIONIST

**Query Parameters**:
- `patientId` (optional): Filter by patient ID

### Get Doctor Schedule
**GET** `/appointments/doctor/:doctorId/schedule`
- **Roles**: ADMIN, DOCTOR, NURSE

**Query Parameters**:
- `startDate` (required): Start date in ISO format
- `endDate` (required): End date in ISO format

### Get Appointment by ID
**GET** `/appointments/:id`
- **Roles**: ADMIN, DOCTOR, NURSE

### Create Appointment
**POST** `/appointments`
- **Roles**: ADMIN, RECEPTIONIST

**Request Body**:
```json
{
  "patientId": 1,
  "doctorId": 1,
  "appointmentDate": "2024-01-20T15:00:00Z",
  "status": "SCHEDULED",
  "reason": "Follow-up visit"
}
```

### Update Appointment
**PUT** `/appointments/:id`
- **Roles**: ADMIN, RECEPTIONIST, DOCTOR

**Request Body**:
```json
{
  "status": "CONFIRMED",
  "notes": "Patient confirmed appointment"
}
```

### Delete Appointment
**DELETE** `/appointments/:id`
- **Roles**: ADMIN, RECEPTIONIST

## Patient Visits

### Get All Patient Visits
**GET** `/patient-visits`
- **Roles**: ADMIN, DOCTOR, NURSE

**Query Parameters**:
- `patientId` (optional): Filter by patient ID
- `doctorId` (optional): Filter by doctor ID

**Response**:
```json
[
  {
    "id": 1,
    "patientId": 1,
    "doctorId": 1,
    "visitDate": "2024-01-15T10:30:00Z",
    "diagnosis": "Hypertension",
    "symptoms": "Headache, dizziness",
    "notes": "Prescribed medication",
    "followUpRequired": true,
    "followUpDate": "2024-02-15",
    "createdAt": "2024-01-15T10:00:00Z"
  }
]
```

### Get Patient History
**GET** `/patient-visits/history/:patientId`
- **Roles**: ADMIN, DOCTOR, NURSE

### Get Visits Needing Follow-up
**GET** `/patient-visits/follow-up`
- **Roles**: ADMIN, DOCTOR

**Query Parameters**:
- `doctorId` (optional): Filter by doctor ID

### Get Visit by ID
**GET** `/patient-visits/:id`
- **Roles**: ADMIN, DOCTOR, NURSE

### Create Patient Visit
**POST** `/patient-visits`
- **Roles**: ADMIN, DOCTOR

**Request Body**:
```json
{
  "patientId": 1,
  "doctorId": 1,
  "visitDate": "2024-01-15T11:00:00Z",
  "diagnosis": "Type 2 Diabetes",
  "symptoms": "Frequent urination, increased thirst",
  "notes": "Started insulin therapy",
  "followUpRequired": true,
  "followUpDate": "2024-01-22"
}
```

### Update Patient Visit
**PUT** `/patient-visits/:id`
- **Roles**: ADMIN, DOCTOR

### Delete Patient Visit
**DELETE** `/patient-visits/:id`
- **Roles**: ADMIN, DOCTOR

## Prescriptions

### Get All Prescriptions
**GET** `/prescriptions`
- **Roles**: ADMIN, DOCTOR, NURSE

**Query Parameters**:
- `patientId` (optional): Filter by patient ID
- `doctorId` (optional): Filter by doctor ID
- `activeOnly` (optional): Filter only active prescriptions (true/false)

**Response**:
```json
[
  {
    "id": 1,
    "patientId": 1,
    "doctorId": 1,
    "medication": "Lisinopril",
    "dosage": "10mg",
    "frequency": "Once daily",
    "duration": "30 days",
    "instructions": "Take with food",
    "prescribedDate": "2024-01-15T10:30:00Z",
    "isActive": true,
    "createdAt": "2024-01-15T10:00:00Z"
  }
]
```

### Get Patient Prescriptions
**GET** `/prescriptions/patient/:patientId`
- **Roles**: ADMIN, DOCTOR, NURSE

### Get Prescription by ID
**GET** `/prescriptions/:id`
- **Roles**: ADMIN, DOCTOR, NURSE

### Create Prescription
**POST** `/prescriptions`
- **Roles**: ADMIN, DOCTOR

**Request Body**:
```json
{
  "patientId": 1,
  "doctorId": 1,
  "medication": "Metformin",
  "dosage": "500mg",
  "frequency": "Twice daily",
  "duration": "90 days",
  "instructions": "Take with meals",
  "prescribedDate": "2024-01-15T10:30:00Z",
  "isActive": true
}
```

### Update Prescription
**PUT** `/prescriptions/:id`
- **Roles**: ADMIN, DOCTOR

### Deactivate Prescription
**PUT** `/prescriptions/:id/deactivate`
- **Roles**: ADMIN, DOCTOR

### Delete Prescription
**DELETE** `/prescriptions/:id`
- **Roles**: ADMIN, DOCTOR

## Consumables

### Get All Consumables
**GET** `/consumables`
- **Roles**: ADMIN, DOCTOR, NURSE

**Query Parameters**:
- `category` (optional): Filter by category
- `lowStock` (optional): Filter only low stock items (true/false)

**Response**:
```json
[
  {
    "id": 1,
    "name": "Syringes 5ml",
    "description": "Disposable syringes 5ml",
    "quantity": 500,
    "unit": "pieces",
    "minimumStockLevel": 100,
    "category": "Medical Equipment",
    "supplier": "MedSupply Co",
    "unitPrice": 0.50,
    "isActive": true,
    "createdAt": "2024-01-15T10:00:00Z"
  }
]
```

### Get Low Stock Items
**GET** `/consumables/low-stock`
- **Roles**: ADMIN, NURSE

### Get Category Statistics
**GET** `/consumables/statistics`
- **Roles**: ADMIN

### Get Consumable by ID
**GET** `/consumables/:id`
- **Roles**: ADMIN, DOCTOR, NURSE

### Create Consumable
**POST** `/consumables`
- **Roles**: ADMIN

**Request Body**:
```json
{
  "name": "N95 Masks",
  "description": "N95 protective masks",
  "quantity": 100,
  "unit": "pieces",
  "minimumStockLevel": 50,
  "category": "Protective Equipment",
  "supplier": "SafetyFirst",
  "unitPrice": 2.50
}
```

### Update Consumable
**PUT** `/consumables/:id`
- **Roles**: ADMIN

### Update Stock
**PUT** `/consumables/:id/stock/:quantity`
- **Roles**: ADMIN, NURSE

**Description**: Updates stock quantity (can be positive to add or negative to subtract)

### Delete Consumable (Soft Delete)
**DELETE** `/consumables/:id`
- **Roles**: ADMIN

## Consumable Usage

### Get All Consumable Usage
**GET** `/consumable-usage`
- **Roles**: ADMIN, DOCTOR, NURSE

**Query Parameters**:
- `patientId` (optional): Filter by patient ID
- `consumableId` (optional): Filter by consumable ID

**Response**:
```json
[
  {
    "id": 1,
    "consumableId": 1,
    "patientId": 1,
    "quantity": 5,
    "usageDate": "2024-01-15T14:00:00Z",
    "usedBy": 4,
    "notes": "Routine procedure",
    "createdAt": "2024-01-15T14:00:00Z"
  }
]
```

### Get Patient Usage History
**GET** `/consumable-usage/patient/:patientId`
- **Roles**: ADMIN, DOCTOR, NURSE

### Get Consumable Usage Report
**GET** `/consumable-usage/consumable/:consumableId/report`
- **Roles**: ADMIN, NURSE

**Query Parameters**:
- `startDate` (required): Start date in ISO format
- `endDate` (required): End date in ISO format

### Get Usage by ID
**GET** `/consumable-usage/:id`
- **Roles**: ADMIN, DOCTOR, NURSE

### Create Consumable Usage
**POST** `/consumable-usage`
- **Roles**: ADMIN, DOCTOR, NURSE

**Request Body**:
```json
{
  "consumableId": 1,
  "patientId": 1,
  "quantity": 10,
  "usageDate": "2024-01-15T15:00:00Z",
  "notes": "Blood test"
}
```

**Note**: `usedBy` field is automatically set to the authenticated user's ID

## Admissions

### Get All Admissions
**GET** `/admissions`
- **Roles**: ADMIN, DOCTOR, NURSE

**Query Parameters**:
- `patientId` (optional): Filter by patient ID
- `wardId` (optional): Filter by ward ID
- `status` (optional): Filter by status (ADMITTED, DISCHARGED, TRANSFERRED)

**Response**:
```json
[
  {
    "id": 1,
    "patientId": 1,
    "bedId": 1,
    "doctorId": 1,
    "admissionDate": "2024-01-15T09:00:00Z",
    "dischargeDate": null,
    "status": "ADMITTED",
    "reasonForAdmission": "Pneumonia",
    "dischargeNotes": null,
    "createdAt": "2024-01-15T09:00:00Z"
  }
]
```

### Get Active Admissions
**GET** `/admissions/active`
- **Roles**: ADMIN, DOCTOR, NURSE

### Get Ward Occupancy
**GET** `/admissions/ward/:wardId/occupancy`
- **Roles**: ADMIN, DOCTOR, NURSE

**Response**:
```json
{
  "wardId": 1,
  "occupiedBeds": 15,
  "admissions": [...]
}
```

### Get Admission by ID
**GET** `/admissions/:id`
- **Roles**: ADMIN, DOCTOR, NURSE

### Create Admission
**POST** `/admissions`
- **Roles**: ADMIN, DOCTOR, NURSE

**Request Body**:
```json
{
  "patientId": 1,
  "bedId": 5,
  "doctorId": 1,
  "reasonForAdmission": "Chest pain",
  "status": "ADMITTED"
}
```

### Update Admission
**PUT** `/admissions/:id`
- **Roles**: ADMIN, DOCTOR, NURSE

**Request Body**:
```json
{
  "status": "TRANSFERRED",
  "notes": "Transferred to ICU"
}
```

### Discharge Patient
**PUT** `/admissions/:id/discharge`
- **Roles**: ADMIN, DOCTOR, NURSE

**Request Body**:
```json
{
  "dischargeNotes": "Patient recovered successfully"
}
```

### Delete Admission
**DELETE** `/admissions/:id`
- **Roles**: ADMIN

## Error Responses

All endpoints may return error responses in the following format:

### 400 Bad Request
```json
{
  "statusCode": 400,
  "message": ["Invalid input data"],
  "error": "Bad Request"
}
```

### 401 Unauthorized
```json
{
  "statusCode": 401,
  "message": "Unauthorized",
  "error": "Unauthorized"
}
```

### 403 Forbidden
```json
{
  "statusCode": 403,
  "message": "Forbidden resource",
  "error": "Forbidden"
}
```

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Resource not found",
  "error": "Not Found"
}
```

### 500 Internal Server Error
```json
{
  "statusCode": 500,
  "message": "Internal server error",
  "error": "Internal Server Error"
}
```

## Role Permissions

| Endpoint | ADMIN | DOCTOR | NURSE | RECEPTIONIST |
|----------|-------|--------|-------|--------------|
| Auth | All | All | All | All |
| Users | All | Read | Read | None |
| Roles | All | None | None | None |
| Patients | All | Read/Update | Read/Update | All |
| Doctors | All | Read/Update | Read | Read |
| Nurses | All | Read | Read/Update | None |
| Wards | All | Read | Read | Read |
| Beds | All | Read | Read/Update | Read |
| Appointments | All | Read/Update | Read | All |
| Patient Visits | All | All | Read | None |
| Prescriptions | All | All | Read | None |
| Consumables | All | Read | Read/Update | None |
| Consumable Usage | All | All | All | None |
| Admissions | All | All | All | None |

## Rate Limiting

- **TTL**: 60 seconds
- **Limit**: 100 requests per window per IP address

Exceeded rate limits return:
```json
{
  "statusCode": 429,
  "message": "Too Many Requests",
  "error": "Too Many Requests"
}
```

## Pagination

Most list endpoints support pagination via query parameters:
- `page` (default: 1)
- `limit` (default: 10, max: 100)

Example: `/patients?page=2&limit=20`

## Sorting

Most list endpoints support sorting via query parameters:
- `sortBy` (default: id)
- `sortOrder` (default: ASC)

Example: `/patients?sortBy=lastName&sortOrder=DESC`

## Date Formats

All dates should be in ISO 8601 format:
- `YYYY-MM-DDTHH:mm:ss.sssZ`

Example: `2024-01-15T10:30:00Z`

## Enums

### Roles
- `ADMIN`
- `DOCTOR`
- `NURSE`
- `RECEPTIONIST`

### Gender
- `MALE`
- `FEMALE`
- `OTHER`

### Blood Types
- `A+`
- `A-`
- `B+`
- `B-`
- `AB+`
- `AB-`
- `O+`
- `O-`

### Ward Types
- `GENERAL`
- `ICU`
- `EMERGENCY`
- `PEDIATRIC`
- `MATERNITY`
- `SURGERY`
- `ISOLATION`

### Appointment Status
- `SCHEDULED`
- `CONFIRMED`
- `IN_PROGRESS`
- `COMPLETED`
- `CANCELLED`
- `NO_SHOW`

### Admission Status
- `ADMITTED`
- `DISCHARGED`
- `TRANSFERRED`

## Notes

1. **Authentication**: Include `Authorization: Bearer {token}` header in all authenticated requests
2. **Soft Delete**: Users, Wards, and Consumables use soft delete (isActive = false) instead of hard delete
3. **Auto-timestamps**: createdAt and updatedAt are automatically managed
4. **Validation**: All requests are validated using class-validator
5. **Error Handling**: Global exception handler provides consistent error responses
6. **Database Synchronization**: In development, TypeORM syncs database schema automatically