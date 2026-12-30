# Jaya Naga Sanjay Mamidi — Developer Portfolio

Personal portfolio website built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **EmailJS**.

- **GitHub:** [github.com/Mamidisanjay](https://github.com/Mamidisanjay)
- **LinkedIn:** [linkedin.com/in/jaya-naga-sanjay-mamidi](https://www.linkedin.com/in/jaya-naga-sanjay-mamidi/)
- **Email:** [mjnsanjay@gmail.com](mailto:mjnsanjay@gmail.com)

## Highlights

- **3D Orbital Hero & Editorial Layout:** Studio portrait cutouts, floating glass tesseract cube, nested orbital rings, kinetic tech marquee, and smooth scroll-triggered section transitions.
- **Six Featured Projects (Adaptive Grid):**
  - **AI / ML:** Diffusion-Aware Forgery Detection, Explainable AI for Fruit Quality Decisions
  - **Full Stack:** Platter (AI-first spec-driven workflow), One Stop Cinema (with live demo preview)
  - **Data Engineering:** Transportation Analytics Data Platform (The GoodCabs), Atlikon Sports Bar Lakehouse Platform
- **Role-Specific Resumes (3 PDFs):** Dedicated header dropdown, in-app PDF previewer, and `Ctrl+K` / `⌘K` Command Palette actions for **Full-Stack / Software Engineer**, **AI / ML Engineer**, and **Data Engineer**.
- **Verified Credentials:** SAP Business Data Cloud (`C_BCBDC`), Oracle Cloud Infrastructure 2025 Certified Generative AI Professional (`1Z0-1127-25`), MongoDB Associate Database Administrator, and Full Stack Web Developer – MERN Stack (SmartInternz).
- **Direct Email Delivery:** Contact modal powered by **EmailJS** with validation, honeypot protection, cooldown guard, and `mailto:` fallback.

## Local Development

```bash
npm install
cp .env.example .env.local   # fill in your EmailJS credentials
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev        # Start Next.js dev server
npm run build      # Create production build
npm run start      # Run production server
npm run typecheck  # TypeScript check
npm run lint       # ESLint check
```

## Environment Variables

Configure these in `.env.local` (never commit `.env.local`) or in your deployment dashboard (e.g., Vercel):

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`
- `NEXT_PUBLIC_SITE_URL` *(optional)*

---

> **Attribution Note:** The initial Next.js scaffold/layout structure in this workspace was derived from `github.com/vanshkesarwani/portfolio`, which does not include a license file. Ensure proper permission or licensing before public distribution.
