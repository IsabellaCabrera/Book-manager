import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {saveEdit } from "../redux/slices/bookSlice";
import { useNavigate } from "react-router";
import type { RootState } from "../redux/store";

export const EditBook = () => {
  const book = useSelector((state: RootState) => state.bookState.book);
  const [form, setForm] = useState({
    id: book.id,
    author: book.author,
    title: book.title,
    year: book.year,
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleForm = (e: React.ChangeEvent<HTMLInputElement>) => {
    // el handle form maneja solo los cambios del input del form
    setForm({ ...form, [e.target.name]: e.target.value }); // el target.name es la key y el value pues el value del input
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form);
    dispatch(saveEdit(form));
    navigate("/");
  };

  return (
    <>
    <h1> Edit your Book</h1>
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
