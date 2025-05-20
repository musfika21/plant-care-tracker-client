import React from 'react';
import { Link, NavLink } from 'react-router';
import logo from '../assets/logo.png';
import { IoMenu } from 'react-icons/io5';

const Navbar = () => {

    const links = <>
        <li className='text-lg'>
            <NavLink 
                className={({isActive}) =>
                    isActive ? 'underline underline-offset-8 dark-04' : ''
                } 
                to='/'>
                Home
            </NavLink>
        </li>

        <li className='text-lg'>
            <NavLink 
                className={({isActive}) =>
                    isActive ? 'underline underline-offset-8 dark-04' : ''
                }
                to='/all-Plants'>
                All Plants
            </NavLink>
        </li>

        <li className='text-lg'>
            <NavLink 
                className={({isActive}) =>
                    isActive ? 'underline underline-offset-8 dark-04' : ''
                }
                to='/add-Plant'>
                Add Plant
            </NavLink>
        </li>

        <li className='text-lg'>
            <NavLink 
                className={({isActive}) =>
                    isActive ? 'underline underline-offset-8 dark-04' : ''
                } 
                to='/my-Plants'>
                My Plants
            </NavLink>
        </li>
        
        <li className='text-lg'>
            <NavLink 
                className={({isActive}) =>
                    isActive ? 'underline underline-offset-8 dark-04' : ''
                }
                to='/my-Profile'>
                My Profile
            </NavLink>
        </li>
    </>

    return (
        <div className='sour-gummy py-4 bg-[#FBFBFB]'>
            <div className="flex items-center justify-between max-w-11/12 mx-auto">
                {/* nav start */}
                <div className="navbar-start flex items-center gap-3">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="lg:hidden">
                            <IoMenu className='w-6 h-6' />
                        </div>
                        <ul
                            tabIndex={0}
                            className="bg-[#FBFBFB] menu-sm dropdown-content rounded-box z-1 mt-3 w-25 py-3 shadow">
                                {links}
                        </ul>
                    </div>
                    <div className='w-1/4 sm:w-1/4 md:w-1/8 lg:w-2/10 xl:w-1/10' >
                        <img src={logo}/>
                    </div>
                </div>
                {/* nav center */}
                <div className="navbar-center hidden lg:flex">
                    <ul className="flex gap-5 px-1">
                        {links}
                    </ul>
                </div>
                {/* nav end */}
                <div className="navbar-end">
                    <Link to='/login' className="bg-[#92A267] text-white text-sm px-5 py-1 md:py-2 lg:px-5 lg:text-xl rounded-4xl hover:bg-[#485935]">Login</Link>

                    <Link to='/register' className="hidden md:inline-block ml-3 bg-[#92A267] text-white text-sm px-4 py-1 md:py-2 lg:px-5 lg:text-xl rounded-4xl hover:bg-[#485935]">Register</Link>
                </div>
            </div>
        </div>
    );
};

export default Navbar;