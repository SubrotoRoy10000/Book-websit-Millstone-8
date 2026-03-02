import React from 'react';
import { useLoaderData } from 'react-router';
import { addStoreDB } from '../../../Utility/addToDb';

const BookDetails = () => {
    const book = useLoaderData();

    const handleMarkAsRead = id => {
        addStoreDB(id)
    }
    const handleWishtList = id => {

    }


    if (!book) return <p className="text-center text-red-500 mt-10">Book not found!</p>;

    return (
        <div className="max-w-4xl mx-auto px-4 py-10">
            <div className="flex flex-col md:flex-row gap-10 bg-white rounded-2xl shadow-xl p-8">

                {/* Image */}
                <div className="flex-shrink-0 flex justify-center">
                    <img
                        src={book.image}
                        alt={book.bookName}
                        className="w-56 h-80 object-cover rounded-xl shadow-md"
                    />
                </div>

                {/* Details */}
                <div className="flex flex-col gap-3 flex-1">
                    <h2 className="text-3xl font-bold text-gray-800">{book.bookName}</h2>
                    <p className="text-gray-500 text-sm">✍️ By <span className="font-medium">{book.author}</span></p>

                    {/* Category */}
                    <span className="w-fit bg-green-100 text-green-700 text-sm px-3 py-1 rounded-full">
                        📚 {book.category}
                    </span>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                        {book.tags?.map((tag, i) => (
                            <span key={i} className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full">
                                #{tag}
                            </span>
                        ))}
                    </div>

                    {/* Review */}
                    <p className="text-gray-600 text-sm leading-relaxed">{book.review}</p>

                    {/* Info Grid */}
                    <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 border-t pt-4 mt-2">
                        <p>📄 <span className="font-semibold">Pages:</span> {book.totalPages}</p>
                        <p>🏢 <span className="font-semibold">Publisher:</span> {book.publisher}</p>
                        <p>📅 <span className="font-semibold">Year:</span> {book.yearOfPublishing}</p>
                        <p>⭐ <span className="font-semibold">Rating:</span> {book.rating} / 5</p>
                    </div>

                    {/* Bookmark Button */}
                    <div className='flex gap-4'>
                        <button onClick={() => handleMarkAsRead(book.bookId)} className="mt-4 w-fit bg-yellow-400 hover:bg-yellow-500 text-white font-semibold px-6 py-2 rounded-lg transition">
                            Mark as list
                        </button>
                        <button className="mt-4 w-fit bg-yellow-400 hover:bg-yellow-500 text-white font-semibold px-6 py-2 rounded-lg transition">
                            Add to wishlist
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default BookDetails;