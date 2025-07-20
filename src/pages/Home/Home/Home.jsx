import React from 'react';
import Banner from '../Banner/Banner';
import OurServices from '../OurServices/OurServices';

const Home = () => {
    return (
        <div>
            <section className='Banner section'>
                <Banner></Banner>
            </section>
            <section className='Available study session section'>

            </section>
            <section className='section1'>
                <OurServices></OurServices>
            </section>
            <section className='section2'>

            </section>
        </div>
    );
};

export default Home;