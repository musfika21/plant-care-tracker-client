import React, { useContext } from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

const Login = () => {

    const { loginUser, GoogleLogin, GitHubLogin, theme } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogin = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        const { email, password, ...userProfile } = Object.fromEntries(formData);
        console.log(email)
        loginUser(email, password)
            .then((result) => {
                Swal.fire({
                    title: "Successfully Logged in",
                    icon: "success",
                    draggable: true
                });
                navigate(location.state || "/");
            })

            .catch((error) => {
                toast.error(`Something Wrong${error.message}`, {
                    position: "top-right",
                    className: "bg-red-100 text-red-800 border border-red-300 font-medium rounded-lg shadow-md px-4 py-3",
                    icon: "❌",
                });
            })
    }

    const handleGoogleLogin = () => {
        GoogleLogin()
            .then((result) => {
                Swal.fire({
                    title: "Successfully Logged in",
                    icon: "success",
                    draggable: true
                });
            })
            .catch((error) => {
                toast.error(`Something Wrong${error.message}`, {
                    position: "top-right",
                    className: "bg-red-100 text-red-800 border border-red-300 font-medium rounded-lg shadow-md px-4 py-3",
                    icon: "❌",
                });
            })
    }

    const handleGitHubLogin = () => {
        GitHubLogin()
            .then((result) => {
                Swal.fire({
                    title: "Successfully Logged in",
                    icon: "success",
                    draggable: true
                });
            })
            .catch((error) => {
                toast.error(`Something Wrong${error.message}`, {
                    position: "top-right",
                    className: "bg-red-100 text-red-800 border border-red-300 font-medium rounded-lg shadow-md px-4 py-3",
                    icon: "❌",
                });
            })
    }

    return (
        <div className='py-5'>
            <section className="px-4 mx-auto max-w-7xl dynapuff my-10 ">
                <div className="w-full py-6 mx-auto md:w-3/5 lg:w-2/5">
                    <h1 className={`mb-1 text-xl font-medium text-center ${theme ? "text-gray-100" : "text-gray-800"} md:text-3xl poetsen`}>Login Now</h1>
                    <p className={`mb-2 text-sm font-normal text-center ${theme ? "text-gray-50" : "text-gray-700"} md:text-base`}>
                        Don't have an account?
                        <Link to="/register" className="text-[#93A267] ml-1 font-bold hover:text-[#CADBB7]">Register Now</Link>
                    </p>
                    <form
                        onSubmit={handleLogin}
                        className="mt-8 space-y-4">
                        <label className="block">
                            <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? "text-gray-50" : "text-gray-700"} poetsen`}>Your Email</span>
                            <input className={`form-input ${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} type="email" name='email' placeholder="Enter Your Email" inputmode="email" required />
                        </label>
                        <label className="block">
                            <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? "text-gray-50" : "text-gray-700"} poetsen`}>Your Password</span>
                            <input className={`form-input ${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} type="password" name='password' placeholder='Enter Your Password' required />
                        </label>
                        <div className="my-2">
                            <Link to='/reset-Password' className={`block mb-1 text-sm md:text-lg font-medium ${theme ? "text-gray-50" : "text-gray-700"} hover:underline poetsen`}>Forgot password</Link>
                        </div>
                        <input type="submit" className="w-full bg-[#93A267] sour-gummy py-2 rounded-lg md:text-lg text-white hover:bg-[#485935] cursor-pointer" value="Login" />
                    </form>

                    <div className='flex gap-4'>
                        {/* google sign in */}
                        <button
                            onClick={handleGoogleLogin}
                            className="flex items-center justify-center gap-1 bg-[#93A267] sour-gummy text-white py-2 md:text-lg w-full mt-3 rounded-lg hover:bg-[#485935] cursor-pointer">
                            <FaGoogle />
                            Login with Google
                        </button>

                        {/* github sign in */}
                        <button
                            onClick={handleGitHubLogin}
                            className="flex items-center justify-center gap-1 bg-[#93A267] sour-gummy text-white py-2 md:text-lg w-full mt-3 rounded-lg hover:bg-[#485935] cursor-pointer">
                            <FaGithub />
                            Login with GitHub
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Login;