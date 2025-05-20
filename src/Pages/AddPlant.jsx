import React, { useContext, useState } from 'react';


const AddPlant = () => {
    return (
        <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded-xl mt-10 dynapuff">
            <h2 className="text-2xl font-bold text-green-700 mb-6 text-center poetsen">🌿 Add a New Plant</h2>
            <form onSubmit='' className="space-y-5">

                <label className="block">
                    <span className="block mb-1 text-sm md:text-lg font-medium text-gray-700 poetsen">Plant Photo URL</span>
                    <input className="form-input bg-[#FBFBFB] w-full p-2 border border-gray-200 focus:outline-[#485935]" type="text" placeholder="Photo URL" required />
                </label>

                <label className="block">
                    <span className="block mb-1 text-sm md:text-lg font-medium text-gray-700 poetsen">Enter Plant Name</span>
                    <input className="form-input bg-[#FBFBFB] w-full p-2 border border-gray-200 focus:outline-[#485935]" type="text" placeholder="Plant Name" required />
                </label>

                <label className='block'>
                    <span className="block mb-1 text-sm md:text-lg font-medium text-gray-700 poetsen">Plant Category</span>
                    <select name="category" onChange='' required className="select bg-[#FBFBFB] w-full p-2 border border-gray-200 focus:outline-[#485935]">
                        <option value="">Select Category</option>
                        <option value="succulent">Succulent</option>
                        <option value="fern">Fern</option>
                        <option value="flowering">Flowering</option>
                        <option value="bonsai">Bonsai</option>
                        <option value="tropical">Tropical</option>
                    </select>
                </label>


                <textarea name="description" onChange='' placeholder="Description" required className="textarea textarea-bordered w-full" />

                <select name="careLevel" onChange='' required className="select select-bordered w-full">
                    <option value="">Select Care Level</option>
                    <option value="easy">Easy</option>
                    <option value="moderate">Moderate</option>
                    <option value="difficult">Difficult</option>
                </select>

                <input type="text" name="wateringFrequency" placeholder="Watering Frequency (e.g., every 3 days)" required className="input input-bordered w-full" />

                <input type="date" name="lastWatered" required className="input input-bordered w-full" />
                <input type="date" name="nextWatering" required className="input input-bordered w-full" />

                <input type="text" name="healthStatus" placeholder="Health Status" required className="input input-bordered w-full" />

                <input type="email" name="userEmail" disabled className="input input-bordered w-full bg-gray-100" />
                <input type="text" name="userName" disabled className="input input-bordered w-full bg-gray-100" />

                <button type="submit" className="btn btn-success w-full">Add Plant</button>
            </form>
        </div>
    );
}
export default AddPlant;