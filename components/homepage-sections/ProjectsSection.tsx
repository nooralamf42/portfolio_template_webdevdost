import { BlurFade } from "../magicui/blur-fade"
import ProjectCards from "../ProjectCards"

export const ProjectsSection = () =>{
    return (
        <section className='my-container py-20 relative' id='projects'>
            <BlurFade inView delay={.2}>
                <h2 className="heading-sm text-center mb-10">What I’ve built — and shared on YouTube</h2>
            </BlurFade>
            <ProjectCards/>
        </section>
    )
}

export default ProjectsSection