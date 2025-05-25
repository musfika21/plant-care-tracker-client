import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import { Link } from "react-router";
import { FaRegEdit } from "react-icons/fa";
import DeleteButton from "../components/DeleteButton";
import PlantCard from '../components/PlantCard'

const MyPlants = () => {
    const { theme, user } = useContext(AuthContext);
    //   const{ _id, plantName} = user;
    const userEmail = user?.email;

    const [plant, setPlant] = useState([]);

    // load specific category according careLevel
    useEffect(() => {
        fetch(`https://plant-care-tracker-server-navy.vercel.app/myPlants?email=${userEmail}`)
            .then((res) => res.json())
            .then((data) => {
                console.log(data);
                setPlant(data);
            });
    }, [setPlant, userEmail]);
    return (
        <div>
            <section className="max-w-6xl mx-auto px-4 py-10 mt-10">
                <h2 className={`text-3xl font-bold ${theme ? 'dark-02' : 'dark-04'} mb-6 text-center poetsen`}>
                    🌿 My Plants
                </h2>

                {plant.length === 0 ? (
                    <div>
                        <p className={`text-center ${theme ? "text-gray-200" : "text-gray-500"}`}>You haven't added any plants yet.</p>
                        <div className="flex justify-center mt-3">
                            <Link to='/add-Plant'>
                                <button className='btn bg-[#485935] hover:bg-[#92A267] border-none'>Add Plants</button>
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {plant.map((p) => (
                            <div key={p._id} className={`rounded-2xl overflow-hidden shadow-lg transition hover:shadow-xl ${theme ? 'bg-[#2d2d2d] text-white' : 'bg-white text-black'}`}>
                                <img
                                    src={p.photo}
                                    alt={p.plantName}
                                    className="w-full h-48 object-cover"
                                />
                                <div className="p-5">
                                    <h3 className="text-xl font-semibold mb-1">{p.plantName}</h3>
                                    <p className="text-sm text-green-600 mb-1 capitalize">{p.category}</p>
                                    <p className="text-sm mb-2">💧 Water every <span className="font-semibold">{p.wateringFrequency}</span></p>

                                    <div className="flex justify-between items-center mt-4">
                                        <Link to={`/plant-Details/${p._id}`}><button className='btn bg-[#92A267] hover:bg-[#485935] border-none'><FcViewDetails />View More</button></Link>

                                        <div className="flex gap-2 items-center">
                                            <Link to={`/update-Plant/${p._id}`}><button className='btn bg-[#92A267] hover:bg-[#485935] border-none'><FaRegEdit />Update</button></Link>
                                            <DeleteButton id={p._id} setPlant={setPlant} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                        <div className="flex justify-center">

                            <button><Link to='/' href="#" className="w-full btn sm:w-auto sm:mb-0 bg-[#92A267] hover:bg-[#485935] border-none">Back to homepage</Link></button>
                        </div>
                    </div>
                )}
            </section>

        </div>

    )
};

export default MyPlants;
