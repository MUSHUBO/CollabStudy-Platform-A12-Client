import axios from 'axios';
import React from 'react';
import useAuth from './useAuth';
import { getIdToken } from 'firebase/auth';


const axiosSecure = axios.create({
    baseURL: `http://localhost:3000`
});

const useAxiosSecure = () => {
    const { user } = useAuth();

    axiosSecure.interceptors.request.use(async config => {
        if (user) {
            const token = await getIdToken(user);
            config.headers.authorization = `Bearer ${token}`;
        } return config;
    }, error => {
        return Promise.reject(error);
    });
    return axiosSecure;
};

export default useAxiosSecure;