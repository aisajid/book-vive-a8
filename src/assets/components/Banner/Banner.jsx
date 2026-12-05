import { useNavigate } from 'react-router';
import bannerBook from '../../Images/bannerBook.png'


const Banner = () => {

    const navigate = useNavigate();

    const handleViewTheList =() =>{
        navigate('/listedbooks');
    }
    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row gap-20 justify-around items-center bg-bannerBg p-6 md:px-28 md:py-20 rounded-3xl mx-auto">
            <div>
                <h2 className="mb-12 title text-bannerTitle font-bold text-5xl md:text-6xl">Books to freshen up <br /> your bookshelf</h2>
                <button onClick={handleViewTheList} className="btn bg-brand text-white px-7 py-6 text-xl font-bold rounded-lg">View The List</button>
              </div>
              <div className='max-w-80'>
                    <img src={bannerBook} alt="" className='object-contain max-w-48 md:max-w-80 w-full' />  
              </div>          
        </div>
        </div>
    );
};

export default Banner;