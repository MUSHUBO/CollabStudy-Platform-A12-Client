import React from 'react';
import { FcGoogle } from 'react-icons/fc';
import useAuth from '../../hooks/useAuth';

const SocialLogin = () => {
    const {signInWithGoogle} = useAuth();

    const handleGoogleSignIn = () => {
        signInWithGoogle()
            .then(result => {
                console.log(result);
            })
            .catch(error => {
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