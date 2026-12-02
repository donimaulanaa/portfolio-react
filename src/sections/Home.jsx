import React from 'react'
import imgprofile from '../assets/images/donn.jpeg'
import TextType from '../components/TextType'
import ProfileCard from '../components/ProfileCard';

const Home = () => {
    return (
        <section id="home" className="scroll-mt-16 py-16">
            <div className="flex flex-col-reverse items-center gap-12 sm:gap-16 lg:flex-row lg:justify-between lg:gap-8 px-10 md:mx-20 md:px-18 mt-10 sm:mt-16 lg:mt-24 xl:mt-32">
                <div className='main-content text-center lg:text-start w-full lg:flex-1'>
                    <p className='text-xl sm:text-2xl lg:text-3xl mb-2 lg:mb-3 font-semibold' data-aos="fade-down" data-aos-duration="3000">Hello, I'm</p>
                    <h2 className='text-3xl sm:text-4xl lg:text-6xl text-[#6e1f2f] font-bold mb-2 lg:mb-3' data-aos="fade-down" data-aos-duration="3000">Doni <span className='text-[#1b1416]'>Maulana</span></h2>
                    <h3 className='text-2xl sm:text-3xl lg:text-4xl min-h-[2rem] sm:min-h-[2.5rem] lg:min-h-[3rem] text-[#6e1f2f] font-bold mb-3 lg:mb-5' data-aos="fade-down" data-aos-duration="3000">
                        <TextType
                            text={["Fresh Graduate", "Front End Developer", "Web Developer"]}
                            typingSpeed={50}
                            pauseDuration={1500}
                            deletingSpeed={50}
                            deleteMode="backspace"
                            typeEffect="none"
                            mistakes={0}
                            cursorStyle="bar"
                            cursorGlide
                            showCursor
                            cursorColor="currentColor"
                            prefixColor="currentColor"
                            cursorBlinkDuration={0.5}
                            cursorCharacter="_"
                            prefix=""
                        />
                    </h3>
                    <p className='text-base sm:text-lg lg:text-xl mb-5 lg:mb-6 max-w-md mx-auto lg:mx-0' data-aos="fade-down" data-aos-duration="3000">Passionate about creating beautiful and functional websites</p>
                    <div className="sosmed-icons flex gap-5 sm:gap-6 lg:gap-4 justify-center lg:justify-start" data-aos="fade-up" data-aos-duration="3000">
                        <a href="https://www.instagram.com/donimaulana13" className="inline-block hover:text-[#6e1f2f] transition-colors duration-300 hover:scale-125 text-2xl md:text-3xl">
                            <i className="fab fa-instagram"></i>
                        </a>
                        <a href="https://github.com/donimaulanaa" className="inline-block hover:text-[#6e1f2f] transition-colors duration-300 hover:scale-125 text-2xl md:text-3xl">
                            <i className="fab fa-github"></i>
                        </a>
                        <a href="https://www.facebook.com/doni.maulana.687000" className="inline-block hover:text-[#6e1f2f] transition-colors duration-300 hover:scale-125 text-2xl md:text-3xl">
                            <i className="fab fa-facebook"></i>
                        </a>
                        <a href="mailto:doni27maulana@gmail.com"
                            target='_blank'
                            className="inline-block hover:text-[#6e1f2f] transition-colors duration-300 hover:scale-125 text-2xl md:text-3xl">
                            <i className="fa-regular fa-envelope"></i>
                        </a>
                    </div>
                    <div className='flex gap-2 md:gap-3 md:justify-start justify-center mt-5' data-aos="fade-up" data-aos-duration="3000">
                        <a
                            href="#portfolio"
                            onClick={() => {
                                window.dispatchEvent(new Event("view-projects"));
                            }}
                            className='flex justify-between items-center'>
                            <p className='flex items-center gap-1 px-4 py-2 md:px-6 md:py-3 text-sm bg-[#6e1f2f] shadow-[0_0_5px_rgb(0,0,0.1)] text-[#ede6dd] rounded-lg cursor-pointer hover:scale-95 duration-300 ease-in-out hover:text-[#1b1416] hover:bg-[#dfd6d2] hover:shadow-[0_0_5px_rgb(0,0,0.1)]'>
                                View Projects
                                <i className="fa-solid fa-code"></i>
                            </p>
                        </a>
                        <a
                            href="#contact"
                            className='px-4 py-2 md:px-6 md:py-3 text-sm bg-[#dfd6d2] shadow-[0_0_5px_rgb(0,0,0.1)] text-[#1b1416] rounded-lg hover:scale-95 ease-in-out duration-300 cursor-pointer hover:text-[#ede6dd] hover:bg-[#6e1f2f]'>
                            Contact
                        </a>
                    </div>
                </div>

                <div className='profile-image flex justify-end w-full lg:w-auto lg:flex-1 shrink-0' data-aos="fade-up" data-aos-duration="1500">
                    <ProfileCard
                        className='w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] lg:w-[350px] lg:h-[350px] scale-[0.8] origin-top object-cover cursor-pointer my-20 md:my-0'
                        name="Doni Maulana"
                        title="Software Engineer"
                        handle=""
                        status="Online"
                        contactText="Contact"
                        avatarUrl={imgprofile}
                        iconUrl=""
                        holo={1}
                        glare={1}
                        tiltStrength={20}
                        parallax={1}
                        radius={2}
                        enableTilt
                        intro={false}
                        showUserInfo={false}
                        enableMobileTilt={false}
                        theme="dark"
                        onContactClick={() => console.log('Contact clicked')}
                    />
                </div>
            </div>
        </section>
    )
}

export default Home