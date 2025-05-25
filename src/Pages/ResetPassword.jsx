import React, { useContext, useState } from 'react';
import { AuthContext } from '../Context/AuthContext';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router';

const ResetPassword = () => {
    const { resetPassword, theme } = useContext(AuthContext);
    const navigate = useNavigate();
    const [errorMessage, setErrorMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleResetPassword = (e) => {
        e.preventDefault();
        setIsLoading(true);
        const form = e.target;
        const formData = new FormData(form);
        const { email } = Object.fromEntries(formData);

        if (!email) {
            setErrorMessage('Email is required');
            setIsLoading(false);
            toast.error('Email is required', {
                position: 'top-right',
                className: 'bg-red-100 text-red-800 border border-red-300 font-medium rounded-lg shadow-md px-4 py-3',
                icon: '❌',
            });
            return;
        }

        resetPassword(email)
            .then(() => {
                setIsLoading(false);
                Swal.fire({
                    title: 'Password Reset Email Sent',
                    text: 'Check your inbox (and spam folder) for the reset link.',
                    icon: 'success',
                    draggable: true,
                    timer: 2000,
                    showConfirmButton: false
                }).then(() => {
                    navigate('/login', { replace: true });
                });
            })
            .catch((error) => {
                setIsLoading(false);
                setErrorMessage(error.message);
                toast.error(error.message, {
                    position: 'top-right',
                    className: 'bg-red-100 text-red-800 border border-red-300 font-medium rounded-lg shadow-md px-4 py-3',
                    icon: '❌',
                });
            });
    };

    return (
        <section className="px-4 mx-auto max-w-7xl dynapuff mt-10">
            <div className="w-full py-6 mx-auto md:w-3/5 lg:w-2/5">
                <h1 className={`mb-1 text-xl font-medium text-center ${theme ? 'text-gray-100' : 'text-gray-800'} md:text-3xl poetsen`}>Reset Your Password</h1>
                <p className={`mb-2 text-sm font-normal text-center ${theme ? 'text-gray-50' : 'text-gray-700'} md:text-base`}>
                    Enter your email to receive a password reset link.
                </p>
                <p className={`mb-2 text-sm font-normal text-center ${theme ? 'text-gray-50' : 'text-gray-700'} md:text-base`}>
                    Remembered your password? <Link to="/login" className="text-[#93A267] ml-1 font-bold hover:text-[#CADBB7]">Login</Link>
                </p>
                <form onSubmit={handleResetPassword} className="mt-8 space-y-4">
                    <label className="block">
                        <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-50' : 'text-gray-700'} poetsen`}>Your Email</span>
                        <input
                            className={`form-input ${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`}
                            type="email"
                            name="email"
                            placeholder="Enter Your Email"
                            inputMode="email"
                            required
                        />
                    </label>
                    {errorMessage && <p className="text-red-500">{errorMessage}</p>}
                    <input
                        type="submit"
                        className="w-full bg-[#93A267] sour-gummy py-2 rounded-lg md:text-lg text-white hover:bg-[#485935] cursor-pointer"
                        value={isLoading ? 'Sending...' : 'Send Reset Link'}
                        disabled={isLoading}
                    />
                </form>
                <p className="my-5 text-xs font-medium text-center text-gray-500">
                    By clicking "Send Reset Link" you agree to our
                    <span className="text-[#485935] hover:text-[#93A267]"> Terms of Service </span>
                    and
                    <a href="#" className="text-[#485935] hover:text-[#93A267]"> Privacy Policy</a>.
                </p>
            </div>
        </section>
    );
};

export default ResetPassword;