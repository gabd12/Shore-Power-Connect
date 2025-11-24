# Deployment Guide

## 1. Build the Application
Before deploying, you need to create a production build of your application. This optimizes the code and assets for performance.

```bash
npm run build
```

This command will create a `dist` folder in your project directory containing all the static files needed for deployment.

## 2. Deployment Options

### Option A: Netlify (Recommended for easiest setup)
1. Go to [Netlify](https://www.netlify.com/) and sign up/log in.
2. Drag and drop the `dist` folder onto the Netlify dashboard.
3. Your site will be live instantly!

### Option B: Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project directory.
3. Follow the prompts (accept defaults).

### Option C: GitHub Pages
1. Update `vite.config.js` to set the base URL:
   ```js
   export default defineConfig({
     base: '/your-repo-name/',
     plugins: [react()],
   })
   ```
2. Push your code to a GitHub repository.
3. Configure GitHub Pages in the repository settings to serve from the `dist` folder (requires a workflow) or use the `gh-pages` package.

## 3. Preview Locally
To test the production build locally before deploying:

```bash
npm run preview
```
