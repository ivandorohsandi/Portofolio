export default function Contact (){
    return (
        <>
            <div className="contact mt-32 sm:p-10 p-0 relative z-10" id="contact">
                <h1 className="text-4xl mb-2 font-bold text-center" data-aos="fade-up" data-aos-duration="1000">Contact</h1>
                <p className="text-base/loose text-center mb-10 opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">Let's Connect</p>
                <form action="https://formsubmit.co/ivandorohsandi7@gmail.com" method="POST"  className="bg-zinc-800 p-10 sm:w-fit w-full mx-auto rounded-md" autoComplete="off" data-aos-duration="1000" data-aos-delay="500">
                    <div className="flex flex-col gap-6">
                        <div className="flex flex-col gap-2">
                            <label className="font-semibold">Full Name</label>
                            <input className="border border-zinc-500 p-2 rounded-md" type="text" name="name" placeholder="Enter Full Name" required/>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="font-semibold">Email</label>
                            <input className="border border-zinc-500 p-2 rounded-md" type="email" name="email" placeholder="Enter Email" required/>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="font-semibold" htmlFor="Message">Message</label>
                            <textarea className="border border-zinc-500 p-2 rounded-md" name="message" id="" cols="30" rows="10" placeholder="Enter Message" required></textarea>
                        </div>
                        <div className="text-center">
                            <button className="bg-violet-700 p-3 rounded-lg w-full border border-zinc-600 hover:bg-violet-600 cursor-pointer" type="submit">Send Message</button>
                        </div>
                    </div>
                </form>
            </div>
        </>
    )
}