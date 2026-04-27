# API Documentation

The backend exposes REST APIs for Booking Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/BookingProperty` | List Booking Properties |
| POST | `/api/domain/BookingProperty` | Create Booking Properties entry |
| GET | `/api/domain/BookingTenant` | List Booking Tenants |
| POST | `/api/domain/BookingTenant` | Create Booking Tenants entry |
| GET | `/api/domain/BookingLease` | List Booking Leases |
| POST | `/api/domain/BookingLease` | Create Booking Leases entry |
| GET | `/api/domain/BookingMaintenanceTicket` | List Booking Maintenance Tickets |
| POST | `/api/domain/BookingMaintenanceTicket` | Create Booking Maintenance Tickets entry |
| GET | `/api/domain/BookingUtilityBill` | List Booking Utility Bills |
| POST | `/api/domain/BookingUtilityBill` | Create Booking Utility Bills entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```
