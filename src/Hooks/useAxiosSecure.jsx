import axios from 'axios';
import React from 'react';
import UseAuth from './UseAuth';
 
const instance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

const useAxiosSecure = () => {
  const { user } = UseAuth();

  React.useEffect(() => {
    const interceptor = instance.interceptors.request.use(
      (config) => {
        if (user?.accessToken) {
          config.headers.Authorization = `Bearer ${user.accessToken}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    return () => {
      instance.interceptors.request.eject(interceptor);
    };
  }, [user]);

  return instance;
};

export default useAxiosSecure;
