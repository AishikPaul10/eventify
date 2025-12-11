---
description: Deploy the Eventify application to Netlify
---

# Deploy to Netlify

Since your project is already configured with `netlify.toml`, deploying to Netlify is recommended.

## Option 1: Manual Deployment (Drag & Drop)
This is the simplest method for quick testing.

1. Build the project locally:
   ```powershell
   npm run build
   ```
   // turbo
2. Verify the `dist` folder exists.
3. Open [Netlify Drop](https://app.netlify.com/drop) in your browser.
4. Drag and drop the `dist` folder onto the page.
5. Your site will be live immediately!

## Option 2: Continuous Deployment (Git)
This is the recommended method for production.

1. Push your code to a Git provider (GitHub, GitLab, or Bitbucket).
2. Log in to your [Netlify account](https://app.netlify.com/).
3. Click "Add new site" > "Import an existing project".
4. Connect your Git provider and select the `eventify` repository.
5. Verify the build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. Click "Deploy site".
