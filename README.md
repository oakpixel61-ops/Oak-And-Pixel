# Oak & Pixel

Responsive creative-studio website with a Vercel serverless API, Neon Postgres inquiry storage, and a password-protected studio inbox.

## Run locally

Install Node.js 20 or later, then run `npm install`. Create a `.env` file using `.env.example` as a guide, run the SQL in `schema.sql` once in your Neon SQL Editor, and start the Vercel development server with `npm run dev`.

Do not open `index.html` directly or use a static-only preview such as VS Code Live Server to test submissions. Those do not run the `/api/contact` function. GitHub Pages is also static-only; deploy the project to Vercel or use `npm run dev` locally.

## Deploy with GitHub and Vercel

1. Push this project to a GitHub repository and import that repository into Vercel.
2. Create a Neon Postgres database and run [`schema.sql`](./schema.sql) once in its SQL Editor.
3. In Vercel project settings, add `DATABASE_URL` using the Neon pooled connection string, `ADMIN_PASSWORD` using a unique password with at least 16 characters, and `ADMIN_SESSION_SECRET` using at least 32 random characters. Set all three for each environment where you want the API to work.
4. Redeploy after setting the environment variables. The public inquiry form is stored in the database; open `/admin.html` on the deployed site to sign in, review up to the latest 100 inquiries, and update their status. The inbox does not send email notifications.

Do not commit `.env` files or put database credentials, admin passwords, or session secrets in frontend code. The admin session is an eight-hour, signed, HttpOnly, Secure cookie.

## Stock media

The local photos are from [Unsplash](https://unsplash.com/license), and the local motion clip is from [Pexels](https://www.pexels.com/license/). The portfolio entries are clearly marked concept projects rather than client case studies.
