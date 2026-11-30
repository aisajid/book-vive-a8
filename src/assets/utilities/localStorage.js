// for read books:
const getDataForReadList =()=>{
    const booksId = localStorage.getItem('readList');
    if(booksId){
        return JSON.parse(booksId);
    }
    return [];
}

const saveDataForReadList = (id)=>{
    const ReadBooks = getDataForReadList();
    if(!(ReadBooks.includes(id))){
    ReadBooks.push(id);
    localStorage.setItem('readList', JSON.stringify(ReadBooks));
    }
}


// for whishlist books:
const getDataForWishlist =()=>{
    const booksId = localStorage.getItem('wishList');
    if(booksId){
        return JSON.parse(booksId);
    }
    return [];
}

const saveDataForWishlist= (id)=>{
    const WishlistBooks = getDataForWishlist();
    if(!(WishlistBooks.includes(id))){
    WishlistBooks.push(id);
    localStorage.setItem('wishList', JSON.stringify(WishlistBooks));
    }
}

const removeWishBookFromLocal = (id) => {
    const booksId = getDataForWishlist();
    const UpdatedBookIds = booksId.filter(i => i!== id);
    localStorage.setItem('wishList', UpdatedBookIds);

}



export {getDataForReadList, saveDataForReadList, saveDataForWishlist, getDataForWishlist, removeWishBookFromLocal}