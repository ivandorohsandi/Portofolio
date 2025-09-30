import { builTools } from "../../src/data";
import Marquee from "react-fast-marquee";

const ThisBuild = () => {
    return (
        <>
            <div className="tools mt-32">
                <h1 className="text-4xl/snug font-bold mb-4" data-aos="fade-up">This Web Made With</h1>
                
                <div className="tools-box mt-8 gap-4">
                    <Marquee gradient={false} speed={60}>
                        {builTools.map((tool) => (
                            <div key={tool.id} className="flex items-center gap-2 p-3 group grayscale hover:grayscale-0 min-w-[350px] max-w-[400px]" data-aos="fade-up" data-aos-duration="1000" data-aos-delay={tool.dad}>
                                <img src={tool.gambar} alt="Tools Image" className="w-18 p-1" />
                                <div>
                                    <h4 className="font-bold">{tool.nama}</h4>
                                    <p className="opacity-50">{tool.ket}</p>
                                </div>
                            </div>
                        ))}
                    </Marquee>
                </div>
            </div>
        </>
    )
}

export default ThisBuild