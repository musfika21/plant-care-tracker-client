import React, { useContext } from 'react';
import { AuthContext } from '../Context/AuthContext';

const plants = [
    {
        name: "Snake Plant",
        description: "Extremely low-maintenance and thrives in low light.",
        image: "https://i.ibb.co/chVnQbbd/snake.jpg",
    },
    {
        name: "Spider Plant",
        description: "Fast-growing and purifies indoor air.",
        image: "https://i.ibb.co/nM14Cn0Z/spider.jpg",
    },
    {
        name: "Pothos",
        description: "Can grow in water or soil, very forgiving plant.",
        image: "https://i.ibb.co/Qvvmjrgr/potho.jpg",
    },
];

const BeginnerFriendlyPlants = () => {

    const { theme } = useContext(AuthContext);

    return (
        <section className="max-w-11/12 mx-auto py-10 dynapuff">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold dark-03 mb-6 text-center poetsen">🌿 Beginner-Friendly Plants</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {plants.map((plant, index) => (
                    <div key={index} className="bg-[#cde6af28] rounded-xl shadow p-4 hover:shadow-lg transition">
                        <img src={plant.image} alt={plant.name} className="w-full object-cover rounded-md mb-4" />
                        <h3 className={`text-sm md:text-lg font-semibold ${theme ? "dark-03" : "dark-04"}`}>{plant.name}</h3>
                        <p className={` ${theme ? "dark-02" : "dark-03"} text-xs md:text-sm`}>{plant.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default BeginnerFriendlyPlants;
