# Sitexe Agency Website

> Status: working marketing-site implementation.

A high-motion, cyber-inspired website for a Polish web and mobile development agency. The project combines a strong visual system with a functional server-side contact endpoint.

## Highlights

- responsive Next.js App Router site
- animated hero, sections and navigation
- Three.js/react-three-fiber visual effects
- accessible contact form with server-side email delivery
- service, technology, process and portfolio sections
- privacy-policy route and responsive mobile navigation

## Stack

Next.js 16, React 19, TypeScript, Tailwind CSS, Motion, Three.js, React Three Fiber, Lenis, React Hook Form, Zod and Nodemailer.

## Run locally

```bash
npm ci
npm run dev
```

The contact endpoint requires:

```dotenv
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
CONTACT_EMAIL=
```

## Verification

`npm run lint` and `npm run build` pass on the current source, and `npm audit --omit=dev` reports no production dependency vulnerabilities. Configure rate limiting and production mail-service monitoring before deployment.
