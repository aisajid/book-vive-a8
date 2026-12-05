import { useState } from "react";
import { RiArrowDropDownLine } from "react-icons/ri";
import { getDataForReadList, getDataForWishlist } from "../../utilities/localStorage";
import { useLoaderData } from "react-router";
import DisplayListedBook from "../DisplayListedBook/DisplayListedBook";


const ListedBooks = () => {

    const books = useLoaderData();

    const storedReadIds = getDataForReadList();
    const storedWishIds = getDataForWishlist();

    const [displayReadBook, setDisplayReadBook] = useState([]);
    const [displayWishBook, setDisplayWishBook] = useState([]);
    const [readBooks] = useState(() => {
        if (storedReadIds.length) {
            const rBooks = books.filter(book => storedReadIds.includes(book.bookId));
            setDisplayReadBook(rBooks);
            return rBooks;
        }
    });

    const [wishBooks] = useState(() => {
        if (storedWishIds.length) {
            const wBooks = books.filter(book => storedWishIds.includes(book.bookId));
            setDisplayWishBook(wBooks);
            return wBooks;
        }
    });


    const handleFilter = (filterText) => {
        if (filterText === 'rating') {
            const sortedReadData = [...readBooks].sort((a, b) => b.rating - a.rating);
            setDisplayReadBook(sortedReadData);
            const sortedWishData = [...wishBooks].sort((a, b) => b.rating - a.rating);
            setDisplayWishBook(sortedWishData);
        }
        else if (filterText === 'pages') {
            const sortedReadData = [...readBooks].sort((a, b) => b.totalPages - a.totalPages);
            setDisplayReadBook(sortedReadData);

            const sortedWishData = [...wishBooks].sort((a, b) => b.totalPages - a.totalPages);
            setDisplayWishBook(sortedWishData);
        }

        else if (filterText === 'publishYear') {
            const sortedReadData = [...readBooks].sort((a, b) => b.yearOfPublishing - a.yearOfPublishing);
            setDisplayReadBook(sortedReadData);

            const sortedWishData = [...wishBooks].sort((a, b) => a.yearOfPublishing - b.yearOfPublishing);
            setDisplayWishBook(sortedWishData);
        }


    };


    return (
        <div className="max-w-7xl mx-auto">
            <div className="bg-bannerBg py-9 rounded-2xl mb-8 text-center" >
                <h3 className="text-3xl font-bold text-bannerTitle title">Book</h3></div>
            <div className="flex justify-center mb-20">

                <div className="dropdown dropdown-center">
                    <div tabIndex={0} role="button" className="btn m-1 flex items-center text-white font-semibold text-lg rounded-lg py-5 px-6 gap-2 bg-brand">Sort by<RiArrowDropDownLine></RiArrowDropDownLine></div>
                    <ul tabIndex={-1} className="dropdown-content menu bg-filterBg rounded-box z-1 w-36 py-2 px-0 shadow-sm">
                        <li onClick={() => handleFilter('rating')}><a className="text-nav-list">Rating</a></li>
                        <li onClick={() => handleFilter('pages')}><a className="text-nav-list">Number of pages</a></li>
                        <li onClick={() => handleFilter('publishYear')}><a className="text-nav-list">Publisher year</a></li>
                    </ul>
                </div>
            </div>

            {/* name of each tab group should be unique */}
            <div className="px-2 mx-auto">
                <div className="tabs tabs-lift">
                <input type="radio" name="my_tabs_3" className="tab rounded-t-lg text-lg font-semibold" aria-label="Read Books" defaultChecked />
                <div className="tab-content bg-base-100 border-base-300 rounded-lg p-6">
                    <div className="grid grid-cols-1 gap-6 container mx-auto">
                        {
                            displayReadBook.map(book => <DisplayListedBook key={book.bookId} book={book}></DisplayListedBook>)
                        }
                    </div>
                </div>

                <input type="radio" name="my_tabs_3" className="tab rounded-t-lg text-lg font-semibold" aria-label="Wishlist Books" />
                <div className="tab-content bg-base-100 border-base-300 rounded-lg p-6">
                    <div className="grid grid-cols-1 gap-6 container mx-auto">
                        {
                            displayWishBook.map(book => <DisplayListedBook key={book.bookId} book={book}></DisplayListedBook>)
                        }
                    </div>
                </div>

            </div>
            </div>

        </div>
    );
};

export default ListedBooks;