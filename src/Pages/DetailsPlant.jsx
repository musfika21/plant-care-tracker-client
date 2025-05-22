import React, { useContext } from 'react';
import { Link, useLoaderData } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import { FcViewDetails } from 'react-icons/fc';
import { FaRegEdit } from 'react-icons/fa';
import { RiDeleteBin6Line } from 'react-icons/ri';

const DetailsPlant = () => {

    const { theme } = useContext(AuthContext);

    const plant = useLoaderData();
    // console.log(plant);
    const { _id, photo, plantName, category, description, careLevel, wateringFrequency, lastWatered, nextWatering, healthStatus, userName, userEmail } = plant;

    return (
        <div>
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 dynapuff">
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
                    {/* Image Section */}
                    <div className="w-full lg:w-1/2 h-64 sm:h-80 md:h-96 lg:h-auto">
                        <img
                            src={photo}
                            alt={plantName}
                            className="w-full h-full object-cover object-center"
                        />
                    </div>

                    {/* Details Section */}
                    <div className={`w-full lg:w-1/2 p-6 sm:p-8 md:p-10 ${theme ? 'bg-gradient-to-br from-green-50 to-[#2e2d2eb9]' : 'bg-gradient-to-br from-green-50 to-white'}`}>
                        <h2 className="text-2xl sm:text-3xl font-bold text-green-800 mb-2 poetsen">{plantName}</h2>
                        <p className="text-xs sm:text-sm font-medium text-green-700 mb-3 uppercase tracking-wide">
                            {category}
                        </p>

                        <p className="text-gray-700 text-sm sm:text-base mb-6">{description}</p>

                        <ul className={`space-y-2 text-sm sm:text-base ${theme ? 'text-gray-800' : 'text-gray-600'}`}>
                            <li>
                                <span className="font-semibold text-green-800">Care Level:</span>{' '}
                                <span className="capitalize">{careLevel}</span>
                            </li>
                            <li>
                                <span className="font-semibold text-green-800">Watering:</span> {wateringFrequency}
                            </li>
                            <li>
                                <span className="font-semibold text-green-800">Last Watered:</span> {lastWatered}
                            </li>
                            <li>
                                <span className="font-semibold text-green-800">Next Watering:</span> {nextWatering}
                            </li>
                            <li>
                                <span className="font-semibold text-green-800">Health Status:</span> {healthStatus}
                            </li>
                        </ul>

                        <div className="mt-6 pt-4 border-t border-green-100">
                            <p className={`text-xs sm:text-sm ${theme ? 'text-gray-800' : 'text-gray-500'}`}>Added by:</p>
                            <p className="text-sm sm:text-base font-medium text-green-700">{userName}</p>
                            <p className={`text-xs sm:text-sm ${theme ? 'text-gray-800' : 'text-gray-500'}`}>{userEmail}</p>
                        </div>
                        <div className='flex justify-between text-black mt-3'>
                            <Link to={`/plant-Details/${_id}`}><button className='btn bg-[#92A267] hover:bg-[#485935] border-none'><FcViewDetails />View More</button></Link>
                            <Link to={`/update-Plant/${_id}`}><button className='btn bg-[#92A267] hover:bg-[#485935] border-none'><FaRegEdit />Update</button></Link>
                            <button className='btn bg-[#92A267] hover:bg-[#485935] border-none'><RiDeleteBin6Line />Delete</button>
                        </div>
                    </div>

                </div>

            </section>
        </div>
    );
};

export default DetailsPlant;