import React, { useState } from 'react';
import Carousel from '../components/Carousel';
import TopPlantCareMistakes from '../components/TopPlantCareMistakes';
import BeginnerFriendlyPlants from '../components/BeginnerFriendlyPlants';
import { useLoaderData } from 'react-router';
import PlantContainer from '../components/PlantContainer';


const Home = () => {

    const plantsCollection = useLoaderData();
    // console.log(plantsCollection)

    const [ plants, setPlants] = useState(plantsCollection)

    return (
        <div>
            <Carousel/>
            <PlantContainer
                plantsCollection = {plantsCollection}
                plants = {plants}
                setPlants = {setPlants}
            />
            <TopPlantCareMistakes/>
            <BeginnerFriendlyPlants/>
        </div>
    );
};

export default Home;