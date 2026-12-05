import { Link } from "react-router";
import { CiLocationOn } from "react-icons/ci";
import { BsPeople } from "react-icons/bs";
import { MdOutlineInsertPageBreak } from "react-icons/md";



const DisplayListedBook = ({book}) => {
const {bookId, bookName, image, rating, tags, author, category, yearOfPublishing,publisher, totalPages } = book;

    return (
        
        
        <div className="p-6 rounded-2xl text-left border-borderStock border-2 flex flex-col md:flex-row gap-6">
            <div className="mb-6 h-60 bg-bookBg rounded-2xl flex items-center justify-center md:w-60">
                <img src={image} alt="" className="max-w-36 w-full h-44  object-contain"/>
            </div>
            <div className=" space-y-4">
                <h4 className="title text-2xl font-bold text-bannerTitle">{bookName}</h4>
                <p className="text-nav-list font-medium mb-4">By : {author}</p>
                <div className="flex gap-3 items-center text-base flex-wrap">
                    <li className="text-nav-list font-bold list-none py-1">Tags </li>
                    {
                     tags.map((tag, idx) => <li className="bg-tagBg font-medium text-brand list-none px-3 py-1 rounded-4xl" key={idx}>#{tag}</li>)   
                    }
                    <li className="text-nav-list font-bold list-none py-1 flex items-center gap-1 flex-nowrap"><CiLocationOn className="text-xl"></CiLocationOn> <span>Year of Publishing: </span> <span>{yearOfPublishing}</span> </li>
                </div>
                <div className="flex justify-between md:justify-start md:gap-6">
                    <li className="list-none flex items-center text-page gap-1"><BsPeople className="text-lg"></BsPeople> <span>Publisher: {publisher}</span></li>
                    <li className="list-none flex items-center text-page gap-1"><MdOutlineInsertPageBreak className="text-lg"></MdOutlineInsertPageBreak> <span>Pages: {totalPages}</span></li>
                </div>
                <div className="flex items-center pt-4 border-t-2 border-borderStock gap-3 flex-wrap justify-center md:justify-start">
                   <p className="rounded-4xl px-5 py-2 text-base bg-categoryBg text-categoryText">Category: {category}</p>
                   <p className="rounded-4xl px-5 py-2 text-base bg-ratingBg text-ratingText">Rating: {rating}</p>
                   
                   <Link to={`/book/${bookId}`}><button className="text-lg font-medium text-white bg-brand rounded-4xl px-5 py-2">View Details</button></Link>
                </div>

            </div>

            
        </div>
        
    );
};

export default DisplayListedBook;