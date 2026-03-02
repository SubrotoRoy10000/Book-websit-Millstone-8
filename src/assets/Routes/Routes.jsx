import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../Pages/Root/Root';
import Errorpage from '../Pages/Errorpage/Errorpage';
import Home from '../Pages/Home/Home';
import BookDetiles from '../Pages/BookDetils/BookDetiles';
import About from '../Components/About';
import BookDetails from '../Pages/BookDetils/BookDetiles';
import ReadList from '../Pages/Readlist/ReadList';


export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        errorElement: <Errorpage />,
        children: [
            {
                index: true,
                loader: async () => {
                    const res = await fetch('https://raw.githubusercontent.com/ProgrammingHero1/boi-poka-Book-Vibe-Resources/refs/heads/main/data/booksData.json');
                    return res.json(); // 👈 this was missing
                },
                path: "/",
                Component: Home,

            },
            {
                path: '/about',
                Component: About,
            },
            {
                path: 'readlist',
                Component: ReadList
            },
            {
                path: '/bookDetels/:id',
                Component: BookDetails,
                loader: async ({ params }) => {
                    const res = await fetch('https://raw.githubusercontent.com/ProgrammingHero1/boi-poka-Book-Vibe-Resources/refs/heads/main/data/booksData.json');
                    const books = await res.json();
                    // ✅ ID দিয়ে specific book খুঁজে বের করো
                    const book = books.find(b => b.bookId == params.id);
                    return book;
                }
            }
        ]
    }

]);

