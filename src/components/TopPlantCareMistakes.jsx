import React from 'react';

const TopPlantCareMistakes = () => {
  const mistakes = [
    "Overwatering plants too frequently",
    "Not enough sunlight for indoor plants",
    "Using the wrong type of soil",
    "Ignoring signs of pests and diseases",
    "No regular pruning or cleaning",
  ];

  return (
    <section className="py-10 px-4 md:px-10 dynapuff">
      <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold dark-03 mb-6 text-center poetsen">🌱 Top Plant Care Mistakes</h2>
      <ul className="space-y-4 max-w-3xl mx-auto">
        {mistakes.map((mistake, index) => (
          <li key={index} className="bg-white shadow-md rounded-xl p-4 border-l-4 border-[#485935]">
            <p className="text-gray-700 text-xs  sm:text-sm md:text-sm lg:text-base xl:text-lg">❌ {mistake}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default TopPlantCareMistakes;
