const Footer = () => {
  return (
    <div className="mt-32 py-4 flex md:flex-row flex-col gap-6 md:gap-0 justify-between items-center">
        <h1 className="text-2xl font-bold">Portofolio</h1>
        <div className="flex gap-7">
            <a href="#">Home</a>
            <a href="#about">About</a>
            <a href="#project">Project</a>
        </div>
        <div className="flex items-center gap-3 grayscale hover:grayscale-0">
            <a href="https://www.linkedin.com/in/ivando-rohsandi-24436722a/">
                <i class="fa-brands fa-square-linkedin fa-2x"></i>
            </a>
            <a href="https://github.com/ivandorohsandi">
                <i className="fa-brands fa-github fa-2x"></i>
            </a>
            <a href="https://www.instagram.com/_exxvnn/">
                <i className="fa-brands fa-instagram fa-2x"></i>
            </a>
            <a href="https://tiktok.com/@exxvann_">
                <i className="fa-brands fa-tiktok fa-2x"></i>
            </a>
        </div>
    </div>
  )
}

export default Footer