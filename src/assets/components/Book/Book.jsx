import { LuStar } from "react-icons/lu";
import { Link } from "react-router";

const Book = ({book}) => {

    const {bookId, bookName, image, rating, tags, author, category} = book;

    return (
        <Link to={`/book/${bookId}`}>
        <div className=" flex flex-col p-6 rounded-2xl text-left border-borderStock border-2 h-full min-h-137.5">
          
            <div className="mb-6 h-60 bg-bookBg rounded-2xl flex flex-col items-center justify-center">
                <img src={image} alt="" className="w-36 h-44 object-contain"/>
            </div>
          <div className="grow w-full"></div>
            <div className="space-y-4">
                <div className="text-brand flex gap-3 items center font-medium text-sm flex-wrap">
                    {
                     tags.map((tag, idx) => <li className="bg-tagBg list-none p-1 md:px-3 md:py-1 rounded-4xl" key={idx}>{tag}</li>)   
                    }
                </div>
              
    
                <h4 className="title text-2xl font-bold text-bannerTitle">{bookName}</h4>
                <p className="text-nav-list font-medium mb-4">By : {author}</p>
              
                <div className="flex justify-between pt-4 border-t-2 border-dashed border-borderStock">
                   <p className="text-nav-list font-medium text-base">{category}</p>
                   <p className=" text-nav-list font-medium text-base flex gap-2 items-center">{rating} <LuStar className="w-4 h-4"></LuStar></p>
                </div>

            </div>

            
        </div>
        </Link>
    );
};

export default Book;