import React, { useContext } from 'react';
import { AuthContext } from '../Context/AuthContext';
import Lottie from 'lottie-react';
import plant from '../assets/lottiefiles/plant.json'

const TopPlantCareMistakes = () => {

  const { theme } = useContext(AuthContext)

  const mistakes = [
    "Overwatering plants too frequently",
    "Not enough sunlight for indoor plants",
    "Using the wrong type of soil",
    "Ignoring signs of pests and diseases",
    "No regular pruning or cleaning",
  ];

  return (
    <div className='max-11/12 mx-auto'>
      <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold dark-03 text-center poetsen">🌱 Top Plant Care Mistakes</h2>
      <div className='flex flex-col md:flex-row items-center justify-between'>
        <div className='max-w-1/3 flex-1'>
          <Lottie animationData={plant} />
        </div>
        <section className="px-4 dynapuff flex-1">
          <ul className="space-y-4 max-w-2xl mx-auto">
            {mistakes.map((mistake, index) => (
              <li key={index} className={`${theme ? 'bg-[#78757576]' : 'bg-[#FBFBFB]'} shadow-md rounded-xl p-4 border-l-4 border-[#485935]`}>
                <p className={`${theme ? 'dark-01' : 'text-gray-700'} text-xs  sm:text-sm md:text-sm lg:text-base xl:text-lg`}>❌ {mistake}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default TopPlantCareMistakes;
