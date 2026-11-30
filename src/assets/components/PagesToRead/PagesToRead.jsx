import { useLoaderData } from "react-router";
import { getDataForReadList } from "../../utilities/localStorage";
import BChart from "../BChart/BChart";

const PagesToRead = () => {

    const books = useLoaderData();

    const storedReadBookIds = getDataForReadList() || [];

    const readBooks = books.filter(book =>
        storedReadBookIds.some(
            id => String(id) === String(book.bookId)
        )
    );

    return (
        <div className="container mx-auto">
            <BChart data={readBooks} />
        </div>
    );
};

export default PagesToRead;