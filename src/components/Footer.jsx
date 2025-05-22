import React from 'react';
import logo from '../assets/logo.png'
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';
import { useContext } from 'react';
import { AuthContext } from '../Context/AuthContext';

const Footer = () => {
    const {theme} = useContext(AuthContext)

    return (
        <div className={`sour-gummy py-4 ${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'}`}>
            <footer className={`footer footer-horizontal footer-center ${theme ? 'dark-02' : 'dark-04'} text-primary-content p-10`}>
                <aside>
                    <div className='w-2/12'>
                        <img src={logo}/>
                    </div>
                    <p className="font-bold">
                        Plant Care Tracker
                        <br />
                        Ensuring you to guide and care about your plants
                    </p>
                    <p>Copyright © {new Date().getFullYear()} - All right reserved</p>
                </aside>
                <nav>
                    <div className="grid grid-flow-col gap-4 text-xl md:text-2xl lg:text-3xl">
                        <a href='https://www.youtube.com/' className='cursor-pointer' target='_blank'><FaYoutube /></a>
                        <a href='https://www.instagram.com/' className='cursor-pointer' target='_blank'><FaInstagram /></a>
                        <a href='https://www.facebook.com/' className='cursor-pointer' target='_blank'><FaFacebook /></a>
                    </div>
                </nav>
            </footer>
        </div>
    );
};

export default Footer;