import React from 'react';
import { NavLink } from 'react-router';
import "./navLinks.css"
import { Link } from 'react-router';
import CollabStudyLogo from '../CollabStudyLogo/CollabStudyLogo';
import useAuth from '../../../hooks/useAuth';

const Navbar = () => {
    const { user, logOut } = useAuth();

    const handleLogout = () => {
        logOut().catch(err => console.error(err));
    };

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

            <div className="navbar-end gap-3">
                {!user ? (
                    <Link to="/auth/login" className="btn btn-primary btn-sm">Login</Link>
                ) : (
                    <div className="flex items-center gap-3">
                        {/* Profile Dropdown for Small Devices */}
                        <div className="dropdown dropdown-end">
                            <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                                <div className="w-10 rounded-full">
                                    {user.photoURL ? (
                                        <img src={user.photoURL} alt="Profile" />
                                    ) : (
                                        <FaUserCircle className="text-3xl" />
                                    )}
                                </div>
                            </label>
                            <ul tabIndex={0} className="menu dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-48 lg:hidden">
                                <li><Link to="/dashboard">Dashboard</Link></li>
                                <li><button onClick={handleLogout}>Logout</button></li>
                            </ul>
                        </div>

                        {/* Dashboard & Logout for Large Screen */}
                        <div className="hidden lg:flex gap-2 items-center">
                            <Link to="/dashboard" className="btn btn-sm btn-outline">Dashboard</Link>
                            <button onClick={handleLogout} className="btn btn-sm btn-error text-white">Logout</button>
                        </div>
                    </div>
                )}
            </div>

        </div>
    );
};

export default Navbar;