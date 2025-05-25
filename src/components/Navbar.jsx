import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router';
import logo from '../assets/logo.png';
import { IoMenu, IoPersonCircleOutline, IoSunny } from 'react-icons/io5';
import { AuthContext } from '../Context/AuthContext';
import Swal from 'sweetalert2';
import { FaMoon } from 'react-icons/fa';

const Navbar = () => {

    const { user, logout, theme, toggleTheme } = useContext(AuthContext);
    // console.log(user?.photoURL)
    // console.log(user)

    const links = <>
        <li className='text-lg'>
            <NavLink
                className={({ isActive }) =>
                    isActive ? `underline underline-offset-8 ${theme ? 'dark-02' : 'dark-04'}` : ''
                }
                to='/'>
                Home
            </NavLink>
        </li>

        <li className='text-lg'>
            <NavLink
                className={({ isActive }) =>
                    isActive ? `underline underline-offset-8 ${theme ? 'dark-02' : 'dark-04'}` : ''
                }
                to='/all-Plants'>
                All Plants
            </NavLink>
        </li>

        <li className='text-lg'>
            <NavLink
                className={({ isActive }) =>
                    isActive ? `underline underline-offset-8 ${theme ? 'dark-02' : 'dark-04'}` : ''
                }
                to='/add-Plant'>
                Add Plant
            </NavLink>
        </li>

        <li className='text-lg'>
            <NavLink
                className={({ isActive }) =>
                    isActive ? `underline underline-offset-8 ${theme ? 'dark-02' : 'dark-04'}` : ''
                }
                to='/my-Plants'>
                My Plants
            </NavLink>
        </li>
    </>

    // sign out 
    const handleSignOut = () => {
        Swal.fire({
            title: "Logout Successful",
            icon: "success",
            draggable: true,
        });
        logout();
    }

    return (
        <div className={`sour-gummy py-4 ${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'}`}>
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
                        <img src={logo} />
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
                    <button
                        className="block text-xl mr-1 md:mr-3 cursor-pointer transition delay-75"
                        onClick={toggleTheme}
                    >
                        {theme ? <IoSunny /> : <FaMoon />}
                    </button>
                    {
                        user ? <>
                            <div className="dropdown dropdown-end">
                                <div tabIndex={0} role="button" className="avatar cursor-pointer flex justify-center items-center" title={user?.displayName}>
                                    <div className="w-13 md:w-15 lg: rounded-full">
                                        {
                                            user.photoURL ? (
                                                <img
                                                    className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 xl:w-24 xl:h-24 rounded-full border-2 lg:border-3 border-[#93A267]"
                                                    src={user.photoURL}
                                                    alt="profile picture"
                                                />
                                            ) : (
                                                <IoPersonCircleOutline
                                                    className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 xl:w-24 xl:h-24"
                                                />
                                            )
                                        }
                                    </div>
                                </div>
                                <ul
                                    tabIndex={0}
                                    className={`dropdown-content rounded-box z-1 mt-3 p-2 shadow w-25 bg-gray-300 text-black`}>
                                    <p className='md:text-lg'><Link to=''>Profile</Link></p>
                                    <button
                                        onClick={handleSignOut}
                                        className='dark-04 cursor-pointer'>
                                        Lot Out
                                    </button>
                                </ul>
                            </div>
                        </> : <>
                            <Link to='/login' className="btn bg-[#485935] hover:bg-[#92A267] border-none">Login</Link>

                            <Link to='/register' className="hidden md:flex items-center ml-3 bg-[#485935] text-white btn border-none text-center hover:bg-[#92A267]">Register</Link>
                        </>
                    }
                </div>
            </div>
        </div>
    );
};

export default Navbar;