import React from 'react';
import Carousel from '../components/Carousel';
import TopPlantCareMistakes from '../components/TopPlantCareMistakes';
import BeginnerFriendlyPlants from '../components/BeginnerFriendlyPlants';


const Home = () => {
    return (
        <div>
            <Carousel/>
            <TopPlantCareMistakes/>
            <BeginnerFriendlyPlants/>
        </div>
    );
};

export default Home;