import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router';
import Loader from '../../src/components/Loader';
import { AuthContext } from '../Context/AuthContext';

const PrivateRoutes = ({ children }) => {

    const { user, loading } = useContext(AuthContext);
    const location = useLocation();

    if (loading) {
        return <Loader />
    }

    if (!user) {
        return <Navigate state={location?.pathname} to='/login'></Navigate>
    }

    return children;
};

export default PrivateRoutes;