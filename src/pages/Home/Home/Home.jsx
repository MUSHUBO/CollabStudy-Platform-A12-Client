import React from 'react';
import Banner from '../Banner/Banner';
import OurServices from '../OurServices/OurServices';
import ClientFeedback from '../ClientFeedback/ClientFeedback';

const Home = () => {
    return (
        <div>
            <section className='Banner section'>
                <Banner></Banner>
            </section>
            <section className='Available study session section'>

            </section>
            <section className='Service section'>
                <OurServices></OurServices>
            </section>
            <section className='section'>
                <ClientFeedback></ClientFeedback>
            </section>
        </div>
    );
};

export default Home;