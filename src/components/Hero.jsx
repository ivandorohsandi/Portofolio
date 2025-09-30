import React, { useEffect, useRef } from "react";
import DataImage from "../data";
import Typed from "typed.js";

const Hero = () => {
    //for tag line
    const tagLine = useRef(null);
    const typedTagLine = useRef(null);

    useEffect(() => {
        typedTagLine.current = new Typed(tagLine.current, {
            strings: ["Keep Learning...", "Web Developer...", "Tech Enthusias..."],
            typeSpeed: 40,
            backSpeed: 40,
            backDelay: 3000,
            startDelay: 700,
            loop: true,
            showCursor: true,
            cursorChar: "🚀",
        });
        return () => {
            typedTagLine.current.destroy();
        };
    }, []);

    return (
        <div className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-6 grid-cols-1">
            <div className="animate__animated animate__fadeInUp animate__delay-3s">
                <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl">
                    <img
                        src={DataImage.HeroImage}
                        alt="Hero Image"
                        className="w-10 rounded-md"
                    />
                    <p ref={tagLine}></p>
                </div>
                <h1 className="text-5xl/tight font-bold mb-6">Ivando Rohsandi</h1>
                <span className="text-1xl"></span>
                <p className="text-base/loose mb-6 opacity-50">
                    I am a graduate of the College of Informatics and Computer Management,
                    majoring in Information Systems. I am capable of working both
                    independently and collaboratively, with strong analytical and planning
                    skills. I am communicative, passionate about development,
                    environmentally conscious, highly motivated, adaptable, and eager to
                    learn new things.
                </p>
                <div className="flex items-center sm:gap-4 gap-2">
                    <a
                        href="/files/cv_ivando_rohsandi.pdf" download="CV_Ivando_Rohsandi.pdf"
                        className="bg-violet-700 p-4 rounded-2xl hover:bg-violet-600"
                    >
                        Download CV <i className="fa-solid fa-download fa-md ml-1"></i>
                    </a>
                    <a
                        href="#project"
                        className="bg-gray-700 p-4 rounded-2xl hover:bg-gray-600"
                    >
                        Show Project <i className="fa-solid fa-eye fa-md ml-1"></i>
                    </a>
                </div>
            </div>
            <img
                src={DataImage.HeroImage}
                alt="Hero Image"
                className="w-[500px] md:ml-auto rounded-4xl animate__animated animate__fadeInUp animate__delay-3s"
            />
        </div>
    );
};

export default Hero;