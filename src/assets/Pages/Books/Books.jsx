import Book from '../Book/Book';

const Books = ({ data }) => {
    // data jodi thikmoto na ashe, sheta handle korar jonno ekti check
    if (!data) {
        return <p className="text-center">Loading books...</p>;
    }

    return (
        <div>
            <h2 className='text-3xl font-bold text-center p-6'>Books</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {
                    data.map((book) => (
                        <Book
                            key={book.bookId}
                            singleBooks={book}
                        />
                    ))
                }
            </div>
        </div>
    );
};

export default Books;