import React from 'react';
import { useLoaderData } from 'react-router';

const DetailsPlant = () => {

    const plant = useLoaderData();
    console.log(plant);

    return (
        <div>
            plant details
        </div>
    );
};

export default DetailsPlant;