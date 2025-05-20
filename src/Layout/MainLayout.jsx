import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MainLayout = () => {
    return (
        <>
            <Navbar/>
            <div className=''>
                <Outlet/>
            </div>
            <Footer/>
        </>
    );
};

export default MainLayout;

// min-h-[calc(100vh-255px)]