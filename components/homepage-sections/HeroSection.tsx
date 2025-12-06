import React from "react";
import { BlurFade } from "../magicui/blur-fade";

const HeroSection = () => {
    return (
        <section className="relative z-10 w-full overflow-hidden bg-white md:my-20" id="hero">
            <div className="relative py-20">
                <div className=" px-6 max-w-6xl md:px-12 my-container">
                    {/* Background Grid */}

                    <svg
                        className="pointer-events-none absolute inset-[unset] left-1/2 top-0 w-[1200px] -translate-x-1/2 text-neutral-300 [mask-image:radial-gradient(black,transparent)] max-sm:opacity-70"
                        width="100%"
                        height="100%"
                    >
                        <defs>
                            <pattern
                                id="grid-r6"
                                x="-1"
                                y="-19"
                                width="80"
                                height="80"
                                patternUnits="userSpaceOnUse"
                            >
                                <path
                                    d="M 80 0 L 0 0 0 80"
                                    fill="transparent"
                                    stroke="currentColor"
                                    strokeWidth="1"
                                />
                            </pattern>
                        </defs>
                        <rect fill="url(#grid-r6)" width="100%" height="100%" />
                    </svg>

                    {/* Text Content */}
                    <div className="relative z-20 flex items-center justify-center gap-5">
                        <BlurFade >
                            <Image src='/profile.webp' width={400} height={400} alt='profile image' className="rounded-full aspect-square w-30 object-cover object-right" />
                        </BlurFade>


                        <BlurFade delay={.25}>
                            <h1 className="heading">
                                <pre className="heading min-w-[230px]">Noor Alam   </pre>
                                <span className="text-orange-500 heading-sm"><WordRotate words={['Front-End Dev', 'Content Creator']} /></span>
                            </h1>
                        </BlurFade>
                    </div>
                    <BlurFade delay={.25 * 2}>
                        <p className="mt-4 max-w-2xl mx-auto text-base md:text-lg text-neutral-700">
                           I’m a front-end engineer 💡 passionate about crafting dynamic web experiences using HTML, CSS, Tailwind CSS, JavaScript, React, and Next.js. I thrive on building everything from sleek front-end apps 💻 to scalable architectures with Node and Express, blending innovation with clean design.
                            <br />
                            <br />
                             Beyond coding, I share my journey on <a className="underline underline-offset-2 decoration-orange-500 decoration-2" href="https://www.youtube.com/watch?v=Z4_zOjYneoQ" target="_blank" rel="noopener noreferrer">webdevdost</a>
, creating YouTube videos that teach front-end development and inspire fellow devs to grow.
                        </p>
                    </BlurFade>
                   
                </div>
            </div>
        </section>
    );
};

export default HeroSection;


import {
    ScrollVelocityContainer,
    ScrollVelocityRow,
} from "@/components/magicui/scroll-based-velocity";
import { TECH_ICONS } from "@/constants/techIcons";
import Image from "next/image";
import { WordRotate } from "../magicui/word-rotate";


export function ScrollBasedVelocityImages() {
    return (
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden py-8">
            <h2 className="sub-heading font-semibold mb-4 text-neutral-600">Technologies that we cover</h2>
            <ScrollVelocityContainer className="w-full">
                <ScrollVelocityRow baseVelocity={6} direction={1} className="py-4">
                    {TECH_ICONS.map((icon, idx) => (
                        <img
                            key={idx}
                            src={icon.img}
                            alt={icon.tech}
                            loading="lazy"
                            decoding="async"
                            className="mx-4 inline-block aspect-square w-16 rounded-lg object-contain shadow-sm grayscale-100"
                        />
                    ))}
                </ScrollVelocityRow>
                {/* <ScrollVelocityRow baseVelocity={6} direction={-1} className="py-4">
            {IMAGES_ROW_B.map((src, idx) => (
              <img
                key={idx}
                src={`${src}&ixlib=rb-4.0.3`}
                alt="Unsplash sample"
                width={240}
                height={160}
                loading="lazy"
                decoding="async"
                className="mx-4 inline-block h-40 w-60 rounded-lg object-cover shadow-sm"
              />
            ))}
          </ScrollVelocityRow> */}
            </ScrollVelocityContainer>

            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
        </div>
    );
}
