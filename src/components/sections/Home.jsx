import { RevealONScroll } from "../RevealOnScroll"


export const Home = () => {
    return <section id="home" className="min-h-screen flex items-center justify-center relative">
        <RevealONScroll>
        <div className="text-center z-10 px-4 mt-10">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent leading-right">
                I'm Venky
            </h1>

            <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
            Results-driven Full Stack Developer with 1+ year of hands-on experience building responsive, user-centric web applications using React, 
TypeScript, and modern JavaScript frameworks. Successfully delivered 15 production features at Arus Info. Specialized in component architecture, Redux state management, Azure Communication Services 
integration, and RESTful API consumption. Proven ability to collaborate in Agile teams and deliver high-quality code under tight deadlines.
Currently pursuing AWS Certified Solutions Architect - Associate certification (Expected April 2026).
            </p>
            <div className="flex justify-center space-x-4">
                <a href="#projects" className="bg-blue-500 text-white py-3 px-6 rounded font-medium relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,1330,246, 0.4)]">View Projects

                </a>
                <a href="#contact" className="border border-blue-500/50 text-blue-500 py-3 px-6 rounded font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,1330,246, 0.4)] hover:bg-blue-500/10">Contact Me
                    
                </a>

            </div>
        </div>
        </RevealONScroll>
    </section>
}