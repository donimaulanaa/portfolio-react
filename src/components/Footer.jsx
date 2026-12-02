import React from 'react'

const Footer = () => {
    return (
        <div>
            <footer className="bg-[#e4daca] flex justify-around  items-center py-6 border-t border-t-[#333232]">
                <p className='md:text-lg text-xs px-3'>
                    © <span>2026</span> Doni Maulana.
                    All Rights Reserved.
                </p>

                <a href="#home" className="hover:text-[#6e1f2f] md:text-lg text-xs">
                    Back to Top ↑
                </a>
            </footer>
        </div>
    )
}

export default Footer