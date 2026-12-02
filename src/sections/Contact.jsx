import React from 'react'

const Contact = () => {
    const [result, setResult] = React.useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);

        formData.append("access_key", "YOUR_ACCESS_KEY_HERE");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            setResult("Form Submitted Successfully");
            event.target.reset();
        } else {
            console.log("Error", data);
            setResult(data.message);
        }
    };
    return (
        <section id='contact' className='scroll-mt-16 py-16'>
            <div className='px-10 md:mx-20 md:px-18'>
                <h2 className="text-center text-3xl lg:text-4xl font-bold mb-20" data-aos="fade-down" data-aos-duration="2000">Contact Me</h2>
                <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-8">
                    <div className="contact-info">
                        <div data-aos="fade-down" data-aos-duration="2000">
                            <h3 className="text-2xl font-semibold mb-3">Let's Work Together!!!</h3>
                            <p className='mb-5'>Have a project or opportunity? Feel free to contact me!</p><br />
                            <p className='py-5 border-t border-t-[#585858]'>Connect With Me!</p>
                        </div>
                        <div data-aos="fade-down" data-aos-duration="2000">
                            <div className="contact-icons mt-2 bg-[#dfd6d2] shadow-[0_0_5px_rgb(0,0,0.1)] px-5 py-3 rounded-lg hover:bg-[#d1cfce] hover:scale-95 duration-300 ease-in-out">
                                <a href="mailto:doni27maulana@gmail.com" target='_blank' className='flex items-center gap-4'>
                                    <span className="bg-[#dfd6d2] shadow-[0_0_5px_rgb(0,0,0.1)] px-2 py-1 rounded-sm "><i className="fa-regular fa-envelope"></i></span>
                                    <div>
                                        <strong>Email</strong>
                                        <p className="text-sm">doni27maulana@gmail.com</p>
                                    </div>
                                </a>
                            </div>
                            <div className="contact-icons mt-2 bg-[#dfd6d2] shadow-[0_0_5px_rgb(0,0,0.1)] px-5 py-3 rounded-lg hover:bg-[#d1cfce] hover:scale-95 duration-300 ease-in-out">
                                <a href="https://www.instagram.com/donimaulana13" target='_blank' className='flex items-center gap-4'>
                                    <span className="bg-[#dfd6d2] shadow-[0_0_5px_rgb(0,0,0.1)] px-2 py-1 rounded-sm"><i className="fa-brands fa-instagram"></i></span>
                                    <div>
                                        <strong >Instagram</strong>
                                        <p className="text-sm">donimaulana13</p>
                                    </div>
                                </a>
                            </div>
                            <div className="contact-icons mt-2 bg-[#dfd6d2] shadow-[0_0_5px_rgb(0,0,0.1)] px-5 py-3 rounded-lg hover:bg-[#d1cfce] hover:scale-95 duration-300 ease-in-out">
                                <a href="https://github.com/donimaulanaa" target='_blank' className='flex items-center gap-4'>
                                    <span className="bg-[#dfd6d2] shadow-[0_0_5px_rgb(0,0,0.1)] px-2 py-1 rounded-sm"><i className="fa-brands fa-github"></i></span>
                                    <div>
                                        <strong>Github</strong>
                                        <p className="text-sm">donimaulanaa</p>
                                    </div>
                                </a>
                            </div>
                            <div className="contact-icons mt-2 bg-[#dfd6d2] shadow-[0_0_5px_rgb(0,0,0.1)] px-5 py-3 rounded-lg hover:bg-[#d1cfce] hover:scale-95 duration-300 ease-in-out">
                                <a href="https://www.linkedin.com/in/doni-maulana/" target='_blank' className='flex items-center gap-4'>
                                    <span className="bg-[#dfd6d2] shadow-[0_0_5px_rgb(0,0,0.1)] px-2 py-1 rounded-sm"><i className="fa-brands fa-linkedin"></i></span>
                                    <div>
                                        <strong>LinkedIn</strong>
                                        <p className="text-sm">Doni Maulana</p>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="contact-form " data-aos="fade-up" data-aos-duration="2000">
                        <form onSubmit={onSubmit} className="flex flex-col bg-[#dfd6d2] shadow-[0_0_5px_rgb(0,0,0.1)] rounded-xl px-10 py-6 w-full gap-2.5">
                            <h2 className='text-3xl text-center mb-4 text-[#2b2929]'>Get In Touch</h2>
                            <label htmlFor="name">Name</label>
                            <input type="text" name="name" id="name" placeholder="Your Name" required className="bg-[#dfd6d2] shadow-[0_0_5px_rgb(0,0,0.1)] text-black focus:border-none px-4 py-2 rounded-lg" />
                            <label htmlFor="email">Email</label>
                            <input type="email" name="email" id="email" placeholder="your@gmail.com" required className="bg-[#dfd6d2] shadow-[0_0_5px_rgb(0,0,0.1)] text-black px-4 py-2 rounded-lg" />
                            <label htmlFor="message">Message</label>
                            <textarea name="message" id="message" rows="5" placeholder="Write your message..." required className="bg-[#dfd6d2] shadow-[0_0_5px_rgb(0,0,0.1)] text-black px-4 py-2 rounded-lg"></textarea>
                            <button type='submit' className="px-4 py-3 bg-[#dfd6d2] shadow-[0_0_5px_rgb(0,0,0.1)] w-fit rounded-lg cursor-pointer hover:bg-[#9a8f89] hover:scale-95 transition-all duration-300">Send Message</button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact