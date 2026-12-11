import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom';
import { AuthContext } from './AuthProvider';

const PrivateRoute = ({children}) => {
  const {isLoggedIn, setIsLoggedIn} = useContext(AuthContext);
  
  return isLoggedIn?(
    children
  ):(
    <Navigate to={"/login"} />
  )
}

export default PrivateRoute