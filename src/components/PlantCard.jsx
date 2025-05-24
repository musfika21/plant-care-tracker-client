import React, { useContext } from 'react';
import { FaRegEdit } from 'react-icons/fa';
import { FcViewDetails } from 'react-icons/fc';
import { RiDeleteBin6Line } from 'react-icons/ri';
import { Link } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import DeleteButton from './DeleteButton';

const PlantCard = ({plant, plants, setPlants}) => {

    const{theme} = useContext(AuthContext);

    const {_id, plantName, photo, description} = plant;
     const cutDescription = description.slice(0, 46);
    // console.log(plant)
    return (
        <div>
            <div className={`w-full rounded-md shadow-md`}>
                <img src={photo} alt={plantName} className="object-cover object-center w-full rounded-t-md h-72 sm:h-78 md:h-85 lg:h-89 dark:bg-gray-500" />
                <div className={`${theme ? 'bg-gray-800' : 'bg-gray-50'} flex flex-col justify-between p-6 space-y-8`}>
                    <div className="space-y-2">
                        <h2 className="text-3xl font-semibold tracking-wide">{plantName}</h2>
                        <p className={`${theme ? 'text-gray-100' : 'text-gray-800'}`}>{cutDescription}...</p>
                    </div>
                    <div className='flex justify-between'>
                        <Link to={`/plant-Details/${_id}`}><button className='btn bg-[#92A267] hover:bg-[#485935] border-none'><FcViewDetails />View More</button></Link>
                        <Link to={`/update-Plant/${_id}`}><button className='btn bg-[#92A267] hover:bg-[#485935] border-none'><FaRegEdit />Update</button></Link>
                        <DeleteButton  id={_id} name={plantName} plants={plants} setPlants={setPlants}/>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlantCard;