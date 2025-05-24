import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import PlantCard from './PlantCard';

const PlantContainer = ({ plants, setPlants }) => {
    const [recentPlants, setRecentPlants] = useState([]);

    useEffect(() => {
        if (Array.isArray(plants)) {
            setRecentPlants(plants.slice(-6));
        }
    }, [plants]);

    return (
        <div className='my-10 max-w-11/12 mx-auto'>
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold dark-03 mb-6 text-center poetsen">🌱 Plants</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                {recentPlants.length > 0 ? (
                    recentPlants.map((plant) => (
                        <PlantCard
                            key={plant._id}
                            plant={plant}
                            plants={plants}
                            setPlants={setPlants}
                        />
                    ))
                ) : (
                    <p className="text-center col-span-3">No plants available.</p>
                )}
            </div>
            <div className='flex justify-center gap-5 mt-10'>
                <Link to='/all-Plants'>
                    <button className='btn bg-[#485935] hover:bg-[#92A267] border-none'>See All Plants</button>
                </Link>
                <Link to='/add-Plant'>
                    <button className='btn bg-[#485935] hover:bg-[#92A267] border-none'>Add Plants</button>
                </Link>
            </div>
        </div>
    );
};

export default PlantContainer;