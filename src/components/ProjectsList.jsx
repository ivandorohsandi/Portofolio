import { ListProject } from "../../src/data";
export default function ProjectsList() {
    return (
        <>
            <div className="project mt-32 py-10" id="project">
                <h2 className="text-center text-4xl font-black mb-2" data-aos="fade-up" data-aos-duration="1000">Project</h2>
                <p className="text-base/loose text-center opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">Some projects I’ve built</p>
                <div className="project-box mt-14 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
                    {ListProject.map((project) => (
                        <div className="p-4 bg-zinc-800 rounded-md" key={project.id} data-aos="fade-up" data-aos-duration="1000" data-aos-delay={project.dad}>
                            <img src={project.gambar} alt={project.alt} />
                            <div>
                                <h1 className="text-2xl font-bold my-4">{project.nama}</h1>
                                <p className="text-base/loose mb-4">{project.desk}</p>
                                <div className="flex flex-wrap gap-2 ">
                                    {project.tools.map((tool, index) => (
                                        <p className="py-1 px-3 border border-zinc-500 bg-zinc-600 rounded-md font-semibold" key={index}>{tool}</p>
                                    ))}
                                </div>
                                <div className="mt-8 text-center">
                                    <a className="bg-violet-700 p-3 rounded-lg block border-zinc-600 hover:bg-violet-600" href={project.url}>See Website</a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}