import React, { useContext } from 'react';
import { AuthContext } from '../Context/AuthContext';
import Swal from 'sweetalert2';
import { useLoaderData, useNavigate } from 'react-router';

const UpdatePlant = () => {

    const plant = useLoaderData();
    const navigate = useNavigate();
    console.log(plant);
    const { _id, photo, plantName, category, description, careLevel, wateringFrequency, lastWatered, nextWatering, healthStatus, userName, userEmail } = plant;

    const { theme } = useContext(AuthContext);

    const handleUpdatePlant = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updatedPlant = Object.fromEntries(formData);

        // update plant in the database
        fetch(`https://plant-care-tracker-server-navy.vercel.app/plants/${_id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updatedPlant)
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.modifiedCount) {
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Plant's Data Updated Successful",
                        showConfirmButton: false,
                        timer: 1500
                    });
                    
                }
                navigate('/')
            })

    }

    return (
        <div className={`max-w-3xl mx-auto p-6 ${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} shadow rounded-xl my-10 dynapuff`}>
            <h2 className={`text-2xl font-bold ${theme ? 'dark-02' : 'dark-04'} mb-6 text-center poetsen`}>🌿 Update Plant</h2>

            <form onSubmit={handleUpdatePlant} className="space-y-5">

                {/* photo */}
                <label className="block">
                    <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Plant Photo URL</span>
                    <input className={`${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} type="text" placeholder="Photo URL" name='photo' defaultValue={photo} />
                </label>

                {/* name */}
                <label className="block">
                    <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Enter Plant Name</span>
                    <input className={`${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} type="text" placeholder="Plant Name" name='plantName' defaultValue={plantName} />
                </label>

                {/* category */}
                <label className='block'>
                    <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Plant Category</span>
                    <select name="category" defaultValue={category} className={`select ${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`}>
                        <option value="">Select Category</option>
                        <option value="succulent">Succulent</option>
                        <option value="fern">Fern</option>
                        <option value="flowering">Flowering</option>
                        <option value="bonsai">Bonsai</option>
                        <option value="tropical">Tropical</option>
                    </select>
                </label>

                {/* description */}
                <label className='block'>
                    <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Plant Description</span>
                    <textarea name="description" defaultValue={description} placeholder="Description" className={`textarea ${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935] resize-none`} />
                </label>

                {/* level */}
                <select name="careLevel" defaultValue={careLevel} className={`select ${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`}>
                    <option value="">Select Plant's Care Level</option>
                    <option value="easy">Easy</option>
                    <option value="moderate">Moderate</option>
                    <option value="difficult">Difficult</option>
                </select>

                {/* watering */}
                <label className='block'>
                    <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Watering Frequency</span>
                    <input type="text" name="wateringFrequency" placeholder=" (e.g., every 3 days)" className={`${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} defaultValue={wateringFrequency} />
                </label>

                {/* last date */}
                <label className='block'>
                    <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Last Watering Date</span>
                    <input type="date" name="lastWatered" defaultValue={lastWatered} className={`${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} />
                </label>

                {/* next date */}
                <label className='block'>
                    <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Next Watering Date</span>
                    <input type="date" name="nextWatering" defaultValue={nextWatering} className={`${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} />
                </label>

                {/* health status */}
                <label className='block'>
                    <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Watering Frequency</span>
                    <input type="text" name="healthStatus" defaultValue={healthStatus} placeholder="Health Status" className={`${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} />
                </label>

                {/* user name */}
                <label className="block">
                    <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Your Name</span>
                    <input className={`${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} defaultValue={userName} type="text" placeholder="Enter your name" name='userName' />
                </label>
                {/* user email */}
                <label className="block">
                    <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Your Email</span>
                    <input className={`${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} defaultValue={userEmail} type="email" placeholder="Enter your email" name='userEmail' />
                </label>


                <input type="submit" className="w-full bg-[#93A267] sour-gummy py-2 rounded-lg md:text-lg text-white hover:bg-[#485935] cursor-pointer" value="Update Plant" />
            </form>
        </div>
    );
};

export default UpdatePlant;