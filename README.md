# Karuna Amrit Yoga School — Himalayas

Full-stack static-deployable website + WordPress-style Admin Panel + Mobile QR Code Attendance System for **Karuna Amrit Yoga School (In Himalaya)**.

## Key Features
- **Mega Menu & Mobile Off-Canvas Navigation** covering Home, About, Teacher Training (100/200/300/500 Hr), Therapy (Yoga Therapy, Ayurveda 1 Year, Ayur Massage, Trauma-Informed), Hybrid & Online, Specialized (Sound Healing & Yin, Yoga Nidra, Sound Healing & Ashtanga, Nervous System), Retreats, Contact, and Blog (6 articles integrated directly in Mega Menu).
- **Himalayan Training Pages**: Curriculum accordion, daily ashram timeline, batch dates, accommodation tiers, inclusions, FAQs, and WhatsApp booking.
- **Direct WhatsApp Routing**: All inquiries and bookings redirect to `9557961806` (editable in WP Admin).
- **5-Second Developer Info Popup**: Highlights Developer Rahul Kashyap (`https://github.com/rahulkashyap31`, Call/WhatsApp `9557961806`).
- **WordPress-Style Admin Panel (`/#/wp-admin`)**: Default login `admin` / `karuna2026`. Edit every course, blog, page, teacher, WhatsApp number, and settings.
- **Mobile QR Attendance System**:
  - Generate live Class QR codes for students to scan with mobile phones (`/#/attendance-checkin`).
  - Live Mobile/Webcam Camera QR Scanner (`jsqr`) over HTTPS to scan Student QR ID cards.
  - Printable Student QR ID badges + CSV export.

---

## Uploading to GitHub Pages (Two Ways)

### Option A: Automatic GitHub Actions Deploy (Recommended)
1. Create a repository on GitHub (e.g. `karuna-amrit-yoga-school`) and push this project folder to `main` (or `master`):
   ```bash
   git init
   git add .
   git commit -m "Initial Karuna Amrit Yoga School site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. On GitHub, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. The included workflow `.github/workflows/deploy.yml` builds and publishes your site automatically to `https://<your-username>.github.io/<repo-name>/`.

### Option B: Direct `dist/` Folder Upload (No CLI Needed)
1. Run `npm run build` locally — the ready-to-upload static bundle is inside `dist/` (already includes `.nojekyll`, `404.html`, `site-config.json`, `images/`, and `assets/`).
2. Upload the **contents of `dist/`** directly to a GitHub repo branch and enable **Settings → Pages → Deploy from a branch**.

---

## Enabling Shared Multi-Device Database on GitHub Pages
Out of the box, the site uses **IndexedDB** in each browser with zero configuration. To make Admin edits and Mobile QR Attendance sync live across all devices/phones on GitHub Pages:
1. Create a free project at [Supabase](https://supabase.com) and run `supabase/schema.sql` in its SQL Editor.
2. Add your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` either:
   - In GitHub Repo **Settings → Secrets and variables → Actions → Variables** (picked up automatically by `.github/workflows/deploy.yml`), **OR**
   - Inside **WP Admin (`/#/wp-admin`) → Settings & DB** → click **Push Local → Supabase** and optionally **Download `site-config.json`** into `public/` (or root of your GitHub Pages upload).
