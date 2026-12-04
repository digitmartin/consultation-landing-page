# Digital Martin landing page

## Local setup

1. Open a terminal in this folder.
2. Run `npm install`.
3. Run `npm run dev` and open `http://localhost:3000`.

## Deploy to Vercel

1. Push this folder to a Git repository.
2. Import that repository in Vercel.
3. Keep the detected Next.js settings and deploy.

## Email notifications

The consultation form sends an email to both the business and the person submitting the form only after the subscriber has been stored in the configured Flodesk segment. Configure these environment variables locally in `.env.local` and in your deployment provider (for example, Vercel): `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `BUSINESS_EMAIL`, `EMAIL_FROM`, `FLODESK_API_KEY`, and `FLODESK_SEGMENT_ID`. Copy `.env.example` as the starting point.

For Gmail SMTP, turn on 2-Step Verification and create a Google App Password. Use that 16-character app password for `SMTP_PASS`; Gmail will not accept your normal account password. Set `BUSINESS_EMAIL` to the Gmail inbox that should receive new consultation requests and set `EMAIL_FROM` to that same Gmail address.

After deployment, submit a test request using an email address you can access. The form shows an error and stays on the page if the subscriber cannot be added to the configured Flodesk segment or either message cannot be sent, rather than falsely showing the thank-you page.
