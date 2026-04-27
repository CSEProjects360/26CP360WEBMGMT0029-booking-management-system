export type ThemeConfig = {
  projectName: string;
  displayName: string;
  domain: string;
  designTemplateId?: string;
  designTemplateName?: string;
  style: string;
  styleDescription?: string;
  colors: Record<string, string>;
  radius: string;
  density: string;
  vector: string;
  vectorFamily?: string;
  illustration?: {
    title: string;
    motifs: string[];
  };
  sidebarVariant: string;
  cardStyle: string;
  layout?: Record<string, string>;
};

export const themeConfig: ThemeConfig = {
  "projectName": "booking-management-system",
  "displayName": "Booking Management",
  "domain": "property-booking",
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
};
