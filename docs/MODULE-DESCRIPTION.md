# Module Description

Booking Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Booking Properties, Booking Tenants, Booking Leases, Booking Maintenance Tickets, and Booking Utility Bills statistics, insight panels, and domain workflow status.
- Booking Properties: Manages booking properties with booking property code, booking property name, booking category, property & real estate management owner, booking property status, booking property code, booking location, booking property type.
- Booking Tenants: Manages booking tenants with booking tenant code, booking tenant name, booking category, property & real estate management owner, booking tenant status, booking tenant code, booking phone number, booking move-in date.
- Booking Leases: Manages booking leases with booking lease code, booking lease name, booking category, property & real estate management owner, booking lease status, booking lease number, booking start date, booking rent amount.
- Booking Maintenance Tickets: Manages booking maintenance tickets with booking maintenanceticket code, booking maintenanceticket name, booking category, property & real estate management owner, booking maintenanceticket status, booking ticket number, booking issue type, booking priority.
- Booking Utility Bills: Manages booking utility bills with booking utilitybill code, booking utilitybill name, booking category, property & real estate management owner, booking utilitybill status, booking bill number, booking amount, booking payment status.
- Assign Tenant: Supports workflow steps such as Select Property, Verify Tenant, Create Lease, Collect Deposit.
- Renew Lease: Supports workflow steps such as Open Lease, Update Terms, Approve Renewal, Notify Tenant.
- Resolve Complaint: Supports workflow steps such as Open Ticket, Assign Staff, Update Work Status, Close Ticket.
- Reports: Provides summary views for Booking Properties, Booking Tenants, Booking Leases, Booking Maintenance Tickets, and Booking Utility Bills and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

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

## Dashboard Statistics

- Total Properties
- Active Tenants
- Open Tickets
- Pending Bills

## Unique Domain Features

- Assign Tenant: Assign Tenant for booking management with clear steps, ownership, and audit-ready status updates.
- Renew Lease: Renew Lease for booking management with clear steps, ownership, and audit-ready status updates.
- Resolve Complaint: Resolve Complaint for booking management with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: services with slots, duration, price, and capacity
- People / Owners: customers and service providers
- Workflows: Assign Tenant, Renew Lease, Resolve Complaint
