# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class BookingProperty {
    +propertyCode
    +name
    +category
    +ownerName
    +status
    +propertyCode
  }
  class BookingTenant {
    +tenantCode
    +name
    +category
    +ownerName
    +status
    +tenantCode
  }
  class BookingLease {
    +leaseCode
    +name
    +category
    +ownerName
    +status
    +leaseNo
  }
  class BookingMaintenanceTicket {
    +maintenanceTicketCode
    +name
    +category
    +ownerName
    +status
    +ticketNo
  }
  class BookingUtilityBill {
    +utilityBillCode
    +name
    +category
    +ownerName
    +status
    +billNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  BookingProperty --> BookingTenant
  BookingProperty --> BookingLease
  BookingProperty --> BookingMaintenanceTicket
  BookingProperty --> BookingUtilityBill
  User --> AuditLog
```
