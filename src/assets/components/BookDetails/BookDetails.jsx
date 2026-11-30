import { useLoaderData, useParams } from "react-router";
import { getDataForReadList, getDataForWishlist, removeWishBookFromLocal, saveDataForReadList, saveDataForWishlist } from "../../utilities/localStorage";
import { ToastContainer, toast } from 'react-toastify';

const BookDetails = () => {

    const books = useLoaderData();

    const {id} = useParams();
    const book = books.find(b => b.bookId === parseInt(id));

    const {author, bookName, category, image, publisher, rating, review, tags, totalPages, yearOfPublishing, bookId} = book;

     
    
   


    const handleReadList = id =>{
       const readList = getDataForReadList();
       const wishList = getDataForWishlist();
        if(wishList.includes(id)){
            removeWishBookFromLocal(id);
        };

         if(readList.includes(id)){
            toast.error('You have Already Read this book');
        }
        else{
            saveDataForReadList(id);
            toast.success('Books Added to Read List')
        }
        
    }

    const handleWishlist = id =>{
        const readList = getDataForReadList();
       const wishList = getDataForWishlist();
       if(readList.includes(id)){
        toast.error('You have Already Read this book');
       }
       else if(wishList.includes(id)){
        toast.error('You have Already Added this book on Wishlist')
       }
       else if(!readList.includes(id)){
        saveDataForWishlist(id);
        toast.success('Books Added to Wish List');
    }
    }


    return (
        <div className="mx-2">
            <div className= "grid grid-cols-1 md:grid-cols-2 gap-6 container mx-auto">
                <div className="bg-bookBg rounded-2xl flex justify-center items-center">
            <img src={image} alt="" className="max-w-md w-full object-contain max-h-125" />
            </div> 
            <div className="">
            <h3 className="title font-bold mb-4 text-4xl text-bannerTitle">{bookName}</h3>
            <p className="text-nav-list text-xl font-medium mb-6">By: {author}</p>
            <div className="py-4 border-y-2 border-borderStock mb-6">
               <p className="text-nav-list text-xl font-medium">{category}</p> 
            </div>
            <p className="text-reviewText font mb-8"><span className="text-nav-list font-bold">Review : </span> {review}  </p>
            <div className="text-brand flex gap-4 items-center font-medium mb-6 flex-wrap">
                <li className="text-nav-list font-bold list-none">Tags </li>
                    {
                     tags.map((tag, idx) => <li className="bg-tagBg list-none px-4 py-2 rounded-4xl" key={idx}>#{tag}</li>)   
                    }
                </div>

                <div className="pt-6 border-t-2 border-borderStock space-y-6 grid grid-cols-2">
                    <p className="text-reviewText">Number of Pages: </p>
                    <p className="font-semibold text-bannerTitle">{totalPages}</p>
                    <p className="text-reviewText">Publisher: </p>
                    <p className="font-semibold text-bannerTitle">{publisher}</p>
                    <p className="text-reviewText">Year of Publishing:</p>
                    <p className="font-semibold text-bannerTitle">{yearOfPublishing}</p>
                    <p className="text-reviewText">Rating:</p>
                    <p className="font-semibold text-bannerTitle">{rating}</p>

                </div>
                <div>
                    <button onClick={()=>handleReadList(bookId)} className="btn text-lg font-medium text-bannerTitle border-2 rounded-lg border-borderStock px-7 py-5 mr-4">Read</button>
                    <button onClick={()=>handleWishlist(bookId)} className="btn px-7 py-5 bg-sky text-white text-lg font-semibold rounded-lg">Whishlist</button>
                </div>

            </div>  
                </div>
                <ToastContainer />        
        </div>
    );
};

export default BookDetails;