import React, { useContext, useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router";// For routing to details page
import { AuthContext } from "../Context/AuthContext";

const AllPlants = () => {
    const { theme } = useContext(AuthContext)
    // const plants = useLoaderData();
    // console.log(user)
    const [selectedCategory, setSelectedCategory] = useState('');
    const [plants, setPlants] = useState([]);

    // load specific category according careLevel
    useEffect(() =>{
        fetch(`https://plant-care-tracker-server-navy.vercel.app/allPlants?careLevel=${selectedCategory}`)
        .then((res) => res.json())
        .then((data) =>{
            console.log(data)
                    setPlants(data)
    
        })
    }, [setPlants, selectedCategory])

    const handleCategoryChange = (event) => {
        console.log(event.target.value);
        setSelectedCategory(event.target.value);
    };




    return (
        <section className="px-4 py-10 max-w-6xl mx-auto">
            <h1 className={`text-3xl font-bold ${theme ? 'dark-02' : 'dark-04'} mb-6 text-center poetsen`}>🌱 All Plants</h1>

            <div className="max-w-1/5 my-5 sour-gummy">
                <label className={`text-sm mb-1 block ${theme ? 'dark' : ''} font-medium`}>
                    Filter by Care level
                </label>
                <div className="min-w-[200px]">
                    <select
                        className={`block w-full rounded-md px-2 py-1 border border-[#] shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50 disabled:cursor-not-allowed disabled:bg-secondary ${theme  ? "bg-gray-50 text-gray-500" : "bg-gray-500 text-gray-50"} `}
                        name="selectedCategory"
                        value={selectedCategory}
                        onChange={handleCategoryChange}
                    >
                        <option value="">Select</option>
                        <option value="easy">Easy</option>
                        <option value="moderate">Moderate</option>
                        <option value="difficult">Difficult</option>
                    </select>
                </div>
            </div>

            <div className="overflow-x-auto">

                <table className="min-w-full  ${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB] border-2 dynapuff">
                    <thead className="bg-green-100 text-green-800 text-left sour-gummy text-xl">
                        <tr>
                            <th className="py-3 px-4">Plant Name</th>
                            <th className="py-3 px-4">Category</th>
                            <th className="py-3 px-4">Watering Frequency</th>
                            <th className="py-3 px-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {plants.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="text-center py-8 text-gray-500">
                                    No plants found.
                                </td>
                            </tr>
                        ) : (
                            plants.map((plant) => (
                                <tr key={plant._id} className={`border-t  ${theme ? 'hover:bg-[#cadbb78f] hover:text-black' : 'hover:bg-[#485935] hover:text-[#FBFBFB] text-black'} cursor-pointer`}>
                                    <td className="py-3 px-4">{plant.plantName}</td>
                                    <td className="py-3 px-4 capitalize">{plant.category}</td>
                                    <td className="py-3 px-4">{plant.wateringFrequency}</td>
                                    <td className="py-3 px-4">
                                        <Link
                                            to={`/plant-Details/${plant._id}`}
                                            className="bg-[#93A267] hover:bg-[#485935] text-white py-1 px-3 rounded-md text-sm"
                                        >
                                            View Details
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
};

export default AllPlants;
