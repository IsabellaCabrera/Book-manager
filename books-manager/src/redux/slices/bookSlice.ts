import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Book {
  id: string;
  title: string;
  author: string;
  year?: number;
}

type InitialState = {
  books: Book[];
  book: Book;
};

const initialState: InitialState = {
  books: [],
  book: { id: "", title: "", author: "", year: 0 },
};

export const Books = createSlice({
  name: "books",
  initialState,

  reducers: {
    saveBooks: (state, action: PayloadAction<Book[]>) => {
      state.books = action.payload;
    },
    addBook: (state, action: PayloadAction<Book>) => {
      state.books = [...state.books, action.payload];
    },
    deleteBook: (state, action: PayloadAction<Book>) => {
      state.books = state.books.filter((book) => book.id !== action.payload.id);
    },
    bookToEdit: (state, action: PayloadAction<Book>) => {
      state.book = action.payload;
    },
    saveEdit: (state, action: PayloadAction<Book>) => {
      state.books = state.books.map((book) =>
        book.id === action.payload.id
          ? {
              ...book,
              title: action.payload.title,
              author: action.payload.author,
              year: action.payload.year,
            }
          : book
      );
    },
  },
});

export const { saveBooks, addBook, deleteBook, bookToEdit, saveEdit  } = Books.actions;
export default Books.reducer;
