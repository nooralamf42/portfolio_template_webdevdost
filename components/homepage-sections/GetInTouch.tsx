import React from 'react'
import { BlurFade } from '../magicui/blur-fade'
import { RainbowButton } from '../magicui/rainbow-button'
import Link from 'next/link'

const GetInTouch = () => {
    return (
        <section className='my-container py-20 md:my-20' id='contact'>
            <BlurFade inView>
                <h2 className="heading-sm text-center mb-10">Get in touch</h2>
            </BlurFade>
            <BlurFade inView delay={.25}>
                <p className="sub-heading text-center mb-10 max-w-2xl">
                    Connect to unlock insights on frontend innovation, web development, and content creation — blending real-world coding, design, and storytelling to help you build, grow, and stand out in public.</p>
            </BlurFade>
            <div className="flex justify-center">
                <BlurFade inView delay={.25 * 2}>
                    <Link href="https://topmate.io/webdevdost" target="_blank"><RainbowButton className='md:w-xl w-64'>Book a call</RainbowButton></Link>
                </BlurFade>
            </div>
        </section>
    )
}

export default GetInTouch