import { Navigate } from 'react-router';
import UseAuth from '../Hooks/UseAuth';

const PrivateRoute = ({children}) => {
    const{user,loader}=UseAuth()
    if(loader){
        return <div className='mx-auto text-center mt-96'>
           
<span className="loading loading-ring loading-lg"></span>
<span className="loading loading-ring loading-lg"></span>
<span className="loading loading-ring loading-lg"></span>
<span className="loading loading-ring loading-lg"></span>
</div>
    }
    if(!user || !user?.email){
       return <Navigate to="/signup"></Navigate>
    }
    return (
        <div>
            {children}
        </div>
    );
};

export default PrivateRoute;