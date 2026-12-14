# COLD MAKE: Supabase + Admin Panel Setup (Hinglish)

Website ab poori dynamic hai. Content Supabase me rehta hai aur `/admin` se edit hota hai.
Supabase connect na ho to website purane static content se chalti rahegi (kuch toot'ta nahi).

## Aapko ye karna hai (one time, ~15 min)

### 1. Supabase project banao
1. https://supabase.com par free account -> **New project** (region: Mumbai / Singapore).
2. Database password save kar lo.

### 2. Database tables banao
1. Supabase -> **SQL Editor -> New query**.
2. `supabase/schema.sql` ka poora content paste karke **Run**.
3. Naya query: `supabase/seed.sql` paste karke **Run** (maujooda website ka poora content load ho jayega).

### 3. Admin user banao
1. **Authentication -> Users -> Add user -> Create new user**: apna email + strong password, "Auto Confirm User" ON.
2. **Authentication -> Sign In / Providers**: "Allow new users to sign up" **OFF** kar do.
3. SQL Editor me run karo (apna email likho):
   ```sql
   insert into public.admin_emails (email) values ('your-email@example.com');
   ```
   Sirf is list ke emails admin panel se edit kar sakte hain.

### 4. Keys .env.local me daalo
Supabase -> **Project Settings -> API** se copy karo. Project folder me `.env.local` file banao:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...   (anon public key)
```
`service_role` key kabhi mat daalna.

### 5. Run karo
```
npm install
npm run dev
```
- Website: http://localhost:3000
- Admin: http://localhost:3000/admin (login karo)

### 6. Deploy (Vercel)
1. Code GitHub par push karo, Vercel me import karo.
2. Vercel -> Settings -> Environment Variables me wahi 2 keys daalo -> Deploy.
3. Admin panel me **Business info -> Website URL** me apna real domain likho (SEO/sitemap ke liye).

## Admin panel me kya kya edit hota hai
- **Content**: Services (har ek ka apna page), Industries, Projects, Gallery (bulk upload), FAQs, Testimonials. Add / edit / delete / hide / order badlo.
- **Site**: Phone, email, WhatsApp, logo, menu, footer, SEO.
- **Home page**: Hero banner, About, Why choose us, Highlights, CTA, section headings, process steps.
- **Pages**: About, Services, Industries, Projects, Gallery, FAQ, Contact, Privacy, Terms (text + SEO).
- **Enquiries**: contact form ke saare enquiries, status (new/contacted/closed), notes, CSV export.
- **Media library**: images upload/copy URL/delete.
Save karte hi website par change dikhta hai.

## Dhyan rakhne wali baatein
- Testimonials abhi "sample" hain. Asli reviews daalo aur "sample" tick hatao.
- Enquiry email notification abhi nahi hai: enquiries admin panel me aate hain. Email chahiye to Supabase Database Webhook + Resend/Zapier se jod sakte ho.
- Service/Industry ka slug badloge to purana URL toot jayega.
- Service detail page ke fixed headings ("What We Offer", "Key Benefits" etc.) template me hain; unke neeche ka sara content editable hai.
- Purani images `public/images/` me hi hain. Nayi images admin se upload karo (Supabase Storage me jaati hain).
- Privacy Policy me ab likha hai ki enquiries store hote hain. Apne hisaab se review karwa lo.
