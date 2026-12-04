# Coming Soon Landing Page (Next.js)

Countdown timer + email signup wala coming soon page. Next.js 14 (App Router), koi extra library nahi.

## Chalane ka tareeka

```bash
npm install
npm run dev
```

Browser mein kholo: http://localhost:3000

## Design

Page ek popup card ki tarah dikhta hai (gradient background ke upar). X dabane ya Esc dabane par popup band hota hai aur neeche "Get notified" button aata hai jo dobara kholta hai.

## Content badalna

Sab kuch `lib/config.js` mein hai: brand name, headline, launch date, social links, contact email.

Launch date format: `2027-01-15T10:00:00+05:30`

## Emails kahan save honge

`app/api/subscribe/route.js` abhi emails ko server log mein print karta hai.
Asli use ke liye `.env.local` banao (`.env.example` dekho) aur `WEBHOOK_URL` daalo
(Zapier / Make / Google Sheets Apps Script), ya route mein apna database/Mailchimp lagao.

## Deploy

- Vercel: project GitHub par push karo, Vercel par import karo. Bas.
- Khud ke server par: `npm run build && npm start`

## Design badalna

Colors aur fonts `app/globals.css` ke upar `:root` mein hain.
