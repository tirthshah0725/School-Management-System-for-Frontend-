// Library.js
import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import axios from "axios";

import {
  LibraryContainer,
  Content,
  Title,
  AddBookForm,
  FormGroup,
  Label,
  Input,
  Button,
  BookList,
  BookItem,
  BookTitle,
  BookAuthor,
  ActionButton,
} from "../../styles/LibraryStyles";

const Library = () => {
  const [books, setBooks] = useState([]);

   const baseurl = import.meta.env.VITE_BASEURL;
  const fetchBooks = async () => {
    try {
      const response = await axios.get(
        `${baseurl}/api/v1/library/getall`
      );
      setBooks(response.data.books || []);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);


  const addBook = async (book) => {
    try {
      await axios.post(`${baseurl}/api/v1/library/create`, {
        bookname: book.title,
        author: book.author,
      });

      alert("Book Added Successfully");

      fetchBooks(); 
    } catch (error) {
      console.error("Error adding book:", error);
      alert("Error adding book");
    }
  };

 
  const handleBookPick = async (bookId) => {
    try {
      await axios.post(`${baseurl}/api/v1/library/pick`, {
        bookId,
        studentId: "student123",
      });

      alert("Book Picked Successfully");

      fetchBooks(); 
    } catch (error) {
      alert(error.response?.data?.message || "Error picking book");
    }
  };


  const handleBookReturn = async (bookId) => {
    try {
      await axios.post(`${baseurl}/api/v1/library/return`, {
        bookId,
        studentId: "student123",
      });

      alert("Book Returned Successfully");

      fetchBooks();
    } catch (error) {
      alert(error.response?.data?.message || "Error returning book");
    }
  };

  return (
    <LibraryContainer>
      <Sidebar />
      <Content>
        <Title>Library Management</Title>

        
        <AddBookForm
          onSubmit={(e) => {
            e.preventDefault();
            const book = {
              title: e.target.title.value,
              author: e.target.author.value,
            };

            addBook(book);
            e.target.reset();
          }}
        >
          <h2>Add New Book</h2>

          <FormGroup>
            <Label htmlFor="title">Title</Label>
            <Input type="text" id="title" required />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="author">Author</Label>
            <Input type="text" id="author" required />
          </FormGroup>

          <Button type="submit">Add Book</Button>
        </AddBookForm>

        
        <h2>Books</h2>

        <BookList>
          {books.map((book) => (
            <BookItem key={book._id}>
              <BookTitle>{book.bookname}</BookTitle>
              <BookAuthor>by {book.author}</BookAuthor>

              {!book.isPicked ? (
                <ActionButton onClick={() => handleBookPick(book._id)}>
                  Pick
                </ActionButton>
              ) : (
                <ActionButton onClick={() => handleBookReturn(book._id)}>
                  Return
                </ActionButton>
              )}
            </BookItem>
          ))}
        </BookList>
      </Content>
    </LibraryContainer>
  );
};

export default Library;

