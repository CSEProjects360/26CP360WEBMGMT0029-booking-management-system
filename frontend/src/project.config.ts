export const projectConfig: any = {
  "projectName": "booking-management-system",
  "displayName": "Booking Management",
  "shortDescription": "Booking Management for property & real estate workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready booking management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Property Admin",
    "Broker",
    "Tenant Manager",
    "Maintenance Staff"
  ],
  "useCases": [
    "Manage booking properties for Booking Management",
    "Track booking tenants and operational ownership",
    "Run assign tenant workflow",
    "Generate booking reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "split-console",
  "visualIdentity": {
    "icon": "Building2",
    "heroTitle": "Booking Management Workspace",
    "heroSubtitle": "Booking Management workspace for booking properties, booking tenants, booking leases, booking maintenance tickets, guided workflows, reports, and audit history.",
    "vectorTitle": "Booking Management vector dashboard",
    "vectorMotifs": [
      "Booking Properties",
      "Booking Tenants",
      "Booking Leases",
      "Booking Maintenance Tickets",
      "Booking Utility Bills"
    ],
    "badge": "Real Estate Major Project",
    "vectorStyle": "property-workflow"
  },
  "sidebarGroups": [
    {
      "group": "Property Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "Building2",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Booking Properties",
          "icon": "Building2",
          "route": "/booking-properties",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Booking Tenants",
          "icon": "Users",
          "route": "/booking-tenants",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Booking Leases",
          "icon": "FileSignature",
          "route": "/booking-leases",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Booking Maintenance Tickets",
          "icon": "Wrench",
          "route": "/booking-maintenance-tickets",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Booking Utility Bills",
          "icon": "ReceiptText",
          "route": "/booking-utility-bills",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Assign Tenant",
          "icon": "Wrench",
          "route": "/booking-workflows/assign-tenant",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Renew Lease",
          "icon": "Wrench",
          "route": "/booking-workflows/renew-lease",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Resolve Complaint",
          "icon": "Wrench",
          "route": "/booking-workflows/resolve-complaint",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "MapPinned",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "BookingProperty",
      "plural": "Booking Properties",
      "route": "/booking-properties",
      "icon": "Building2",
      "fields": [
        {
          "name": "propertyCode",
          "label": "Booking Property Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Booking Property Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Booking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Booking Property Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "propertyCode",
          "label": "Booking Property Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "location",
          "label": "Booking Location",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "propertyType",
          "label": "Booking Property Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Booking Properties",
        "createAction": "Add Booking Property",
        "intro": "Booking Management uses booking properties to handle booking operations with domain-specific tracking.",
        "searchPlaceholder": "Search booking properties by code, name, category, owner, or status...",
        "emptyState": "No booking properties have been added yet.",
        "successMessage": "Booking Property saved successfully.",
        "validationMessage": "Please enter valid booking properties details."
      },
      "seed": [
        {
          "propertyCode": "BP-2026-0001",
          "name": "Aarav Sharma",
          "category": "Booking Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "location": "Pune",
          "propertyType": "Booking Operations",
          "title": "Booking Lease Renewal"
        },
        {
          "propertyCode": "BP-2026-0002",
          "name": "Diya Patel",
          "category": "Booking Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "location": "Mumbai",
          "propertyType": "Booking Service",
          "title": "Booking Maintenance Ticket"
        },
        {
          "propertyCode": "BP-2026-0003",
          "name": "Rohan Mehta",
          "category": "Booking Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "location": "Bengaluru",
          "propertyType": "Booking Review",
          "title": "Booking Visitor Entry"
        },
        {
          "propertyCode": "BP-2026-0004",
          "name": "Ananya Rao",
          "category": "Booking Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "location": "Hyderabad",
          "propertyType": "Booking Support",
          "title": "Booking Apartment Unit"
        },
        {
          "propertyCode": "BP-2026-0005",
          "name": "Kabir Singh",
          "category": "Booking Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "location": "Ahmedabad",
          "propertyType": "Booking Operations",
          "title": "Booking Lease Renewal"
        },
        {
          "propertyCode": "BP-2026-0006",
          "name": "Isha Nair",
          "category": "Booking Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "location": "Jaipur",
          "propertyType": "Booking Service",
          "title": "Booking Maintenance Ticket"
        },
        {
          "propertyCode": "BP-2026-0007",
          "name": "Arjun Verma",
          "category": "Booking Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "location": "Chennai",
          "propertyType": "Booking Review",
          "title": "Booking Visitor Entry"
        },
        {
          "propertyCode": "BP-2026-0008",
          "name": "Meera Iyer",
          "category": "Booking Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "location": "Kochi",
          "propertyType": "Booking Support",
          "title": "Booking Apartment Unit"
        },
        {
          "propertyCode": "BP-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Booking Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "location": "Indore",
          "propertyType": "Booking Operations",
          "title": "Booking Lease Renewal"
        },
        {
          "propertyCode": "BP-2026-0010",
          "name": "Sara Khan",
          "category": "Booking Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "location": "Lucknow",
          "propertyType": "Booking Service",
          "title": "Booking Maintenance Ticket"
        }
      ]
    },
    {
      "name": "BookingTenant",
      "plural": "Booking Tenants",
      "route": "/booking-tenants",
      "icon": "Users",
      "fields": [
        {
          "name": "tenantCode",
          "label": "Booking Tenant Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Booking Tenant Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Booking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Booking Tenant Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "tenantCode",
          "label": "Booking Tenant Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "phone",
          "label": "Booking Phone Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "moveInDate",
          "label": "Booking Move-in Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Booking Tenants",
        "createAction": "Manage Booking Tenant",
        "intro": "Booking Management uses booking tenants to handle booking operations with domain-specific tracking.",
        "searchPlaceholder": "Search booking tenants by code, name, category, owner, or status...",
        "emptyState": "No booking tenants have been added yet.",
        "successMessage": "Booking Tenant saved successfully.",
        "validationMessage": "Please enter valid booking tenants details."
      },
      "seed": [
        {
          "tenantCode": "BT-2026-0001",
          "name": "Aarav Sharma",
          "category": "Booking Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "phone": "+91 9800000000",
          "moveInDate": "2026-05-01",
          "title": "Booking Lease Renewal"
        },
        {
          "tenantCode": "BT-2026-0002",
          "name": "Diya Patel",
          "category": "Booking Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "phone": "+91 9800013791",
          "moveInDate": "2026-05-02",
          "title": "Booking Maintenance Ticket"
        },
        {
          "tenantCode": "BT-2026-0003",
          "name": "Rohan Mehta",
          "category": "Booking Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "phone": "+91 9800027582",
          "moveInDate": "2026-05-03",
          "title": "Booking Visitor Entry"
        },
        {
          "tenantCode": "BT-2026-0004",
          "name": "Ananya Rao",
          "category": "Booking Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "phone": "+91 9800041373",
          "moveInDate": "2026-05-04",
          "title": "Booking Apartment Unit"
        },
        {
          "tenantCode": "BT-2026-0005",
          "name": "Kabir Singh",
          "category": "Booking Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "phone": "+91 9800055164",
          "moveInDate": "2026-05-05",
          "title": "Booking Lease Renewal"
        },
        {
          "tenantCode": "BT-2026-0006",
          "name": "Isha Nair",
          "category": "Booking Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "phone": "+91 9800068955",
          "moveInDate": "2026-05-06",
          "title": "Booking Maintenance Ticket"
        }
      ]
    },
    {
      "name": "BookingLease",
      "plural": "Booking Leases",
      "route": "/booking-leases",
      "icon": "FileSignature",
      "fields": [
        {
          "name": "leaseCode",
          "label": "Booking Lease Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Booking Lease Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Booking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Booking Lease Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "leaseNo",
          "label": "Booking Lease Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "startDate",
          "label": "Booking Start Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "rentAmount",
          "label": "Booking Rent Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Booking Leases",
        "createAction": "Manage Booking Lease",
        "intro": "Booking Management uses booking leases to handle booking operations with domain-specific tracking.",
        "searchPlaceholder": "Search booking leases by code, name, category, owner, or status...",
        "emptyState": "No booking leases have been added yet.",
        "successMessage": "Booking Lease saved successfully.",
        "validationMessage": "Please enter valid booking leases details."
      },
      "seed": [
        {
          "leaseCode": "BL-2026-0001",
          "name": "Aarav Sharma",
          "category": "Booking Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "leaseNo": "BL-2026-0001",
          "startDate": "2026-05-01",
          "rentAmount": 1250,
          "title": "Booking Lease Renewal"
        },
        {
          "leaseCode": "BL-2026-0002",
          "name": "Diya Patel",
          "category": "Booking Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "leaseNo": "BL-2026-0002",
          "startDate": "2026-05-02",
          "rentAmount": 2500,
          "title": "Booking Maintenance Ticket"
        },
        {
          "leaseCode": "BL-2026-0003",
          "name": "Rohan Mehta",
          "category": "Booking Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "leaseNo": "BL-2026-0003",
          "startDate": "2026-05-03",
          "rentAmount": 3750,
          "title": "Booking Visitor Entry"
        },
        {
          "leaseCode": "BL-2026-0004",
          "name": "Ananya Rao",
          "category": "Booking Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "leaseNo": "BL-2026-0004",
          "startDate": "2026-05-04",
          "rentAmount": 5000,
          "title": "Booking Apartment Unit"
        },
        {
          "leaseCode": "BL-2026-0005",
          "name": "Kabir Singh",
          "category": "Booking Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "leaseNo": "BL-2026-0005",
          "startDate": "2026-05-05",
          "rentAmount": 6250,
          "title": "Booking Lease Renewal"
        },
        {
          "leaseCode": "BL-2026-0006",
          "name": "Isha Nair",
          "category": "Booking Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "leaseNo": "BL-2026-0006",
          "startDate": "2026-05-06",
          "rentAmount": 7500,
          "title": "Booking Maintenance Ticket"
        }
      ]
    },
    {
      "name": "BookingMaintenanceTicket",
      "plural": "Booking Maintenance Tickets",
      "route": "/booking-maintenance-tickets",
      "icon": "Wrench",
      "fields": [
        {
          "name": "maintenanceTicketCode",
          "label": "Booking MaintenanceTicket Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Booking MaintenanceTicket Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Booking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Booking MaintenanceTicket Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "ticketNo",
          "label": "Booking Ticket Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "issueType",
          "label": "Booking Issue Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "priority",
          "label": "Booking Priority",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Booking Maintenance Tickets",
        "createAction": "Manage Booking MaintenanceTicket",
        "intro": "Booking Management uses booking maintenance tickets to handle booking operations with domain-specific tracking.",
        "searchPlaceholder": "Search booking maintenance tickets by code, name, category, owner, or status...",
        "emptyState": "No booking maintenance tickets have been added yet.",
        "successMessage": "Booking Maintenance Ticket saved successfully.",
        "validationMessage": "Please enter valid booking maintenance tickets details."
      },
      "seed": [
        {
          "maintenanceTicketCode": "BMT-2026-0001",
          "name": "Aarav Sharma",
          "category": "Booking Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "ticketNo": "BMT-2026-0001",
          "issueType": "Booking Operations",
          "priority": "High",
          "title": "Booking Lease Renewal"
        },
        {
          "maintenanceTicketCode": "BMT-2026-0002",
          "name": "Diya Patel",
          "category": "Booking Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "ticketNo": "BMT-2026-0002",
          "issueType": "Booking Service",
          "priority": "Medium",
          "title": "Booking Maintenance Ticket"
        },
        {
          "maintenanceTicketCode": "BMT-2026-0003",
          "name": "Rohan Mehta",
          "category": "Booking Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "ticketNo": "BMT-2026-0003",
          "issueType": "Booking Review",
          "priority": "Low",
          "title": "Booking Visitor Entry"
        },
        {
          "maintenanceTicketCode": "BMT-2026-0004",
          "name": "Ananya Rao",
          "category": "Booking Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "ticketNo": "BMT-2026-0004",
          "issueType": "Booking Support",
          "priority": "Critical",
          "title": "Booking Apartment Unit"
        },
        {
          "maintenanceTicketCode": "BMT-2026-0005",
          "name": "Kabir Singh",
          "category": "Booking Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "ticketNo": "BMT-2026-0005",
          "issueType": "Booking Operations",
          "priority": "High",
          "title": "Booking Lease Renewal"
        },
        {
          "maintenanceTicketCode": "BMT-2026-0006",
          "name": "Isha Nair",
          "category": "Booking Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "ticketNo": "BMT-2026-0006",
          "issueType": "Booking Service",
          "priority": "Medium",
          "title": "Booking Maintenance Ticket"
        }
      ]
    },
    {
      "name": "BookingUtilityBill",
      "plural": "Booking Utility Bills",
      "route": "/booking-utility-bills",
      "icon": "ReceiptText",
      "fields": [
        {
          "name": "utilityBillCode",
          "label": "Booking UtilityBill Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Booking UtilityBill Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Booking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Booking UtilityBill Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "billNo",
          "label": "Booking Bill Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Booking Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Booking Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Booking Utility Bills",
        "createAction": "Manage Booking UtilityBill",
        "intro": "Booking Management uses booking utility bills to handle booking operations with domain-specific tracking.",
        "searchPlaceholder": "Search booking utility bills by code, name, category, owner, or status...",
        "emptyState": "No booking utility bills have been added yet.",
        "successMessage": "Booking Utility Bill saved successfully.",
        "validationMessage": "Please enter valid booking utility bills details."
      },
      "seed": [
        {
          "utilityBillCode": "BUB-2026-0001",
          "name": "Aarav Sharma",
          "category": "Booking Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "billNo": "BUB-2026-0001",
          "amount": 1250,
          "paymentStatus": "Active",
          "title": "Booking Lease Renewal"
        },
        {
          "utilityBillCode": "BUB-2026-0002",
          "name": "Diya Patel",
          "category": "Booking Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "billNo": "BUB-2026-0002",
          "amount": 2500,
          "paymentStatus": "Pending Review",
          "title": "Booking Maintenance Ticket"
        },
        {
          "utilityBillCode": "BUB-2026-0003",
          "name": "Rohan Mehta",
          "category": "Booking Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "billNo": "BUB-2026-0003",
          "amount": 3750,
          "paymentStatus": "Approved",
          "title": "Booking Visitor Entry"
        },
        {
          "utilityBillCode": "BUB-2026-0004",
          "name": "Ananya Rao",
          "category": "Booking Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "billNo": "BUB-2026-0004",
          "amount": 5000,
          "paymentStatus": "In Progress",
          "title": "Booking Apartment Unit"
        },
        {
          "utilityBillCode": "BUB-2026-0005",
          "name": "Kabir Singh",
          "category": "Booking Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "billNo": "BUB-2026-0005",
          "amount": 6250,
          "paymentStatus": "Closed",
          "title": "Booking Lease Renewal"
        },
        {
          "utilityBillCode": "BUB-2026-0006",
          "name": "Isha Nair",
          "category": "Booking Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "billNo": "BUB-2026-0006",
          "amount": 7500,
          "paymentStatus": "Escalated",
          "title": "Booking Maintenance Ticket"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "AssignTenant",
      "label": "Assign Tenant",
      "description": "Assign Tenant for booking management with clear steps, ownership, and audit-ready status updates.",
      "route": "/booking-workflows/assign-tenant",
      "steps": [
        "Select Property",
        "Verify Tenant",
        "Create Lease",
        "Collect Deposit"
      ],
      "actions": [
        "Select Property",
        "Verify Tenant",
        "Create Lease",
        "Collect Deposit"
      ],
      "serviceMethod": "assignTenant",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "RenewLease",
      "label": "Renew Lease",
      "description": "Renew Lease for booking management with clear steps, ownership, and audit-ready status updates.",
      "route": "/booking-workflows/renew-lease",
      "steps": [
        "Open Lease",
        "Update Terms",
        "Approve Renewal",
        "Notify Tenant"
      ],
      "actions": [
        "Open Lease",
        "Update Terms",
        "Approve Renewal",
        "Notify Tenant"
      ],
      "serviceMethod": "renewLease",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "ResolveComplaint",
      "label": "Resolve Complaint",
      "description": "Resolve Complaint for booking management with clear steps, ownership, and audit-ready status updates.",
      "route": "/booking-workflows/resolve-complaint",
      "steps": [
        "Open Ticket",
        "Assign Staff",
        "Update Work Status",
        "Close Ticket"
      ],
      "actions": [
        "Open Ticket",
        "Assign Staff",
        "Update Work Status",
        "Close Ticket"
      ],
      "serviceMethod": "resolveComplaint",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "property-booking",
    "sidebarTitle": "Booking Management for property & real estate workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "booking-management",
    "displayName": "Booking Management",
    "domain": "property",
    "designTemplateId": "property-split-console",
    "designTemplateName": "Booking Management Split Console",
    "style": "property-major-project",
    "styleDescription": "Booking Management layout with property-workflow visuals and domain-specific controls.",
    "colors": {
      "primary": "#0f766e",
      "accent": "#a16207",
      "background": "#f0fdfa",
      "surface": "#ffffff",
      "muted": "#ccfbf1",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "property-workflow",
    "vectorFamily": "property-booking",
    "illustration": {
      "title": "Booking Management visual",
      "motifs": [
        "Booking Properties",
        "Booking Tenants",
        "Booking Leases",
        "Booking Maintenance Tickets"
      ]
    },
    "sidebarVariant": "split-console",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "split-console"
    }
  },
  "dashboardTitle": "Booking Management Command Center",
  "dashboardIntro": "Booking Management shows booking properties, booking tenants, booking leases, booking maintenance tickets, workflows, alerts, and reports.",
  "workflowPanelTitle": "Booking Management Workflow Board",
  "tableSearchPlaceholder": "Search booking properties, booking tenants, booking leases...",
  "emptyState": "No booking properties found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "Building2",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/booking-properties",
      "label": "Booking Properties",
      "icon": "Building2",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/booking-tenants",
      "label": "Booking Tenants",
      "icon": "Users",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/booking-leases",
      "label": "Booking Leases",
      "icon": "FileSignature",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/booking-maintenance-tickets",
      "label": "Booking Maintenance Tickets",
      "icon": "Wrench",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/booking-utility-bills",
      "label": "Booking Utility Bills",
      "icon": "ReceiptText",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/booking-workflows/assign-tenant",
      "label": "Assign Tenant",
      "icon": "Wrench",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/booking-workflows/renew-lease",
      "label": "Renew Lease",
      "icon": "Wrench",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/booking-workflows/resolve-complaint",
      "label": "Resolve Complaint",
      "icon": "Wrench",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "MapPinned",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:BookingProperty",
      "title": "Total Properties",
      "helper": "count metric from BookingProperty",
      "sourceEntity": "BookingProperty",
      "metric": "count",
      "value": "20"
    },
    {
      "key": "domain:BookingTenant",
      "title": "Active Tenants",
      "helper": "pendingCount metric from BookingTenant",
      "sourceEntity": "BookingTenant",
      "metric": "pendingCount",
      "value": "45"
    },
    {
      "key": "domain:BookingLease",
      "title": "Open Tickets",
      "helper": "sumValue metric from BookingLease",
      "sourceEntity": "BookingLease",
      "metric": "sumValue",
      "value": "12"
    },
    {
      "key": "domain:BookingMaintenanceTicket",
      "title": "Pending Bills",
      "helper": "todayCount metric from BookingMaintenanceTicket",
      "sourceEntity": "BookingMaintenanceTicket",
      "metric": "todayCount",
      "value": "17"
    }
  ],
  "domainModules": [
    {
      "title": "Booking Properties",
      "description": "Booking Properties module with Booking Property Code, Booking Property Name, Booking Category, Property & Real Estate Management Owner.",
      "metric": "23",
      "tone": "blue"
    },
    {
      "title": "Booking Tenants",
      "description": "Booking Tenants module with Booking Tenant Code, Booking Tenant Name, Booking Category, Property & Real Estate Management Owner.",
      "metric": "38",
      "tone": "emerald"
    },
    {
      "title": "Booking Leases",
      "description": "Booking Leases module with Booking Lease Code, Booking Lease Name, Booking Category, Property & Real Estate Management Owner.",
      "metric": "30",
      "tone": "amber"
    },
    {
      "title": "Booking Maintenance Tickets",
      "description": "Booking Maintenance Tickets module with Booking MaintenanceTicket Code, Booking MaintenanceTicket Name, Booking Category, Property & Real Estate Management Owner.",
      "metric": "35",
      "tone": "rose"
    },
    {
      "title": "Booking Utility Bills",
      "description": "Booking Utility Bills module with Booking UtilityBill Code, Booking UtilityBill Name, Booking Category, Property & Real Estate Management Owner.",
      "metric": "39",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Select Property",
    "Verify Tenant",
    "Create Lease",
    "Collect Deposit"
  ],
  "quickActions": [
    "Assign Tenant",
    "Renew Lease",
    "Resolve Complaint"
  ],
  "insightPanels": [
    {
      "title": "Assign Tenant",
      "value": "19",
      "description": "Assign Tenant for booking management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Renew Lease",
      "value": "22",
      "description": "Renew Lease for booking management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Resolve Complaint",
      "value": "13",
      "description": "Resolve Complaint for booking management with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "propertyCode",
      "label": "Booking Property Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Booking Property Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Booking Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Property & Real Estate Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Booking Property Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "propertyCode",
      "label": "Booking Property Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "location",
      "label": "Booking Location",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "propertyType",
      "label": "Booking Property Type",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending",
        "Approved",
        "Closed"
      ]
    }
  ],
  "recordPage": {
    "entityName": "BookingProperty",
    "title": "Booking Properties",
    "route": "/booking-properties",
    "createAction": "Add Booking Property",
    "intro": "Booking Management uses booking properties to handle booking operations with domain-specific tracking.",
    "searchPlaceholder": "Search booking properties by code, name, category, owner, or status...",
    "emptyState": "No booking properties have been added yet.",
    "fields": [
      {
        "name": "propertyCode",
        "label": "Booking Property Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Booking Property Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Booking Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Property & Real Estate Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Booking Property Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "propertyCode",
        "label": "Booking Property Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "location",
        "label": "Booking Location",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "propertyType",
        "label": "Booking Property Type",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      }
    ],
    "columns": [
      {
        "key": "propertyCode",
        "label": "Booking Property Code"
      },
      {
        "key": "name",
        "label": "Booking Property Name"
      },
      {
        "key": "category",
        "label": "Booking Category"
      },
      {
        "key": "ownerName",
        "label": "Property & Real Estate Management Owner"
      },
      {
        "key": "status",
        "label": "Booking Property Status"
      },
      {
        "key": "propertyCode",
        "label": "Booking Property Code"
      },
      {
        "key": "location",
        "label": "Booking Location"
      },
      {
        "key": "propertyType",
        "label": "Booking Property Type"
      }
    ]
  },
  "transactionPage": {
    "entityName": "BookingTenant",
    "title": "Booking Tenants",
    "route": "/booking-tenants",
    "createAction": "Manage Booking Tenant",
    "intro": "Booking Management uses booking tenants to handle booking operations with domain-specific tracking.",
    "searchPlaceholder": "Search booking tenants by code, name, category, owner, or status...",
    "emptyState": "No booking tenants have been added yet.",
    "fields": [
      {
        "name": "tenantCode",
        "label": "Booking Tenant Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Booking Tenant Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Booking Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Property & Real Estate Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Booking Tenant Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "tenantCode",
        "label": "Booking Tenant Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "phone",
        "label": "Booking Phone Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "moveInDate",
        "label": "Booking Move-in Date",
        "type": "date",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "tenantCode",
        "label": "Booking Tenant Code"
      },
      {
        "key": "name",
        "label": "Booking Tenant Name"
      },
      {
        "key": "category",
        "label": "Booking Category"
      },
      {
        "key": "ownerName",
        "label": "Property & Real Estate Management Owner"
      },
      {
        "key": "status",
        "label": "Booking Tenant Status"
      },
      {
        "key": "tenantCode",
        "label": "Booking Tenant Code"
      },
      {
        "key": "phone",
        "label": "Booking Phone Number"
      },
      {
        "key": "moveInDate",
        "label": "Booking Move-in Date"
      }
    ]
  },
  "entityPages": {
    "BookingProperty": {
      "entityName": "BookingProperty",
      "title": "Booking Properties",
      "route": "/booking-properties",
      "createAction": "Add Booking Property",
      "intro": "Booking Management uses booking properties to handle booking operations with domain-specific tracking.",
      "searchPlaceholder": "Search booking properties by code, name, category, owner, or status...",
      "emptyState": "No booking properties have been added yet.",
      "fields": [
        {
          "name": "propertyCode",
          "label": "Booking Property Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Booking Property Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Booking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Booking Property Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "propertyCode",
          "label": "Booking Property Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "location",
          "label": "Booking Location",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "propertyType",
          "label": "Booking Property Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "propertyCode",
          "label": "Booking Property Code"
        },
        {
          "key": "name",
          "label": "Booking Property Name"
        },
        {
          "key": "category",
          "label": "Booking Category"
        },
        {
          "key": "ownerName",
          "label": "Property & Real Estate Management Owner"
        },
        {
          "key": "status",
          "label": "Booking Property Status"
        },
        {
          "key": "propertyCode",
          "label": "Booking Property Code"
        },
        {
          "key": "location",
          "label": "Booking Location"
        },
        {
          "key": "propertyType",
          "label": "Booking Property Type"
        }
      ]
    },
    "BookingTenant": {
      "entityName": "BookingTenant",
      "title": "Booking Tenants",
      "route": "/booking-tenants",
      "createAction": "Manage Booking Tenant",
      "intro": "Booking Management uses booking tenants to handle booking operations with domain-specific tracking.",
      "searchPlaceholder": "Search booking tenants by code, name, category, owner, or status...",
      "emptyState": "No booking tenants have been added yet.",
      "fields": [
        {
          "name": "tenantCode",
          "label": "Booking Tenant Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Booking Tenant Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Booking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Booking Tenant Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "tenantCode",
          "label": "Booking Tenant Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "phone",
          "label": "Booking Phone Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "moveInDate",
          "label": "Booking Move-in Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "tenantCode",
          "label": "Booking Tenant Code"
        },
        {
          "key": "name",
          "label": "Booking Tenant Name"
        },
        {
          "key": "category",
          "label": "Booking Category"
        },
        {
          "key": "ownerName",
          "label": "Property & Real Estate Management Owner"
        },
        {
          "key": "status",
          "label": "Booking Tenant Status"
        },
        {
          "key": "tenantCode",
          "label": "Booking Tenant Code"
        },
        {
          "key": "phone",
          "label": "Booking Phone Number"
        },
        {
          "key": "moveInDate",
          "label": "Booking Move-in Date"
        }
      ]
    },
    "BookingLease": {
      "entityName": "BookingLease",
      "title": "Booking Leases",
      "route": "/booking-leases",
      "createAction": "Manage Booking Lease",
      "intro": "Booking Management uses booking leases to handle booking operations with domain-specific tracking.",
      "searchPlaceholder": "Search booking leases by code, name, category, owner, or status...",
      "emptyState": "No booking leases have been added yet.",
      "fields": [
        {
          "name": "leaseCode",
          "label": "Booking Lease Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Booking Lease Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Booking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Booking Lease Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "leaseNo",
          "label": "Booking Lease Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "startDate",
          "label": "Booking Start Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "rentAmount",
          "label": "Booking Rent Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "leaseCode",
          "label": "Booking Lease Code"
        },
        {
          "key": "name",
          "label": "Booking Lease Name"
        },
        {
          "key": "category",
          "label": "Booking Category"
        },
        {
          "key": "ownerName",
          "label": "Property & Real Estate Management Owner"
        },
        {
          "key": "status",
          "label": "Booking Lease Status"
        },
        {
          "key": "leaseNo",
          "label": "Booking Lease Number"
        },
        {
          "key": "startDate",
          "label": "Booking Start Date"
        },
        {
          "key": "rentAmount",
          "label": "Booking Rent Amount"
        }
      ]
    },
    "BookingMaintenanceTicket": {
      "entityName": "BookingMaintenanceTicket",
      "title": "Booking Maintenance Tickets",
      "route": "/booking-maintenance-tickets",
      "createAction": "Manage Booking MaintenanceTicket",
      "intro": "Booking Management uses booking maintenance tickets to handle booking operations with domain-specific tracking.",
      "searchPlaceholder": "Search booking maintenance tickets by code, name, category, owner, or status...",
      "emptyState": "No booking maintenance tickets have been added yet.",
      "fields": [
        {
          "name": "maintenanceTicketCode",
          "label": "Booking MaintenanceTicket Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Booking MaintenanceTicket Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Booking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Booking MaintenanceTicket Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "ticketNo",
          "label": "Booking Ticket Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "issueType",
          "label": "Booking Issue Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "priority",
          "label": "Booking Priority",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "maintenanceTicketCode",
          "label": "Booking MaintenanceTicket Code"
        },
        {
          "key": "name",
          "label": "Booking MaintenanceTicket Name"
        },
        {
          "key": "category",
          "label": "Booking Category"
        },
        {
          "key": "ownerName",
          "label": "Property & Real Estate Management Owner"
        },
        {
          "key": "status",
          "label": "Booking MaintenanceTicket Status"
        },
        {
          "key": "ticketNo",
          "label": "Booking Ticket Number"
        },
        {
          "key": "issueType",
          "label": "Booking Issue Type"
        },
        {
          "key": "priority",
          "label": "Booking Priority"
        }
      ]
    },
    "BookingUtilityBill": {
      "entityName": "BookingUtilityBill",
      "title": "Booking Utility Bills",
      "route": "/booking-utility-bills",
      "createAction": "Manage Booking UtilityBill",
      "intro": "Booking Management uses booking utility bills to handle booking operations with domain-specific tracking.",
      "searchPlaceholder": "Search booking utility bills by code, name, category, owner, or status...",
      "emptyState": "No booking utility bills have been added yet.",
      "fields": [
        {
          "name": "utilityBillCode",
          "label": "Booking UtilityBill Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Booking UtilityBill Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Booking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Booking UtilityBill Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "billNo",
          "label": "Booking Bill Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Booking Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Booking Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "utilityBillCode",
          "label": "Booking UtilityBill Code"
        },
        {
          "key": "name",
          "label": "Booking UtilityBill Name"
        },
        {
          "key": "category",
          "label": "Booking Category"
        },
        {
          "key": "ownerName",
          "label": "Property & Real Estate Management Owner"
        },
        {
          "key": "status",
          "label": "Booking UtilityBill Status"
        },
        {
          "key": "billNo",
          "label": "Booking Bill Number"
        },
        {
          "key": "amount",
          "label": "Booking Amount"
        },
        {
          "key": "paymentStatus",
          "label": "Booking Payment Status"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready booking management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage booking properties for Booking Management, Track booking tenants and operational ownership, Run assign tenant workflow, Generate booking reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Booking Management domain modelling, Property & Real Estate Management CRUD and dashboard design, Booking workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Booking Management needs a focused system for booking properties, booking tenants, booking leases, booking maintenance tickets, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Booking Management domain modelling",
      "Property & Real Estate Management CRUD and dashboard design",
      "Booking workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  }
};
