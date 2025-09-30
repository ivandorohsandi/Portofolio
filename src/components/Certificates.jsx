import { useState } from "react";
import { ListCertificates } from "../../src/data";

const Certificates = () => {

    // const certificates = [
    //     { title: 'Front End Developer - Dicoding', image: "/certs/frontend.png" },
    //     { title: 'Front End Developer - Dicoding', image: "/certs/frontend.png" },
    //     { title: 'Front End Developer - Dicoding', image: "/certs/frontend.png" },
    // ];

    const [selected, setSelected] = useState(null);

    return (
        <>
            <div className="certificates project mt-32 py-10" id="certificates">
                
                <h2 className="text-center text-4xl font-black mb-2" data-aos="fade-up" data-aos-duration="1000">Certificates</h2>
                <div className="project-box mt-14 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
                    {ListCertificates.map((cert) => (
                        <div key={cert.id} className="p-4 bg-zinc-800 rounded-md z-50" data-aos="fade-up" data-aos-duration="1000" onClick={() => setSelected(cert)}>
                            <img src={cert.image} alt={cert.title} className="rounded-sm" />
                            <h3 className="font-semibold my-4">{cert.title}</h3>
                            <div className="mt-4 text-center">
                                    <a className="bg-violet-700 p-3 rounded-lg block border-zinc-600 hover:bg-violet-600">View</a>
                            </div>
                        </div>
                    ))}
                </div>
                {selected && (
                    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
                        <div className="bg-zinc-800 rounded-lg p-6 max-w-3xl w-full relative">
                            <button className="absolute top-3 right-3 text-white-500 hover:text-gray-500 cursor-pointer" onClick={() => setSelected(null)}>
                                X
                            </button>
                            <img src={selected.image} alt={selected.image} className="rounded-sm w-full" />
                            <p className="mt-4 text-center font-medium"></p>
                        </div>
                    </div>
                )}
           
            </div>
        </>
    )
}

export default Certificates