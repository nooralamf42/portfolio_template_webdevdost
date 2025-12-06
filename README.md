# Modern Portfolio Template

A clean, modern, and high-performance portfolio template built with Next.js 15, React 19, Tailwind CSS v4, and Framer Motion. This template is designed to be easily customizable and deployable.

## 🚀 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Database (Optional)**: [Prisma](https://www.prisma.io/) (configured but optional for static use)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)

## 📂 Project Structure

This project is structured for easy customization. The core content is separated from the code logic.

- `data.ts`: **The contents of your portfolio.** This is the main file you will edit.
- `app/`: Contains the pages and layout (Next.js App Router).
- `components/`: Reusable UI components.
- `public/`: Static assets like images and videos.

## 🛠️ Getting Started

First, install the dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

Then, run the development server:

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

## 📝 Customization Guide

### 1. Update Personal Info & Content
Open `data.ts` in the root directory. This file contains all your personal information, experience, and projects.

**Bio Section:**
Update the `BIO` constant with your name, tagline, website, etc.
```typescript
export const BIO = {
  name: "Your Name",
  tagline: "Full Stack Developer",
  // ...
};
```

**Experience Section:**
Update the `EXPERIENCES` array. You can import icons from `react-icons` to represent different tech stacks.
```typescript
export const EXPERIENCES = [
  {
    company: "Company Name",
    role: "Your Role",
    // ...
    techStack: [
      { name: "Next.js", icon: SiNextdotjs },
      // ...
    ]
  },
  // ...
];
```

**Projects Section:**
Update the `PORTFOLIO_PROJECTS` array.
- **Images vs Videos**: You can provide either an `image` path or a `video` path for the project preview.
    - Place your images/videos in the `public/` folder.
    - Reference them like `/my-project-image.png` or `/my-project-video.mp4`.

```typescript
export const PORTFOLIO_PROJECTS = [
  {
    title: 'Project Title',
    description: 'Description...',
    techStack: [...],
    liveDemoLink: 'https://...',
    // Use either video or image
    video: '/project-video.mp4',
    // image: '/project-image.png'
  },
  // ...
]
```

### 2. Update Assets
Place your personal logo, project screenshots, and demo videos in the `public/` directory.

## ☁️ Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

1. Push your code to a GitHub repository.
2. Go to Vercel and import your project.
3. Deploy!

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
