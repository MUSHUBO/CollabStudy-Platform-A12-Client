import React from 'react';
import { NavLink } from 'react-router';
import "./navLinks.css"
import { Link } from 'react-router';
import CollabStudyLogo from '../CollabStudyLogo/CollabStudyLogo';

const Navbar = () => {

    const links = <>
        <NavLink to="/" className={({ isActive }) => isActive ? "link active" : "link"}>
            Home
        </NavLink>
        <NavLink to="/tutors" className={({ isActive }) => isActive ? "link active" : "link"}>
            Tutors
        </NavLink>
        <NavLink to="/study-sessions" className={({ isActive }) => isActive ? "link active" : "link"}>
            Study Sessions
        </NavLink>
    </>

    return (
        <div className="navbar w-11/12 mx-auto p-3">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <div>
                    <CollabStudyLogo></CollabStudyLogo>
                </div>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {links}
                </ul>
            </div>
            <div className="navbar-end">
                <Link to="/auth/login" className="btn btn-primary">
                    Login
                </Link>
            </div>
        </div>
    );
};

export default Navbar;