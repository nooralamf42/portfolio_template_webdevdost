'use client'

import { PORTFOLIO_PROJECTS } from '@/data'
import Image from 'next/image'
import React, { useRef } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform, } from 'motion/react'
import { BlurFade } from '@/components/magicui/blur-fade'
import Link from 'next/link'
import { RainbowButton } from '@/components/magicui/rainbow-button'
import { SiYoutube } from 'react-icons/si'

const ProjectCards = () => {
  return (
    <div className='space-y-20'>
      {
        PORTFOLIO_PROJECTS.map((project, idx) => (
          <ProjectCard key={idx} idx={idx} project={project} />
        ))
      }
    </div>
  )
}

const ProjectCard = ({ idx, project }: { idx: number; project: typeof PORTFOLIO_PROJECTS[0] }) => {
  const cardRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ["start end", "end start"] })
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    console.log(latest)
  });
  const cardWidth = useTransform(scrollYProgress, [0, .45, .55, 1], ['0%', '100%', '100%', '0%'])
  return (

    <div className='relative min-h-[100vh]' ref={cardRef}>
      <div className="sticky md:top-20 top-30 left-0 right-0 ">
      <div className="mb-10">

        <div className="flex gap-8 ">
          <BlurFade inView delay={.25}>
          <p className='text-7xl font-bold font-cal-sans italic'>{idx + 1}.</p>
          </BlurFade>
          <div>
            <BlurFade inView delay={.44}>
              <h3 className='heading-sm font-bold'>{project?.title || ""}</h3>
            </BlurFade>
            <BlurFade inView delay={.65}>
              <p className='text-lg mb-5 text-neutral-600'>{project?.description || ""}</p>
            </BlurFade>
          </div>
        </div>

        <div className="text-gray-600 flex gap-1 items-center">
          {project?.techStack.map((tech, idx) => (
            <BlurFade inView delay={.85 + idx * .15} key={idx}>
            <div className="text-gray-600 rounded-full shadow-xl px-2 border cursor-pointer py-1 flex items-center  gap-1 flex-row-reverse group overflow-hidden"><span className="w-0 translate-x-2 group-hover:w-[90px] group-active:w-[90px] group-focus:w-[90px] transition-all duration-300">{tech.name}</span><tech.icon className="size-5 translate-x-0.5" /></div>
            </BlurFade>
          ))}
        </div>
        <BlurFade inView delay={1.2}>
        <div className="flex justify-start mt-4 gap-4">
         {
          project?.liveDemoLink && (
            <Link href={project.liveDemoLink} target="_blank">
              <RainbowButton className=" ">Live Demo</RainbowButton>
            </Link>
          )
         }
          {
            project?.watchDemoLink && (
              <Link className='flex gap-2 border group items-center px-2 hover:shadow-xl shadow-lg border rounded-lg font-semibold' href={project.watchDemoLink} target="_blank">
                <span className='group-hover:text-red-500 duration-200'>Watch Tutorial</span> <SiYoutube className='size-7 text-red-500'/>
              </Link>
            )
          }
        </div>
        </BlurFade>
      </div>
      <div className={``} >
        <BlurFade inView>
        <div className="relative ">
          {
            project?.video ? (
              <motion.video className='right-0 sm:top-0 absolute rounded-xl border'
            initial={{ width: 0 }}
            style={{ width: cardWidth }}
            src={project?.video || ""} autoPlay loop muted />
            ) : (
              <motion.div className='right-0 sm:top-0 absolute rounded-xl border overflow-hidden h-full bg-white'
              initial={{ width: 0 }}
              style={{ width: cardWidth }}>
                <Image src={project?.image || ""} alt={project?.title || ""} width={1920} height={1080} className='object-cover w-full h-full' />
              </motion.div>
            )
          }
          <Image src='/dots-bg.png' alt={project?.title || ""} width={1920} height={1080} className='object-contain w-full h-full' />
        </div>
        </BlurFade>
      </div>
      </div>
    </div>
  )
}

export default ProjectCards
