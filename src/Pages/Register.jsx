import React from 'react';
import { Link } from 'react-router';

const Register = () => {
    return (
        <>
            <section className="px-4 mx-auto max-w-7xl dynapuff mt-10">
                <div className="w-full py-6 mx-auto md:w-3/5 lg:w-2/5">
                    <h1 className="mb-1 text-xl font-medium text-center text-gray-800 md:text-3xl poetsen">Create your Free Account</h1>
                    <p className="mb-2 text-sm font-normal text-center text-gray-700 md:text-base">
                        Already have an account?
                        <Link to="/login" className="text-[#93A267] ml-1 font-bold hover:text-[#CADBB7] ">Login</Link>
                    </p>
                    <form className="mt-8 space-y-4">
                        <label className="block">
                            <span className="block mb-1 text-sm md:text-lg font-medium text-gray-700 poetsen">Name</span>
                            <input className="form-input bg-[#FBFBFB] w-full p-2 border border-gray-200 focus:outline-[#485935]" type="text" placeholder="Enter Your Name" required />
                        </label>
                        <label className="block">
                            <span className="block mb-1 text-sm md:text-lg font-medium text-gray-700 poetsen">Your Email</span>
                            <input className="form-input bg-[#FBFBFB] w-full p-2 border border-gray-200 focus:outline-[#485935]" type="email" placeholder="Enter Your Email" inputmode="email" required />
                        </label>
                        <label className="block">
                            <span className="block mb-1 text-sm md:text-lg font-medium text-gray-700 poetsen">Create a password</span>
                            <input className="form-input bg-[#FBFBFB] w-full p-2 border border-gray-200 focus:outline-[#485935]" type="password" placeholder='Password' required />
                        </label>
                        <input type="submit" className="w-full bg-[#93A267] sour-gummy py-2 rounded-lg md:text-lg text-white hover:bg-[#485935] cursor-pointer" value="Sign Up" />
                    </form>

                    <p className="my-5 text-xs font-medium text-center text-gray-500">
                        By clicking "Sign Up" you agree to our
                        <span className="text-[#485935] hover:text-[#93A267]"> Terms of Service </span>
                        and
                        <a href="#" className="text-[#485935] hover:text-[#93A267]"> Privacy Policy</a>.
                    </p>
                </div>
            </section>

        </>
    );
};

export default Register;