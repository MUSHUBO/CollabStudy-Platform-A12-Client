import { useParams } from 'react-router';
import { useEffect, useState } from 'react';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import { FaCalendarAlt, FaClock, FaUser, FaStar, FaMoneyBillWave, } from 'react-icons/fa';
import { MdOutlineClose } from 'react-icons/md';

const SessionDetails = () => {
    const { id } = useParams();
    const axiosSecure = useAxiosSecure();
    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axiosSecure.get(`/sessions/${id}`).then((res) => {
            setSession(res.data);
            setLoading(false);
        });
    }, [axiosSecure, id]);

    if (loading) return <div className="text-center mt-10">Loading...</div>;
    if (!session) return <div className="text-center mt-10 text-red-500">No session found.</div>;

    const isClosed = new Date(session.registrationEnd) < new Date();

    return (
        <div className="min-h-screen bg-gradient-to-tr from-sky-50 via-white to-purple-100 py-10 px-4">

            {/* Hero Title */}
            <div className="text-center mb-8">
                <h1 className="text-4xl font-extrabold text-gray-800">{session.title}</h1>
                <p className="text-lg text-gray-500 flex justify-center items-center gap-2 mt-2">
                    <FaUser /> Tutor: {session.tutorName}
                </p>
                <div className="flex justify-center items-center text-yellow-500 gap-1 mt-1">
                    <FaStar />
                    <span className="text-sm">Avg Rating: 4.8</span>
                </div>
            </div>

            {/* Glass Card */}
            <div className="max-w-4xl mx-auto bg-white/60 backdrop-blur-md shadow-xl rounded-3xl p-8 space-y-8 border border-white/30">

                {/* Description */}
                <section>
                    <h2 className="text-xl font-semibold text-gray-800 mb-2">📚 Description</h2>
                    <p className="text-gray-700 leading-relaxed">{session.description}</p>
                </section>

                {/* Info Grid */}
                <section className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2 bg-white/80 p-4 rounded-xl shadow">
                        <FaCalendarAlt className="text-primary" />
                        <span>Reg Start: {new Date(session.registrationStart).toDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/80 p-4 rounded-xl shadow">
                        <FaCalendarAlt className="text-primary" />
                        <span>Reg End: {new Date(session.registrationEnd).toDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/80 p-4 rounded-xl shadow">
                        <FaCalendarAlt className="text-primary" />
                        <span>Class Start: {new Date(session.classStart).toDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/80 p-4 rounded-xl shadow">
                        <FaCalendarAlt className="text-primary" />
                        <span>Class End: {new Date(session.classEnd).toDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/80 p-4 rounded-xl shadow">
                        <FaClock className="text-primary" />
                        <span>Duration: {session.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/80 p-4 rounded-xl shadow">
                        <FaMoneyBillWave className="text-primary" />
                        <span>Fee: {session.regFee > 0 ? `$${session.regFee}` : 'Free'}</span>
                    </div>
                </section>

                {/* Book Now */}
                <div className="text-center pt-4">
                    {isClosed ? (
                        <button
                            disabled
                            className="px-6 py-3 bg-gray-400 text-white rounded-full flex items-center justify-center gap-2 mx-auto"
                        >
                            <MdOutlineClose className="text-lg" />
                            Registration Closed
                        </button>
                    ) : (
                        <button className="px-6 py-3 bg-primary text-white hover:bg-primary/90 font-semibold rounded-full">
                            Book Now
                        </button>
                    )}
                </div>
            </div>

            {/* Reviews */}
            <div className="max-w-4xl mx-auto mt-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">💬 Student Reviews</h2>
                <div className="space-y-4">
                    <div className="bg-white/80 p-4 rounded-xl shadow">
                        <p className="text-gray-800 font-medium">“One of the best sessions I’ve joined.”</p>
                        <div className="text-yellow-500 flex items-center gap-1 mt-1 text-sm">
                            <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
                            <span className="text-gray-500 ml-2">— Alice</span>
                        </div>
                    </div>
                    <div className="bg-white/80 p-4 rounded-xl shadow">
                        <p className="text-gray-800 font-medium">“Highly recommended. Great tutor!”</p>
                        <div className="text-yellow-500 flex items-center gap-1 mt-1 text-sm">
                            <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
                            <span className="text-gray-500 ml-2">— David</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SessionDetails;