import React from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router';
import { FaGoogle } from 'react-icons/fa';

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = data => {
        console.log(data);
        // Handle login logic here
    };

    return (
        <div className="w-full bg-white p-8 rounded-xl shadow-xl">
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Login to CollabStudy</h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                    <label className="block mb-1 text-gray-600">Email</label>
                    <input
                        type="email"
                        {...register("email", { required: "Email is required" })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-blue-400"
                        placeholder="Enter your email"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                </div>

                <div>
                    <label className="block mb-1 text-gray-600">Password</label>
                    <input
                        type="password"
                        {...register("password", { required: "Password is required" })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-blue-400"
                        placeholder="Enter your password"
                    />
                    {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
                </div>

                <button
                    type="submit"
                    className="w-full bg-primary text-white py-2 rounded-md hover:bg-primary/90 transition-all duration-300"
                >
                    Login
                </button>
            </form>

            <div className="text-center mt-4">
                <p className="text-sm text-gray-600">
                    Don’t have an account?{' '}
                    <Link to="/register" className="text-primary hover:underline">Sign up</Link>
                </p>
            </div>

            <div className="flex items-center justify-center mt-4">
                <button className="flex items-center gap-2 border border-gray-300 rounded-md px-4 py-2 w-full justify-center hover:shadow">
                    <FaGoogle className="text-red-500" /> Continue with Google
                </button>
            </div>
        </div>
    );
};

export default Login;