import React, { useContext } from 'react';
import { Link } from 'react-router';
import logo from '../assets/logo.png'
import { AuthContext } from '../Context/AuthContext';

const ErrorPage = () => {

    const { theme } = useContext(AuthContext)

    return (
        <div className='py-4 dynapuff'>
            <section className="px-4 mx-auto max-w-7xl">
                <div className="grid items-center w-full grid-cols-1 gap-10 mx-auto md:w-4/5 lg:grid-cols-2 xl:gap-32">
                    <div>
                        <p className={`mb-2 text-xs font-semibold tracking-wide ${theme ? "text-gray-200" : "text-gray-500"} uppercase`}>Error 404</p>
                        <h1 className={`mb-4 text-2xl font-extrabold leading-tight tracking-tight text-left ${theme ? "text-gray-100" : "text-gray-900"} md:text-4xl poetsen`}>Oops! The page you're looking for isn't here.</h1>
                        <p className={`mb-5 text-base text-left ${theme ? "text-gray-200" : "text-gray-800"} md:text-xl`}>You might have the wrong address, or the page may have moved.</p>
                        <Link to='/' href="#" className="w-full mb-2 btn sm:w-auto sm:mb-0 bg-[#92A267] hover:bg-[#485935] border-none">Back to homepage</Link>
                    </div>
                    <div>
                        <div className="w-full h-full py-5 rounded-lg flex items-center justify-center">
                            <img className='' src={logo} />
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default ErrorPage;