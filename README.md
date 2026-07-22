# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Production environment setup

- Copy `.env.example` to `.env`.
- Do not commit `.env` to version control.
- Store real API keys and database credentials only in server environment variables.
- Rotate any exposed secrets immediately.
- Use HTTPS in production and configure CORS only for your production domain.

## Hosting with GitHub, Vercel, and Render

### 1. Push to GitHub

- Create a new GitHub repository.
- Add your project and push the repo.
- Keep `.env` local only; do not push it.

### 2. Deploy frontend on Vercel

- Connect Vercel to your GitHub repository.
- Set the root directory to the project path if needed.
- Build command: `npm run build`
- Output directory: `dist`
- Environment variables: none needed for the current static skills page.
- Deploy.
- `vercel.json` is already included to configure the build and routing.

### 3. Deploy backend on Render (optional)

Use Render only if you want API/backend support in the future.

- Create a new Web Service on Render.
- Connect it to the same GitHub repository.
- Start command: `npm run server`
- Environment: `node`
- Set environment variables in Render for production:
  - `PORT` (e.g. `5000`)
  - `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
  - `RAZORPAY_KEY_ID`, `RAZORPAY_SECRET_KEY`
  - `PAYPAL_CLIENT_ID`, `PAYPAL_SECRET`
  - `APP_URL` (the Vercel frontend URL)

### 4. Connect frontend to backend

- If you enable backend features later, update any API URLs in the frontend to use your Render service URL instead of `http://localhost:5000`.

### 5. Security checklist

- Do not commit secrets into GitHub.
- Use `.env.example` in the repo to show required keys.
- Configure HTTPS on Vercel and Render.
- Keep CORS restricted to your production domain.
