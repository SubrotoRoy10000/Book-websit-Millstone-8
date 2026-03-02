import React from 'react';
import { Star } from 'lucide-react';
import { Link } from 'react-router';

const Book = ({ singleBooks }) => {
    const { image, tags, bookName, author, category, rating } = singleBooks;

    return (
        <Link to={`/bookDetels/${singleBooks.bookId}`}>

            <div className="bg-white rounded-2xl border border-gray-200 p-4 flex flex-col gap-4">

                {/* Cover image */}
                <div className="bg-[#F3F3F3] rounded-xl flex items-center justify-center py-8">
                    <img
                        src={image}
                        alt={`Cover of ${bookName}`}
                        className="h-40 object-contain"
                    />
                </div>

                {/* Body */}
                <div className="flex flex-col gap-2 px-1">

                    {/* Tags */}
                    <div className="flex gap-2 flex-wrap">
                        {tags.map((tag, idx) => (
                            <span
                                key={idx}
                                className="text-xs font-medium text-[#23BE0A] bg-[#23BE0A]/10 px-3 py-1 rounded-full"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    {/* Title */}
                    <h2 className="text-lg font-bold text-gray-900 leading-snug">
                        {bookName}
                    </h2>

                    {/* Author */}
                    <p className="text-sm text-gray-500">By : {author}</p>

                    {/* Divider */}
                    <hr className="border-dashed border-gray-300 my-1" />

                    {/* Footer */}
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-600">{category}</span>
                        <div className="flex items-center gap-1 text-sm font-medium text-gray-600">
                            {rating}
                            <Star size={14} className="text-gray-500" />
                        </div>
                    </div>

                </div>
            </div>
        </Link>
    );
};

export default Book;