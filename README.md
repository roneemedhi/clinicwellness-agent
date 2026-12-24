# Clinic & Wellness FrontDesk Agent

Answers service and timing questions, triages urgency safely, and books confirmed appointments with reminders.

🚀 **Live Interactive Demo:** [Launch App](https://clinicwellness.productbyronee.me/)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

- Proposed repo: `roneemedhi/clinicwellness-agent` (not created yet)
- Buyer: Clinics, wellness, physio, dermatology and aesthetic practices
- Pricing: ₹12,999 / 30-day pilot, then ₹16,999/mo
- Kill criteria: Kill if 30 practice-owner conversations yield fewer than 2 paid pilots, or no-show rate does not improve within 30 days.
- Status: local simulated demo, enquiry-only, no payments, no live messaging, no hardcoded password. Bookings and enquiries save to browser localStorage only; admin inbox exports JSON and CSV.

## Run locally
`npm run serve` then open http://localhost:8812

## Test
`npm test`

## Publish (only after Ronee approval)
Create public repo `roneemedhi/clinicwellness-agent`, push this folder, deploy Cloudflare Workers static assets with the included `wrangler.jsonc` (custom domain `clinicwellness.productbyronee.me`, workers_dev true), verify title, footer, demo, booking and `/health.json` in a fresh tab. Note Cloudflare Pages soft project limit, Workers route preferred.

© Ronee Medhi · [productbyronee.me](https://productbyronee.me) · [LinkedIn](https://www.linkedin.com/in/roneemedhi)
