import { NavLink } from "react-router";


const Header = () => {
    return (
        <div className="max-w-7xl w-full mx-auto mb-12">
            <div className="navbar bg-base-100">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 z-1 mt-3 w-52 p-2 shadow gap-5 text-lg text-nav-list rounded-lg focus:bg-brand ">
                            <li><NavLink to='/'>Home</NavLink></li>
                            <li><NavLink to='/listedbooks'>Listed Books</NavLink></li>
                            <li><NavLink to='/pagestoread'>Pages to Read</NavLink></li>
                            <li><NavLink to='/contact'>Contact Us</NavLink></li>
                            <li><NavLink to='/about'>About Us</NavLink></li>
                        </ul>
                    </div>
                    <a className="btn btn-ghost text-xl md:text-3xl font-bold hover:bg-transparent shadow-none border-none">Book Vibe</a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 text-lg text-nav-list round-lg gap-4 focus-visible:bg-brand">
                        <li><NavLink to='/'>Home</NavLink></li>
                        <li><NavLink to='/listedbooks'>Listed Books</NavLink></li>
                        <li><NavLink to='/pagestoread'>Pages to Read</NavLink></li>
                        <li><NavLink to='/contact'>Contact Us</NavLink></li>
                        <li><NavLink to='/about'>About Us</NavLink></li>
                    </ul>
                </div>
                <div className="navbar-end md:gap-4">
                    <a className="btn bg-brand font-semibold text-white rounded-lg md:text-lg">Sign in</a>
                    <a className="btn bg-sky font-semibold text-white rounded-lg md:text-lg ">Sign up</a>
                </div>
            </div>
        </div>
    );
};

export default Header;