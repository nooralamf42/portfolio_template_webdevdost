import type { Metadata } from 'next'


import { Toaster } from "@/components/ui/sonner"
import { Cal_Sans, Montserrat } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'

const calSans = Cal_Sans({
  variable: '--font-cal-sans',
  subsets: ['latin'],
  weight: ['400'],
})

const montserrat = Montserrat({
  variable: '--font-montserrat',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
})

export const metadata: Metadata = {
  title: 'Noor | Front-End Engineer & Content Creator',
  description:
    'I’m Noor, a front-end developer passionate about creating stunning, responsive, and scalable web apps using React, Next.js, and Tailwind CSS. I also share coding tutorials and projects on YouTube as @webdevdost.',
  keywords: [
    'Noor Alam',
    'Front-End Developer',
    'Web Developer Portfolio',
    'React Developer',
    'Next.js Developer',
    'Tailwind CSS',
    'JavaScript',
    'WebDevDost',
    'Frontend Engineer',
    'YouTube Content Creator',
    'Modern Web Design',
    'Responsive Websites',
  ],
  authors: [{ name: 'Noor Alam', url: 'https://webdevdost.com' }],
  creator: 'Noor Alam',
  publisher: 'Noor Alam',
  metadataBase: new URL('https://webdevdost.com'), // change to your actual domain
  alternates: {
    canonical: 'https://webdevdost.com',
  },
  openGraph: {
    title: 'Noor | Front-End Engineer & Content Creator',
    description:
      'Building modern, high-performance web experiences with React, Next.js, and Tailwind CSS. Also creating front-end content on YouTube @webdevdost.',
    url: 'https://yourdomain.com',
    siteName: 'Noor Portfolio',
    images: [
      {
        url: 'https://webdevdost.com/webdevdost.webp', // 🖼️ replace with your image URL
        width: 1200,
        height: 630,
        alt: 'Noor - Front-End Engineer & Content Creator',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Noor | Front-End Engineer & Content Creator',
    description:
      'Front-end developer crafting sleek web experiences using React, Next.js & Tailwind CSS. Creating educational content on YouTube @webdevdost.',
    images: ['https://webdevdost.com/webdevdost.webp'],
    creator: '@webdevdost',
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
      <html lang="en">
        <body className={`${montserrat.variable} ${calSans.variable} scroll-smooth antialiased font-montserrat pt-20 overflow-x-hidden`}>
          <Header />
          {children}
          <Toaster />
        </body>
      </html>
  )
}