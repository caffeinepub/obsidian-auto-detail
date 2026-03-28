# Obsidian Auto Detail

## Current State
One-page luxury dark website with Hero, Services, Add-Ons, Memberships, Booking Form, and Footer sections. Form submissions are currently not persisted — they only set a local `submitted` state. Phone number is placeholder (518) 555-0100 and Instagram link is placeholder @obsidianauto.

## Requested Changes (Diff)

### Add
- Backend Motoko actor to store booking form submissions (name, phone, email, address, vehicleType, service, date, time, notes, timestamp)
- Admin panel page (accessible via Internet Identity login) where the owner can view all submissions in a table with all fields
- Authorization component for admin-only access
- Admin link hidden in footer (small "Admin" text link)

### Modify
- Footer phone number: update from placeholder to real number 518-222-1945
- Footer Instagram: update from placeholder to real handle @obsidianautodetail_ linking to https://instagram.com/obsidianautodetail_
- Booking form submit handler: save submission to backend instead of just setting local state

### Remove
- Nothing removed

## Implementation Plan
1. Select `authorization` Caffeine component
2. Generate Motoko backend with submitBooking() and getBookings() (admin-only) APIs
3. Update frontend: fix phone/Instagram, wire form to backend, add Admin panel view with login-gated submissions table
