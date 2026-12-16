# Mohini Creation — Product & Content Architecture

Mohini Creation ("Creation By Mohini", `@mohini_creation15`) is a custom Indian designer tailoring and boutique showcase web application.

## Core User Flows

- **Browse & Inspect Creations (`/` and `/gallery`)**: Visitors browse featured lookbook imagery, 3D video highlights, Instagram reels/posts, and category-filtered designs (`Suits & Kurtis`, `Blouses`, `Lehengas`, `Bridal`, `Kids Wear`), then inspect full details and styling highlights in an accessible lightbox modal.
- **Explore Services & Measurements (`/services`, `/measurements`, `/about`, `/contact`)**: Visitors review bespoke tailoring categories, step-by-step ordering flow, and measurement instructions tailored to custom stitching.
- **WhatsApp Order Enquiry (`/enquiry`)**: Visitors select an outfit category or pre-filled design reference, enter their measurements/fabric readiness preferences, and generate a validated, prefilled WhatsApp message via `whatsappLink(enquiryMessage(enquiry))`. Enquiries are not persisted to a backend database.

## Single Source of Truth

All editable business metadata, image/video media URLs, gallery items, services, measurement items, and order steps reside in `src/content/site.ts`.
