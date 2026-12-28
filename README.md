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

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Sample data for local development

`node prisma/seed.js` erases every record and writes sample data. It runs only against a database on your own
computer, and needs these variables. Passwords must have at least 12 characters. Never commit them.

- `SEED_OWNER_EMAIL`
- `SEED_OWNER_PASSWORD`
- `SEED_CLIENT_PASSWORD`

## Contact form

Enquiries are emailed through [Resend](https://resend.com) and are not stored. Set these in Vercel:

- `RESEND_API_KEY` (required): a key with "Sending access" only. Never commit it.
- `CONTACT_FROM_EMAIL` (optional): set it after verifying buildwithssp.com in Resend, such as
  `BuildWithSSP <hello@buildwithssp.com>`. Until then Resend delivers only to the email address of its own account,
  so that account must use the address in `src/lib/send-enquiry.ts`.

## Accounts

All sign-in and sign-up is off, and the accounts and projects stay in the database. To turn them back on, set
`CLIENT_PORTAL_ENABLED=true`, deploy again, and update the cookie section of the privacy notice.
