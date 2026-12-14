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

## Answers

1. Why do we await params in Next.js 16?
   In Next.js 16, `params` is a Promise so that route parameters can support async workloads. You must `await params` to read the slug value before using it in the page component.

2. When does loading.tsx show, and when does error.tsx show?
   `loading.tsx` shows immediately while the project page is loading (including during the 2-second demo delay). `error.tsx` shows when an error occurs while rendering a project page, such as visiting `/projects/broken` which throws an error.

3. Why must error.tsx start with "use client"?
   Error boundaries in Next.js are client components because they need to handle errors and retry logic interactively in the browser, including the reset/retry button that recovers from the error.

## Performance Task – Searchable Projects Page

1. Which of your files are Client Components, and why?
   `app/projects/ProjectSearch.tsx` and `app/projects/[slug]/favorite-button.tsx` are Client Components because they use `useState` and user interaction events (typing in the search box, clicking the favorite button), which only work in the browser.

2. Why is your /projects page not a Client Component?
   `app/projects/page.tsx` is a Server Component because it only reads project data and renders the list — it doesn't use any state, event handlers, or browser APIs, so it can stay on the server for better performance.

3. How does the list get from the server page to the search box?
   The server page imports the `projects` array from `@/lib/projects` and passes it as a prop named `projects` to the `ProjectSearch` client component, which then filters and displays the data.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
