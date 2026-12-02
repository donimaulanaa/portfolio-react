import React from 'react'
import imgAbout from '../assets/images/donnn.jpeg'
import Lanyard from '../components/Lanyard'
import img from '../assets/images/don.jpeg'

const About = () => {
  return (
    <section id="about" className="scroll-mt-16 py-16">
      <div className="px-10 md:mx-20 md:px-18">
        <div className='card grid md:grid-cols-[0.5fr_1.5fr] md:gap-8 bg-[#dfd6d2] py-6 px-8 rounded-2xl shadow-[0_0_5px_rgb(0,0,0.1)]' data-aos="fade-up" data-aos-duration="1500">
          <div className='about-image md:h-[350px] h-[300px]'>

            <div style={{ width: '100%', height: '350px' }}>
              <Lanyard frontImage={imgAbout} backImage={img} strapImage="/band.png"
                imageFit="cover"
                cardColor="#ffffff"
                orientation="portrait"
                finish="glossy"
                cornerRadius={0.3}
                size={0.62}
                anchor="center"
                strapLength={0.1}
                strapColor="#6e1f2f"
                strapWidth={0.65}
                metal="silver"
                gravity={3}
                damping={0.5}
                elasticity={0.5}
                breeze={0.5}
                interactive
                intro
              />
            </div>
            {/* <img src={imgAbout} alt="about" className='md:w-[300px] md:h-[300px] rounded-full shadow-[0_0_10px_rgba(0, 0, 0, 0.15)]' /> */}
          </div>
          <div className='about-info text-left'>
            <h2 className='text-3xl lg:text-4xl font-bold md:mb-8 mb-4 text-center md:text-left text-[#6e1f2f]' data-aos="fade-down" data-aos-duration="1500">About Me</h2>
            {/* <h3 className='md:text-xl'>Passionate about creating Websites</h3><br /> */}
            <p className='text-xs md:text-sm' data-aos="fade-down" data-aos-duration="3000">Hi! I'm <span className="font-semibold">Doni Maulana</span>, a passionate Front End Developer based in Jakarta, Indonesia. I specialize in creating beautiful, responsive, and user-friendly websites using HTML, CSS, and JavaScript.</p><br />
            <p className='text-xs md:text-sm' data-aos="fade-down" data-aos-duration="3000">I am a graduate of Informatics Engineering from Universitas Pamulang, which has provided me with a strong foundation in programming, web development, and problem-solving skills.
              I love turning ideas into reality through clean code and modern design. When I'm not coding, you can find me exploring new web technologies and staying up-to-date with the latest trends in web development.
              Let's build something amazing together!</p>
            <div className='flex justify-between gap-3 mt-6' data-aos="fade-down" data-aos-duration="2000">
              <a href="/CV_Doni-Maulana.pdf"
                target="_blank"
                className='px-3 py-2 md:px-5 md:py-2 text-sm bg-[#6e1f2f] shadow-[0_0_5px_rgb(0,0,0.1)] text-[#ede6dd] rounded-lg cursor-pointer hover:scale-95 duration-300 ease-in-out hover:text-[#1b1416] hover:bg-[#dfd6d2] hover:shadow-[0_0_5px_rgb(0,0,0.1)]'
              >
                Download CV
                <i className="fa-solid fa-download"></i>
              </a>
            </div>
          </div>
        </div>
        {/* <div className='flex justify-between flex-col md:flex-row items-center gap-4 mt-10'>
          <div className='flex justify-between flex-col px-4 py-2 w-[350px] h-20 bg-[#dfd6d2] shadow-[0_0_5px_rgb(0,0,0.1)] text-[#1b1416] rounded-2xl gap-2 hover:scale-95 duration-300 ease-in-out hover:bg-[#9a8f89]' data-aos="fade-right" data-aos-duration="3000">
            <a href="" className='relative '>
              <i className="fa-solid fa-code"></i>
              <span className='absolute top-0 right-0'>1</span>
            </a>
            <a href="" className='relative'>
              <p>PROJECTS</p>
              <i className="fa-solid fa-arrows-left-right absolute top-0 right-0"></i>
            </a>
          </div>
          <div className='flex justify-between flex-col px-4 py-2 w-[350px] h-20 bg-[#dfd6d2] shadow-[0_0_5px_rgb(0,0,0.1)] text-[#1b1416] rounded-2xl gap-2 hover:scale-95 duration-300 ease-in-out hover:bg-[#9a8f89]' data-aos="zoom-in" data-aos-duration="3000">
            <a href="" className='relative'>
              <i className="fa-solid fa-award"></i>
              <span className='absolute top-0 right-0'>1</span>
            </a>
            <a href="" className='relative'>
              <p>CERTIFICATES</p>
              <i className="fa-solid fa-arrows-left-right absolute top-0 right-0"></i>
            </a>
          </div>
          <div className='flex justify-between flex-col px-4 py-2 w-[350px] h-20 bg-[#dfd6d2] shadow-[0_0_5px_rgb(0,0,0.1)] text-[#1b1416] rounded-2xl gap-2 hover:scale-95 duration-300 ease-in-out hover:bg-[#9a8f89]' data-aos="fade-left" data-aos-duration="3000">
            <a href="" className='relative'>
              <i className="fa-solid fa-award"></i>
              <span className='absolute top-0 right-0'>1</span>
            </a>
            <a href="" className='relative'>
              <p>PROJECTS</p>
              <i className="fa-solid fa-arrows-left-right absolute top-0 right-0"></i>
            </a>
          </div>

        </div> */}
      </div>
    </section>
  )
}

export default About