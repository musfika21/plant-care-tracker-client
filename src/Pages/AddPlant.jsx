import React, { useContext } from 'react';
import Swal from 'sweetalert2';
import { AuthContext } from '../Context/AuthContext';
import { useNavigate } from 'react-router';

const AddPlant = ({ setPlants }) => {
    const { theme, user } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleAddPlant = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newPlant = Object.fromEntries(formData);

        fetch('https://plant-care-tracker-server-navy.vercel.app/plants', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify({ ...newPlant, userName: user.displayName, userEmail: user.email })
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.insertedId) {
                    setPlants((prevPlants) => [
                        ...prevPlants,
                        { ...newPlant, _id: data.insertedId, userName: user.displayName, userEmail: user.email }
                    ]);
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Plant Added Successfully",
                        showConfirmButton: false,
                        timer: 1500
                    });
                    navigate('/');
                } else {
                    Swal.fire({
                        position: "top-end",
                        icon: "error",
                        title: "Failed to add plant",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            })
            .catch((error) => {
                console.error('Error:', error);
                Swal.fire({
                    position: "top-end",
                    icon: "error",
                    title: "Failed to add plant",
                    showConfirmButton: false,
                    timer: 1500
                });
            });
    };

    return (
        <div className='py-6'>
            <div className={`max-w-3xl mx-auto p-6 ${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} shadow rounded-xl my-10 dynapuff`}>
                <h2 className={`text-2xl font-bold ${theme ? 'dark-02' : 'dark-04'} mb-6 text-center poetsen`}>🌿 Add a New Plant</h2>

                <form onSubmit={handleAddPlant} className="space-y-5">
                    <label className="block">
                        <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Plant Photo URL</span>
                        <input className={`${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} type="text" placeholder="Photo URL" name="photo" required />
                    </label>

                    <label className="block">
                        <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Enter Plant Name</span>
                        <input className={`${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} type="text" placeholder="Plant Name" name="plantName" required />
                    </label>

                    <label className="block">
                        <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Plant Category</span>
                        <select name="category" required className={`select ${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`}>
                            <option value="">Select Category</option>
                            <option value="succulent">Succulent</option>
                            <option value="fern">Fern</option>
                            <option value="flowering">Flowering</option>
                            <option value="bonsai">Bonsai</option>
                            <option value="tropical">Tropical</option>
                        </select>
                    </label>

                    <label className="block">
                        <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Plant Description</span>
                        <textarea name="description" placeholder="Description" required className={`textarea ${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935] resize-none`} />
                    </label>

                    <label className="block">
                        <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Care Level</span>
                        <select name="careLevel" required className={`select ${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`}>
                            <option value="">Select Plant's Care Level</option>
                            <option value="easy">Easy</option>
                            <option value="moderate">Moderate</option>
                            <option value="difficult">Difficult</option>
                        </select>
                    </label>

                    <label className="block">
                        <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Watering Frequency</span>
                        <input type="text" name="wateringFrequency" placeholder="(e.g., every 3 days)" required className={`${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} />
                    </label>

                    <label className="block">
                        <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Last Watering Date</span>
                        <input type="date" name="lastWatered" required className={`${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} />
                    </label>

                    <label className="block">
                        <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Next Watering Date</span>
                        <input type="date" name="nextWatering" required className={`${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} />
                    </label>

                    <label className="block">
                        <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Health Status</span>
                        <input type="text" name="healthStatus" placeholder="Health Status" required className={`${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} />
                    </label>

                    <label className="block">
                        <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Your Name</span>
                        <input className={`${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} type="text" placeholder="Enter your name" disabled defaultValue={user.displayName} name="userName" />
                    </label>

                    <label className="block">
                        <span className={`block mb-1 text-sm md:text-lg font-medium ${theme ? 'text-gray-100' : 'text-gray-700'} poetsen`}>Your Email</span>
                        <input className={`${theme ? 'bg-[#2E2D2E]' : 'bg-[#FBFBFB]'} w-full p-2 border border-gray-200 focus:outline-[#485935]`} type="email" placeholder="Enter your email" disabled defaultValue={user.email} name="userEmail" />
                    </label>

                    <input type="submit" className="w-full bg-[#93A267] sour-gummy py-2 rounded-lg md:text-lg text-white hover:bg-[#485935] cursor-pointer" value="Add Plant" />
                </form>
            </div>
        </div>

    );
};

export default AddPlant;