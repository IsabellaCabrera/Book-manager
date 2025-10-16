import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { bookToEdit, deleteBook, saveBooks } from "../redux/slices/bookSlice";
import type { RootState } from "../redux/store";
import { useNavigate } from "react-router";

interface responseBook {
  key: string;
  author_name: string;
  title: string;
  first_publish_year: number;
}

export const BookList = () => {
  const books = useSelector((state: RootState) => state.bookState.books);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const getBooks = async () => {
      if (books.length > 0) return;
      try {
        const datos = await fetch(
          " https://openlibrary.org/search.json?q=King"
        ).then((res) => res.json());
        console.log(datos.docs);

        const books = datos.docs.map((book: responseBook) => ({
          id: book.key,
          author: book.author_name[0],
          title: book.title,
          year: book.first_publish_year,
        }));
        dispatch(saveBooks(books));
      } catch (error) {}
    };
    getBooks();
  }, []);

  return (
    <>
      <h1> BookList</h1>
      <button onClick={() => navigate("/addbook")}> Add Book</button>
      {books.map((book) => (
        <article>
          <h1>{book.title}</h1>
          <p>{book.author}</p>
          <p>{book.year}</p>
          <button onClick={() => dispatch(deleteBook(book))}>Elminar</button>
          <button
            onClick={() => {
              dispatch(bookToEdit(book));
              navigate("/editbook");
            }}
          >
            Edit
          </button>
        </article>
      ))}
    </>
  );
};
