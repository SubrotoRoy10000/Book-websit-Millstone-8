import { useState } from "react";

const getReadList = () => {
    const data = localStorage.getItem("readList");
    return data ? JSON.parse(data) : [];
};

const getWishList = () => {
    const data = localStorage.getItem("wishList");
    return data ? JSON.parse(data) : [];
};

function BookCard({ book }) {
    return (
        <div style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            marginBottom: "10px",
            background: "#f9f9f9"
        }}>
            <img
                src={book.image}
                alt={book.bookName}
                style={{ width: "60px", height: "80px", objectFit: "cover", borderRadius: "4px" }}
            />
            <div>
                <p style={{ margin: 0, fontWeight: "600" }}>{book.bookName}</p>
                <small>ID: {book.bookId}</small>
            </div>
        </div>
    );
}

function EmptyState({ message }) {
    return (
        <div style={{ textAlign: "center", padding: "30px", color: "#888" }}>
            <p>{message}</p>
        </div>
    );
}

export default function ReadList() {
    const [active, setActive] = useState("read");
    const readBooks = getReadList();
    const wishBooks = getWishList();
    const tabs = [
        { id: "read", label: "Read Books", count: readBooks.length },
        { id: "wish", label: "Wish List", count: wishBooks.length },
    ];
    const activeBooks = active === "read" ? readBooks : wishBooks;

    return (
        <div style={{ maxWidth: "500px", margin: "30px auto", fontFamily: "sans-serif" }}>
            <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActive(tab.id)}
                        style={{
                            flex: 1,
                            padding: "8px 0",
                            cursor: "pointer",
                            borderBottom: active === tab.id ? "2px solid #1976d2" : "2px solid transparent",
                            background: "transparent",
                            fontWeight: active === tab.id ? "600" : "500"
                        }}
                    >
                        {tab.label} ({tab.count})
                    </button>
                ))}
            </div>

            <div>
                {activeBooks.length === 0 ? (
                    <EmptyState message={active === "read" ? "No books read yet!" : "Wish list is empty!"} />
                ) : (
                    activeBooks.map(book => <BookCard key={book.bookId} book={book} />)
                )}
            </div>
        </div>
    );
}