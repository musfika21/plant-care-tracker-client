import React, { useContext } from 'react';
import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { AuthContext } from '../Context/AuthContext';
import { ToastContainer } from 'react-toastify';

const MainLayout = () => {
    const {theme} = useContext(AuthContext);
    return (
        <>
            <Navbar/>
            <div className={`${theme  && 'dark'} min-h-[calc(100vh-427px)]`}>
                <Outlet/>
                <ToastContainer/>
            </div>
            <Footer/>
        </>
    );
};

export default MainLayout;

// min-h-[calc(100vh-255px)]