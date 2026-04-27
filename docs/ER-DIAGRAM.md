# ER Diagram

This ER diagram describes the main database relationships for Booking Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Booking Properties, Booking Tenants, Booking Leases, Booking Maintenance Tickets, Booking Utility Bills. Key fields include Booking Properties with Booking Property Code, Booking Property Name, Booking Category, Property & Real Estate Management Owner, Booking Property Status, Booking Property Code, Booking Location, Booking Property Type; Booking Tenants with Booking Tenant Code, Booking Tenant Name, Booking Category, Property & Real Estate Management Owner, Booking Tenant Status, Booking Tenant Code, Booking Phone Number, Booking Move-in Date; Booking Leases with Booking Lease Code, Booking Lease Name, Booking Category, Property & Real Estate Management Owner, Booking Lease Status, Booking Lease Number, Booking Start Date, Booking Rent Amount; Booking Maintenance Tickets with Booking MaintenanceTicket Code, Booking MaintenanceTicket Name, Booking Category, Property & Real Estate Management Owner, Booking MaintenanceTicket Status, Booking Ticket Number, Booking Issue Type, Booking Priority; Booking Utility Bills with Booking UtilityBill Code, Booking UtilityBill Name, Booking Category, Property & Real Estate Management Owner, Booking UtilityBill Status, Booking Bill Number, Booking Amount, Booking Payment Status.

## Entity Field Summary

- Booking Properties: Booking Property Code, Booking Property Name, Booking Category, Property & Real Estate Management Owner, Booking Property Status, Booking Property Code, Booking Location, Booking Property Type
- Booking Tenants: Booking Tenant Code, Booking Tenant Name, Booking Category, Property & Real Estate Management Owner, Booking Tenant Status, Booking Tenant Code, Booking Phone Number, Booking Move-in Date
- Booking Leases: Booking Lease Code, Booking Lease Name, Booking Category, Property & Real Estate Management Owner, Booking Lease Status, Booking Lease Number, Booking Start Date, Booking Rent Amount
- Booking Maintenance Tickets: Booking MaintenanceTicket Code, Booking MaintenanceTicket Name, Booking Category, Property & Real Estate Management Owner, Booking MaintenanceTicket Status, Booking Ticket Number, Booking Issue Type, Booking Priority
- Booking Utility Bills: Booking UtilityBill Code, Booking UtilityBill Name, Booking Category, Property & Real Estate Management Owner, Booking UtilityBill Status, Booking Bill Number, Booking Amount, Booking Payment Status
