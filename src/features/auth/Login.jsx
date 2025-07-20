import Lottie from 'lottie-react';
import React from 'react';
import animation from '../../assets/Animations/form-animation.json'

const Login = () => {
    return (
        <div>
            <div>
                <Lottie animationData={animation} loop={true}></Lottie>
            </div>
            <div>
                Login form
            </div>
        </div>
    );
};

export default Login;