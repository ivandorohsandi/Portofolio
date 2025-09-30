import DataImage from "../data";

const About = () => {
  return (
    <>
        <div className="about mt-32 py-10" id='about'>
          <div className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-800 rounded-lg" data-aos="fade-up" data-aos-duration="1000">
            <p className="text-base/loose mb-10">Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde voluptatem nostrum atque est aspernatur. Doloribus dolore pariatur repudiandae corrupti alias?</p>
            <div className="flex items-center justify-between">
              <img src={DataImage.HeroImage} alt="Image" className="w-12 rounded-md sm:block hidden" />
              <div className="flex items-center gap-6">
                <div>
                  <h1 className="text-4xl mb-1">45 <span className="text-violet-500">+</span></h1>
                  <p>Projects Completed</p>
                </div>
                {/* <div>
                <h1 className="text-4xl mb-1">4 <span className="text-violet-500">+</span></h1>
                <p>Years Experience</p>
              </div> */}
              </div>
            </div>
          </div>
        </div>
    </>
  )
}

export default About