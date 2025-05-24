import React from "react";
import carousel1 from '../assets/carousel/water.jpg';
import carousel2 from '../assets/carousel/type.jpg';
import carousel3 from '../assets/carousel/grow.jpg';

const Carousel = () => {
    return (
        <div className="">
            <div className="carousel w-full h-6/12">
                {/* Slide 1 */}
                <div id="slide1" className="carousel-item relative w-full">
                    <img src={carousel1} className="w-full object-cover relative" />
                     <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-black to-gray-500 opacity-30 flex justify-center items-center"></div>
                    <div className="absolute inset-0 bg-opacity-40 flex flex-col justify-center items-center text-white px-4">
                        <h2 className="text-lg md:text-2xl lg:text-4xl xl:text-6xl font-bold mb-2 text-center poetsen">Don't Over water Your Plants!</h2>
                        <p className="text-xs md:text-sm lg:text-lg xl:text-xl max-w-xl text-center sour-gummy">
                            Most houseplants only need watering once a week. Always check the soil to avoid root rot.
                        </p>
                    </div>
                    <div className="absolute left-5 right-5 top-1/2 flex justify-between transform -translate-y-1/2">
                        <a href="#slide3" className="btn btn-circle">❮</a>
                        <a href="#slide2" className="btn btn-circle">❯</a>
                    </div>
                </div>

                {/* Slide 2 */}
                <div id="slide2" className="carousel-item relative w-full">
                    <img src={carousel2} className="w-full object-cover relative" />
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-black to-gray-500 opacity-30 flex justify-center items-center"></div>
                    <div className="absolute inset-0 bg-opacity-40 flex flex-col justify-center items-center text-white px-4">
                        <h2 className="text-lg md:text-2xl lg:text-4xl xl:text-6xl font-bold mb-2 text-center poetsen">Succulent or Fern?</h2>
                        <p className="text-xs md:text-sm lg:text-lg xl:text-xl max-w-xl text-center sour-gummy">
                            Succulents love dry soil and sunlight, while ferns thrive in moisture and shade. Pick the right one for your space!
                        </p>
                    </div>
                    <div className="absolute left-5 right-5 top-1/2 flex justify-between transform -translate-y-1/2">
                        <a href="#slide1" className="btn btn-circle">❮</a>
                        <a href="#slide3" className="btn btn-circle">❯</a>
                    </div>
                </div>

                {/* Slide 3 */}
                <div id="slide3" className="carousel-item relative w-full">
                    <img src={carousel3} className="w-full object-cover relative" />
                    <div className="absolute top-0 left-0 w-full h-full bg-black/50 flex justify-center items-center"></div>
                    <div className="absolute inset-0 bg-opacity-40 flex flex-col justify-center items-center text-white px-4">
                        <h2 className="text-lg md:text-2xl lg:text-4xl xl:text-6xl font-bold mb-2 text-center poetsen">Stay on Track with Plant Care</h2>
                        <p className="text-xs md:text-sm lg:text-lg xl:text-xl max-w-xl text-center sour-gummy">
                            Use this tracker to log watering, fertilizing, and health checks—keep your plants healthy and happy!
                        </p>
                    </div>
                    <div className="absolute left-5 right-5 top-1/2 flex justify-between transform -translate-y-1/2">
                        <a href="#slide2" className="btn btn-circle">❮</a>
                        <a href="#slide1" className="btn btn-circle">❯</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Carousel;
