# Nexora Voice — WhatsApp Filter Pro Suite (Landing Site)

Official high-converting SaaS landing page for **WhatsApp Filter Pro**, built with Next.js 14 (App Router), Tailwind CSS, and Lucide Icons.

## 🚀 Key Features

1. **Multi-SIM Distributed Auto-Pool:**
   - Link 1 to 50+ WhatsApp accounts simultaneously.
   - Master Auto-Pool mode with intelligent socket auto-rotation.

2. **Background 24/7 Auto-Filtering & Persistent Auto-Save:**
   - Run bulk filters and leave your PC — filtering continues automatically in the background.
   - 100% persistent local database storage with zero data loss.
   - Use your mobile WhatsApp normally without disconnecting.

3. **Country & SIM Network Number Series Generator:**
   - Built-in series generator for Pakistan (Jazz, Telenor, Zong, Ufone), USA, UK, UAE, Saudi Arabia, and international prefixes.

4. **License & Free Trial Booking Form:**
   - Streamlined booking form for Free Trial, 1 Month, and 3 Months licenses.
   - Direct intake of WhatsApp pool quantity, parallel tasks, and Windows PC machine counts.
   - Dispatches structured receipts and email templates to `info.nexoravoice@gmail.com`.
   - 1-Click instant WhatsApp confirmation button to `+92 306 4814886`.

5. **Upcoming Nexora Dialer Preview:**
   - Dedicated preview for upcoming Predictive Auto-Dialer and Manual Softphone Dialer.

## 🛠 Local Setup & Running

```bash
# Install dependencies
npm install

# Run locally in development
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

## 🌐 Deploy on VPS (PM2 + CloudPanel / Nginx)

```bash
# 1. Go to project directory on server
cd /home/nexoravoice/htdocs/nexoravoice.ukdialer.online

# 2. Install and build
npm install
npm run build

# 3. Start or reload with PM2
pm2 restart nexoravoice-site || pm2 start npm --name "nexoravoice-site" -- start
pm2 save
```
