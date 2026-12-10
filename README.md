This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy

The site runs on Cloudflare Workers through the OpenNext adapter, at kronops.com.
It no longer deploys from Vercel, and a push to GitHub does not deploy anything.

```bash
npm run preview   # build and run locally in the real Workers runtime
npm run deploy    # build and deploy (needs Cloudflare credentials)
```

From the AIOS, `bash projects/kronops-portfolio/deploy.sh` builds and deploys with
the credentials in the AIOS `.env`, and keeps the local `.dev.vars` out of production.

The contact form needs two Worker secrets, set once in the Cloudflare dashboard
(Workers & Pages > kronops-portfolio > Settings > Variables and Secrets) or with
`npx wrangler secret put`: `RESEND_API_KEY` and `CONTACT_EMAIL`.
