import React from 'react';
import { FcGoogle } from 'react-icons/fc';
import useAuth from '../../hooks/useAuth';
import { useLocation, useNavigate } from 'react-router';
import Swal from 'sweetalert2';

const SocialLogin = () => {
    const { signInWithGoogle } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state || '/';

    const handleGoogleSignIn = () => {
        signInWithGoogle()
            .then(result => {
                Swal.fire({
                    icon: 'success',
                    title: 'Login Successful!',
                    text: `Welcome back, ${result.user.displayName || 'User'} 🎉`,
                    showConfirmButton: false,
                    timer: 1500
                });
                setTimeout(() => {
                    navigate(from);
                }, 1500);
            })
            .catch(error => {
                Swal.fire({
                    icon: 'error',
                    title: 'Login Failed',
                    text: error.message,
                });
                console.error(error);
            });
    };

    return (
        <div>
            {/* Google */}
            <button onClick={handleGoogleSignIn} className="btn btn-outline w-full flex items-center justify-center gap-2">
                <FcGoogle size={20} />
                Login with Google
            </button>
            {/* <ToastContainer position="top-right" autoClose={3000} /> */}
        </div>
    );
};

export default SocialLogin;