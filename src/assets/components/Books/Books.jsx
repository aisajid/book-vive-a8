import { useEffect, useState } from "react";
import Book from "../Book/Book";

const Books = () => {
    const [books, setBooks] = useState([]);

    useEffect(()=>{
        fetch('books.json')
        .then(res => res.json())
        .then(data =>setBooks(data));

    } ,[]);

    return (
        <div className="text-center mt-28 max-w-7xl mx-auto">
           <h3 className="title font-bold text-4xl text-bannerTitle mb-9">Books</h3> 
           <div className="grid container mx-auto grid-cols-1 md:grid-cols-3 gap-6 px-2">
            {
                books.map(book => <Book key={book.bookId} book ={book}></Book> )
            }
           </div>
        </div>
    );
};

export default Books;