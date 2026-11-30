import { Link, useRouteError } from "react-router";



const ErrorPage = () => {
    const error = useRouteError();
    console.log(error);
    return (  
        <div className="md:h-lvh flex flex-col justify-center items-center ">

            <h3 className="text-3xl font-extrabold mb-4">Oops!</h3>
            <p className="font-bold mb-4">Sorry, and unexpected error has occurred</p>

            <Link to='/'><button className="btn">Go To Home</button></Link>
            
        </div>
    );
};

export default ErrorPage;