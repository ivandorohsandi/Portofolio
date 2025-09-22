import Contact from './components/Contact.jsx';
import ProjectsList from './components/ProjectsList.jsx';
import ToolsList from './components/ToolsList.jsx';
import DataImage from "./data";
function App() {
  return (
    <>
      {/* Hero */}
      <div className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-6 grid-cols-1">
        <div className="animate__animated animate__fadeInUp animate__delay-3s">
          <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl">
            <img
              src={DataImage.HeroImage}
              alt="Hero Image"
              srcSet="Hero Image"
              className="w-10 rounded-md"
            />
            <q>keep learning 🚀</q>
          </div>
          <h1 className="text-5xl/tight font-bold mb-6">
            Hi, I'm Ivando Rohsandi
          </h1>
          <p className="text-base/loose mb-6 opacity-50">
            I am a graduate of the College of Informatics and Computer Management, majoring in Information Systems. I am capable of working both independently and collaboratively, with strong analytical and planning skills. I am communicative, passionate about development, environmentally conscious, highly motivated, adaptable, and eager to learn new things.
          </p>
          <div className="flex items-center sm:gap-4 gap-2">
            <a
              href=""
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
      {/* Hero */}

      {/* about */}
      <div className="about mt-32 py-10" id='about'>
        <div className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-800 rounded-lg" data-aos="fade-up" data-aos-duration="1000">
          <p className="text-base/loose mb-10">Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde voluptatem nostrum atque est aspernatur. Doloribus dolore pariatur repudiandae corrupti alias?</p>
          <div className="flex items-center justify-between">
            <img src={DataImage.HeroImage} alt="Image" className="w-12 rounded-md sm:block hidden"/>
            <div className="flex items-center gap-6">
              <div>
                <h1 className="text-4xl mb-1">45 <span className="text-violet-500">+</span></h1>
                <p>Projects Completed</p>
              </div>
              <div>
                <h1 className="text-4xl mb-1">4 <span className="text-violet-500">+</span></h1>
                <p>Years Experience</p>
              </div>
            </div>
          </div>
        </div>
          <ToolsList />
      </div>
      {/* about */}

      {/* project */}
        <ProjectsList />
      {/* project */}

      {/* contact */}
        <Contact/>
      {/* contact */}
      
    </>
  );
}

export default App;
