# Deploying to Vercel

1. Push the `refine-ui` branch (or your chosen release branch) to GitHub.
2. In Vercel, choose **Add New → Project**, import the repository, and set the project root to `james-portfolio` if the repository contains the parent workspace.
3. Select the **Vite** framework preset, Node.js **22.x** (22.12 or newer), build command `npm run build`, and output directory `dist`.
4. No environment variables are needed for the portfolio shell. To enable online client feedback, configure the Supabase values documented in README.md.
5. Deploy. Vercel preview deployments are created for branch pushes and pull requests. Promote the production branch when the preview checks are complete.
6. For a custom domain, add it under **Project → Settings → Domains** and apply the DNS records Vercel provides at your registrar. Allow DNS to propagate, then confirm Vercel reports the domain as valid and HTTPS-enabled.

`vercel.json` rewrites app routes to the SPA entry point and sets long-lived caching for fingerprinted assets while keeping the service worker and manifest revalidatable. To roll back, open **Deployments**, select the previous successful deployment, and choose **Promote to Production**.

## Post-deploy checks

- Open `/projects`, `/project/gwenbooks`, `/skills`, `/experience`, `/contact`, and `/playground` directly, then refresh each deep link.
- Test PWA installation on Android and the available iOS add-to-home-screen flow.
- Run Lighthouse for mobile performance, accessibility, best practices, and SEO.
- Check Open Graph previews using the actual deployed URL. Canonical metadata remains unset until a real domain is chosen.
- Check theme and palette persistence after refresh and in a new browser session.
- If desired, install screenshot tooling with `npx playwright install chromium`, run `npm run capture:screenshots`, review the results, and commit the generated files in `public/shots`.
- To update the portfolio, edit `src/data/content.ts`, commit, and push; Vercel will create a deployment automatically.
