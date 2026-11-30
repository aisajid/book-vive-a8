import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Root from './assets/components/Root/Root';
import Home from './assets/components/Home/Home';
import ListedBooks from './assets/components/ListedBooks/ListedBooks';
import ErrorPage from './assets/components/ErrorPage/ErrorPage';
import BookDetails from './assets/components/BookDetails/BookDetails';
import PagesToRead from './assets/components/PagesToRead/PagesToRead';
import ContactUs from './assets/components/ContactUs/ContactUs';
import AboutUs from './assets/components/AboutUs/AboutUs';




let router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage/> ,
    children:[
      {
        path:"/",
        Component: Home,
      },
      {
        path:"/listedbooks",
        Component: ListedBooks,
        loader: ()=> fetch('../books.json'),
      },
      {
        path: "/book/:id",
        Component: BookDetails,
        loader: ()=> fetch('../books.json'),
      },
      {
        path:"/PagesToRead",
        Component: PagesToRead,
        loader: ()=> fetch('../books.json'),
      },
      {
        path:"/contact",
        Component: ContactUs,
      },
      {
        path:"/about",
        Component: AboutUs,
      },

    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>,
)
