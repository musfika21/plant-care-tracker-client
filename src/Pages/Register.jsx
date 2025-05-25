import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import Swal from 'sweetalert2';
import { useState } from 'react';
import { toast } from 'react-toastify';

const Register = () => {

    const { createUser, theme, updateUserInfo, setUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const [errorMessage, setErrorMessage] = useState('');

    const validationOfPassword = (password) => {
        if (!password) {
            return "Password is Required";
        } if (password.length < 6) {
            return "Password must be 6 character"
        } if (!/[a-z]/.test(password)) {
            return "Password must contain at least one lowercase letter";
        } if (!/[A-Z]/.test(password)) {
            return "Password must contain at least one uppercase letter";
        }
    }

    const handleSignUp = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        const { email, password, name, photo, ...userProfile } = Object.fromEntries(formData)

        console.log(email, password, userProfile, name, photo)
        const validatePassword = validationOfPassword(password);
        if (validatePassword) {
            setErrorMessage(validatePassword);
            return;
        }

        // create user
        createUser(email, password)
            .then((result) => {
                const user = result.user;

                // Update user profile
                updateUserInfo(user, { displayName: name, photoURL: photo })
                    .then(() => {
                        setUser((currentUser) =>{
                            currentUser.displayName = name;
                            currentUser.photoURL = photo;
                            navigate('/');
                            Swal.fire({
                                title: "Successfully Registered",
                                icon: "success",
                                draggable: true
                            });
                        })
                    })
            })
            .catch((error) => {
                setErrorMessage(error.message);
                toast.error(error.message, {
                    position: "top-right",
                    className: "bg-red-100 text-red-800 border border-red-300 font-medium rounded-lg shadow-md px-4 py-3",
                    icon: "❌",
                });
            })
    }


    return (
        <div className='py-5'>
            <section className="px-4 mx-auto max-w-7xl dynapuff mt-10">
                <div className="w-full py-6 mx-auto md:w-3/5 lg:w-2/5">
                    <h1 className={`mb-1 text-xl font-medium text-center ${theme ? "text-gray-100" : "text-gray-800"} md:text-3xl poetsen`}>Create your Free Account</h1>
                    <p className={`mb-2 text-sm font-normal text-center ${theme ? "text-gray-50" : "text-gray-700"} md:text-base`}>
                        Already have an account?
                        <Link to="/login" className="text-[#93A267] ml-1 font-bold hover:text-[#CADBB7] ">Login</Link>
                    </p>
                    <form
                        onSubmit={handleSignUp}
                        className="mt-8 space-y-4">
                        {/* name */}
                        <label className="block">
                            <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? "text-gray-50" : "text-gray-700"} poetsen`}>Name</span>
                            <input className={`form-input ${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} type="text" name='name' placeholder="Enter Your Name" required />
                        </label>
                        {/* photo */}
                        <label className="block">
                            <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? "text-gray-50" : "text-gray-700"} poetsen`}>Photo URL</span>
                            <input className={`form-input ${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} type="text" name='photo' placeholder="Enter Your Photo URL" />
                        </label>
                        {/* email */}
                        <label className="block">
                            <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? "text-gray-50" : "text-gray-700"} poetsen`}>Your Email</span>
                            <input className={`form-input ${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} type="email" name='email' placeholder="Enter Your Email" inputmode="email" required />
                        </label>
                        {/* password */}
                        <label className="block">
                            <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? "text-gray-50" : "text-gray-700"} poetsen`}>Create a password</span>
                            <input className={`form-input ${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} type="password" name='password' placeholder='Password' required />
                        </label>
                        {
                            errorMessage &&
                            <p className='text-red-500'>{errorMessage}</p>
                        }
                        {/* sign uo button */}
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

        </div>
    );
};

export default Register;