# Synopsis

## Project Title

Booking Management System

## Project Category

Booking / Reservation

## Synopsis

Booking Management System is a web-based management system designed to help users manage Booking Properties, Booking Tenants, Booking Leases, Booking Maintenance Tickets, and Booking Utility Bills through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the booking domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Assign Tenant: Assign Tenant for booking management with clear steps, ownership, and audit-ready status updates.
- Renew Lease: Renew Lease for booking management with clear steps, ownership, and audit-ready status updates.
- Resolve Complaint: Resolve Complaint for booking management with clear steps, ownership, and audit-ready status updates.

## Main Modules

- Dashboard
- Booking Properties
- Booking Tenants
- Booking Leases
- Booking Maintenance Tickets
- Booking Utility Bills
- Assign Tenant
- Renew Lease
- Resolve Complaint
- Reports
- Audit Trail

## Technology Stack

- Frontend: React + Tailwind
- Backend: Node.js + Express
- Database: PostgreSQL
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Booking Properties: Booking Property Code, Booking Property Name, Booking Category, Property & Real Estate Management Owner, Booking Property Status, Booking Property Code, Booking Location, Booking Property Type
- Booking Tenants: Booking Tenant Code, Booking Tenant Name, Booking Category, Property & Real Estate Management Owner, Booking Tenant Status, Booking Tenant Code, Booking Phone Number, Booking Move-in Date
- Booking Leases: Booking Lease Code, Booking Lease Name, Booking Category, Property & Real Estate Management Owner, Booking Lease Status, Booking Lease Number, Booking Start Date, Booking Rent Amount
- Booking Maintenance Tickets: Booking MaintenanceTicket Code, Booking MaintenanceTicket Name, Booking Category, Property & Real Estate Management Owner, Booking MaintenanceTicket Status, Booking Ticket Number, Booking Issue Type, Booking Priority
- Booking Utility Bills: Booking UtilityBill Code, Booking UtilityBill Name, Booking Category, Property & Real Estate Management Owner, Booking UtilityBill Status, Booking Bill Number, Booking Amount, Booking Payment Status

## Domain Workflows

- Assign Tenant: Select Property -> Verify Tenant -> Create Lease -> Collect Deposit
- Renew Lease: Open Lease -> Update Terms -> Approve Renewal -> Notify Tenant
- Resolve Complaint: Open Ticket -> Assign Staff -> Update Work Status -> Close Ticket

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```
