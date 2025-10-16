import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addBook } from "../redux/slices/bookSlice";
import { useNavigate } from "react-router";

export const AddBook = () => {
  const [form, setForm] = useState({
    id: crypto.randomUUID(),
    author: "",
    title: "",
    year: 0,
  });

  const dispatch = useDispatch();
  const navigate =  useNavigate();

  const handleForm = (e: React.ChangeEvent<HTMLInputElement>) => {
    // el handle form maneja solo los cambios del input del form
    setForm({ ...form, [e.target.name]: e.target.value }); // el target.name es la key y el value pues el value del input
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form);
    dispatch(addBook(form))  
    navigate('/')

  };

  return (
    <>
       <h1> Add a book</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="author"
          placeholder="Author name"
          value={form.author}
          onChange={handleForm}
        />
        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={form.title}
          onChange={handleForm}
        />
        <input
          type="number"
          name="year"
          value={form.year}
          onChange={handleForm}
        />
        <button type="submit">Add</button>
      </form>
    </>
  );
};
