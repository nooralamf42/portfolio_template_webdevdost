import { SiCanva, SiCss3, SiFramer, SiGreensock, SiHtml5, SiNextdotjs, SiPrisma, SiReact, SiRedux, SiStripe, SiTailwindcss, SiYoutubeshorts, SiYoutubestudio, SiJavascript, SiTypescript, SiNodedotjs } from "react-icons/si";

export const BIO = {
  name: "Noor Alam",
  tagline: "Full Stack Developer",
  website: "webdevdost.com",
  contactUrl: "https://webdevdost.com/contact",
  description: "This portfolio website showcases my work, projects, and services as a web developer. Your privacy matters, and this page explains how your information is handled."
};

export const EXPERIENCES = [
  // import project icons according to your needs 
  {
    company: "Byte Squad Information Technology Co LLC",
    role: "Frontend Engineer",
    date: "Sep 2024 - Present",
    location: "Remote",
    description: "Building frontend solutions and delivering scalable frontend solutions.",
    logo: "yourakshaw-logo.png",
    techStack: [
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss3 },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React.js", icon: SiReact },
      { name: "Motion", icon: SiFramer },
      { name: "GSAP", icon: SiGreensock },
      { name: "Node", icon : SiNodedotjs},
      { name: "Redux", icon: SiRedux },
      { name: "Prisma", icon: SiPrisma },
    ]
  },
  {
    company: "Youtube",
    role: "Content Creator",
    date: "Aug 2019 - Present",
    location: "Remote",
    description: "Building content and delivering scalable content solutions.",
    logo: "codeinn-logo.png",
    techStack: [
      { name: "Shorts", icon: SiYoutubeshorts },
      { name: "Canva", icon: SiCanva },
      { name: "Studio", icon: SiYoutubestudio }
    ]
  },
];

export const PORTFOLIO_PROJECTS : PortfolioProjectType[] = [
   {
    title: 'The Pigeons News',
    description: 'The Pigeons News is a news website where users can read news.',
    techStack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "Motion", icon: SiFramer },
      { name: "Prisma", icon: SiPrisma },

    ],
    liveDemoLink: 'https://www.pigeons.news',
    // image: '/the-electric-verse.webp',
    // you can use image here if you want to show image but make sure to add image in public folder
    // if you want to use video then use video property
    video: '/project-3-video.mp4'
  },
    {
    title: 'Puneet Superstar - WebGame',
    description: 'Puneet Superstar is a web game built using HTML, CSS and Javascript.',
    techStack: [
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss3 },
      { name: "JavaScript", icon: SiJavascript },
    ],
    liveDemoLink: 'https://nooralamf42.github.io/puneet_game/',
    watchDemoLink: 'https://youtu.be/Z4_zOjYneoQ?si=0IIFOF1DabayaVFS',
    // image: 'https://i.natgeofe.com/n/548467d8-c5f1-4551-9f58-6817a8d2c45e/NationalGeographic_2572187_16x9.jpg?w=1200',
    // you can use image here if you want to show image but make sure to add image in public folder
    // if you want to use video then use video property
    video: '/project-4-video.mp4'
  },
  {
    title: 'YourMedia Channel',
    description: 'A landing page for YourMedia Channel.',
    techStack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "Framer", icon: SiFramer },
    ],
    liveDemoLink: 'https://www.yourmedia.channel',
    // image: '/your-media.webp',
    // you can use image here if you want to show image but make sure to add image in public folder
    // if you want to use video then use video property
    video: '/project-1-video.mp4'
  },
  {
    title: 'Completing Internshala Internship Assignment',
    description: 'Completing Internshala internship assignment live coding',
    techStack: [
      { name: "React.js", icon: SiReact },
      { name: "Tailwind", icon: SiTailwindcss },
    ],
    liveDemoLink: 'https://quiz-game-ten-black.vercel.app/',
    watchDemoLink: 'https://www.youtube.com/watch?v=O5wtxv2FV_I',
    // image: '/the-electric-verse.webp',
    // you can use image here if you want to show image but make sure to add image in public folder
    // if you want to use video then use video property
    video: '/project-6-video.mp4'
  },
  {
    title: 'The ElectroFix',
    description: 'The ElectroFix is a landing page where users can book home services.',
    techStack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "Motion", icon: SiFramer },
      { name: "Stripe", icon: SiStripe },
      { name: "Prisma", icon: SiPrisma },

    ],
    liveDemoLink: 'https://www.theelectrofix.com',
    // image: '/the-electric-verse.webp',
    // you can use image here if you want to show image but make sure to add image in public folder
    // if you want to use video then use video property
    video: '/project-2-video.mp4'
  },
  {
    title: 'Scroll Parallax Website',
    description: 'Scroll Parallax Website built using React.js, Tailwind CSS and Motion.',
    techStack: [
      { name: "React.js", icon: SiReact },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "Motion", icon: SiFramer },
    ],
    watchDemoLink: 'https://www.youtube.com/watch?v=1MPmrYVNs5U',
    // image: '/the-electric-verse.webp',
    // you can use image here if you want to show image but make sure to add image in public folder
    // if you want to use video then use video property
    video: '/project-5-video.mp4'
  }
]

type PortfolioProjectType = {
    title: string;
    description: string;
    techStack: {
        name: string;
        icon: any;
    }[];
    liveDemoLink?: string;
    watchDemoLink?: string;
    image?: string;
    video?: string;
}