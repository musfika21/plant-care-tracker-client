// import React, { useContext } from 'react';
// import { Navigate, useLocation } from 'react-router';
// import { AuthContext } from '../../contexts/AuthContext';
// import Loader from '../../src/components/Loader';

// const PrivateRoutes = ({ children }) => {

//     const {user, loading} = useContext(AuthContext);
//     const location = useLocation();

//     if(loading){
//         return <Loader/>
//     }
    
//     if(!user){
//         return <Navigate state={location?.pathname} to='/login'></Navigate>
//     }

//     return children;
// };

// export default PrivateRout;