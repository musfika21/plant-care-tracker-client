import React, { useContext } from "react";
import { Link, useLoaderData } from "react-router";// For routing to details page
import { AuthContext } from "../Context/AuthContext";

const AllPlants = () => {
    const{theme} = useContext(AuthContext)
    const plants = useLoaderData();
    console.log(plants)
    
    return (
        <section className="px-4 py-10 max-w-6xl mx-auto">
            <h1 className={`text-3xl font-bold ${theme? 'dark-02' : 'dark-04'} mb-6 text-center poetsen`}>🌱 All Plants</h1>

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
                                <tr key={plant._id} className={`border-t  ${theme? 'hover:bg-[#cadbb78f] hover:text-black' : 'hover:bg-[#485935] hover:text-[#FBFBFB] text-black'} cursor-pointer`}>
                                    <td className="py-3 px-4">{plant.plantName}</td>
                                    <td className="py-3 px-4 capitalize">{plant.category}</td>
                                    <td className="py-3 px-4">{plant.wateringFrequency}</td>
                                    <td className="py-3 px-4">
                                        <Link
                                            to={`/plants/${plant._id}`}
                                            className="bg-green-600 hover:bg-green-700 text-white py-1 px-3 rounded-md text-sm"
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
