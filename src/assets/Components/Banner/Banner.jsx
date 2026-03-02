import React from 'react';
import booimg from '../../books.jpg';

const Banner = () => {
    return (
        <div className="bg-green-50  flex items-center px-6 py-12">
            <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center gap-10">

                {/* Left - Text */}
                <div className="flex-1 text-center md:text-left">
                    <h1 className="text-3xl md:text-5xl font-bold text-green-800 leading-tight mb-6">
                        Discover Your Next <span className="text-yellow-500">Favorite Book</span>
                    </h1>
                    <p className="text-gray-500 text-base md:text-lg mb-8 leading-relaxed">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi ratione eaque voluptates, quasi eius itaque dicta ea, aliquid porro commodi iusto nobis error ipsa.
                    </p>
                    <button className="bg-green-600 text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-green-700 transition-all duration-200 shadow-md">
                        Explore Books
                    </button>
                </div>

                {/* Right - Image */}
                <div className="flex-1 flex justify-center items-center">
                    <div className="w-72 h-80 md:w-96 md:h-[420px] rounded-2xl overflow-hidden shadow-2xl">
                        <img
                            src={booimg}
                            alt="Book img"
                            className="w-full h-full object-cover object-center"
                        />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Banner;