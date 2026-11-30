# 🚀 CI/CD Beginner's Guide for WishCat

Welcome! If you have never built or used a **CI/CD pipeline** before, this guide will explain everything step-by-step in plain English and show you how to use it with your GitHub repository and hosting platform.

---

## 1. What is CI/CD?

Imagine you run a bakery:
- **Without CI/CD**: You bake a cake, put it in a box, drive it to a customer yourself, and hope you didn't forget sugar. If someone changes the recipe, you won't know until customers complain.
- **With CI/CD**:
  - **CI (Continuous Integration)** is an automated quality-control inspector in your kitchen. Every time you touch the recipe, the inspector instantly bakes a test slice, checks ingredients, and tests for errors.
  - **CD (Continuous Delivery / Deployment)** is an automated delivery drone. As soon as the cake passes quality inspection, the drone automatically delivers it to your live storefront without you lifting a finger.

```mermaid
flowchart LR
    A["💻 Developer\n(git push origin master)"] --> B["🤖 GitHub Actions (CI)\n• Check out code\n• Install dependencies\n• Run ESLint\n• TypeScript typecheck\n• Next.js test build"]
    B -->|Passes ✅| C["☁️ Vercel (CD)\nAutomatic Deployment\nto live URL"]
    B -->|Fails ❌| D["⚠️ Alert & Block\nFix bugs before users see them!"]
    C --> E["🎉 Live App (WishCat)"]
```

---

## 2. Anatomy of Your GitHub Actions Workflow

We created your workflow file at [`.github/workflows/ci.yml`](file:///c:/Users/Administrator/OneDrive/Desktop/Cat-Gamee/.github/workflows/ci.yml). Let's see what each section means:

```yaml
name: CI Pipeline

# When does this robot wake up?
on:
  push:
    branches: [ master, main ]     # When you push code directly to master
  pull_request:
    branches: [ master, main ]     # When a Pull Request is opened or updated
```

### The Job & Runner
```yaml
jobs:
  verify:
    name: Lint, Typecheck & Build
    runs-on: ubuntu-latest         # Spawns a fresh, clean cloud Linux machine
```

### The Steps
1. **`actions/checkout@v4`**: Downloads your repository files into the Linux machine.
2. **`actions/setup-node@v4`**: Installs Node.js version 22 and sets up caching so future runs are fast.
3. **`npm ci || npm install --legacy-peer-deps`**: Installs your packages using `package-lock.json` (with fallback if lockfile resolution differs across OSes).
4. **`npm run lint`**: Runs ESLint to check for code style, bad practices, and broken links.
5. **`npm run typecheck`**: Runs `next typegen && tsc --noEmit` to generate Next.js route types and guarantee zero type errors.
6. **`npm run build`**: Runs Next.js production build to verify that pages, routes, CSS, and fonts bundle without any errors.

---

## 3. How to Connect CD (Vercel Deployment)

Because WishCat is a **Next.js** application, the easiest, most reliable, and standard way to enable Continuous Deployment is through **Vercel** (the creators of Next.js).

### Step 1: Sign into Vercel
1. Go to [vercel.com](https://vercel.com) and click **Sign Up** or **Log In**.
2. Choose **Continue with GitHub** (sign in with the account owning `Dissu33/WishCat`).

### Step 2: Import Your Repository
1. On your Vercel dashboard, click **"Add New..."** → **"Project"**.
2. Find `Dissu33/WishCat` in the list and click **"Import"**.

### Step 3: Add Your Environment Variables
Before clicking Deploy, expand the **"Environment Variables"** section and add the keys from your `.env.example`:

| Key | Value Description |
|---|---|
| `NEXT_PUBLIC_APP_URL` | Your production URL (e.g., `https://wishcat.vercel.app`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL (e.g., `https://xyz.supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous public key |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Your Supabase publishable key (optional alternative to anon key) |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase service role secret key (optional, for admin/server ops) |
| `CRON_SECRET` | A secret string for your cleanup cron job |

### Step 4: Click "Deploy"
Vercel will build and deploy your app. You will get a live URL (like `https://wishcat.vercel.app`) within 1-2 minutes!

---

## 4. The Daily Developer Workflow

Now that your CI/CD is active:

1. **Making changes on a branch**:
   ```bash
   git checkout -b feature/new-cat-animation
   # edit files...
   git add .
   git commit -m "feat: add dancing cat animation"
   git push origin feature/new-cat-animation
   ```
2. **Open a Pull Request on GitHub**:
   - GitHub Actions will start automatically and run CI.
   - You will see a yellow circle `🟡` next to the PR while it's testing.
   - If tests pass, it turns into a green checkmark `✅`.
   - Vercel automatically posts a **Preview URL** comment in the PR so you can test the live site before merging!
3. **Merging to `master`**:
   - Click "Merge Pull Request".
   - Vercel instantly deploys the changes to your production URL!

---

## 5. How to Check and Debug CI Failures

If you ever see a red `❌` in GitHub:
1. Go to your repository on GitHub: [github.com/Dissu33/WishCat](https://github.com/Dissu33/WishCat).
2. Click on the **"Actions"** tab at the top.
3. Click on the failed workflow run (it will have a red icon).
4. Click on the **"verify"** job to expand each step.
5. Look at which step failed (e.g., `Run ESLint` or `Run TypeScript type check`).
6. Run that exact command locally in your terminal to reproduce and fix it:
   ```bash
   npm run lint
   npm run typecheck
   ```
7. Commit and push your fix:
   ```bash
   git add .
   git commit -m "fix: resolve lint error"
   git push origin master
   ```
   GitHub Actions will automatically re-run and turn green!
