import React from 'react'
import { BlurFade } from '../magicui/blur-fade'
import { EXPERIENCES } from '@/data'

const ExperienceSection = () => {
    return (
        <section className='my-container py-20 md:my-20' id='experience'>
            <BlurFade delay={.25 * 3}>
                <h2 className="heading-sm text-center mb-10">Worked at reputed firms</h2>
                <div className="grid grid-cols-1 gap-6 ">
                    {
                        EXPERIENCES.map((experience, idx) => (
                            <div key={idx}>
                                <BlurFade inView delay={.25 * idx}>
                                    <div className={`flex justify-between items-baseline md:gap-8 gap-4 border-b pb-4 ${idx == EXPERIENCES.length - 1 ? 'border-b-0' : ''}`}>
                                        <div className=''>
                                            <h2 className="text-lg mb-2 font-semibold">{experience.company}</h2>
                                            <p className="text-gray-900">
                                                {experience.role}
                                            </p>
                                            <p className="text-gray-600 mb-3 max-sm:text-sm">
                                                {experience.description}
                                            </p>
                                            <div className="text-gray-600 flex gap-x-1 gap-y-2 items-center flex-wrap">
                                                {experience.techStack.map((tech, idx) => (
                                                    <div key={idx} className="text-gray-600 rounded-full shadow-xl px-2 border cursor-pointer py-1 flex items-center  gap-1 flex-row-reverse group overflow-hidden"><span className="w-0 translate-x-2 group-hover:w-[90px] group-active:w-[90px] group-focus:w-[90px] transition-all duration-300">{tech.name}</span><tech.icon className="size-5 translate-x-0.5" /></div>
                                                ))}
                                            </div>
                                        </div>
                                        <span className="text-gray-500 min-w-[90px]">{experience.date}</span>
                                    </div>
                                </BlurFade>
                            </div>
                        ))
                    }
                </div>
            </BlurFade>
        </section>
    )
}

export default ExperienceSection