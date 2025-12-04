import React, { useState, useEffect } from 'react';
import axios from 'axios'; // <-- REQUIRED IMPORT
import Sidebar from './Sidebar';

import {
    LibraryContainer,
    SidebarContainer,
    Content,
    LibraryHeader,
    BookList,
    BookItem,
    BookTitle,
    BorrowButton,
} from '../../styles/LibraryStyles';

const mockBooks = [
    { _id: 'b1', bookname: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isAvailable: true },
    { _id: 'b2', bookname: '1984', author: 'George Orwell', isAvailable: true },
    { _id: 'b3', bookname: 'To Kill a Mockingbird', author: 'Harper Lee', isAvailable: false },
    { _id: 'b4', bookname: 'Sapiens: A Brief History', author: 'Yuval Noah Harari', isAvailable: true },
];


const LibrarySection = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const baseurl = import.meta.env.VITE_BASEURL;
    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {
        setLoading(true);
        try {
            const response = await axios.get( `${baseurl}/api/v1/library/getall`);
            
           
            const booksWithStatus = (response.data.books || []).map(book => ({
                ...book,
                
                isAvailable: book.quantity > 0 || book.isAvailable || true 
            }));

            setBooks(booksWithStatus);
        } catch (error) {
            console.error('Error fetching books:', error);
            
            setBooks(mockBooks);
            alert('Could not connect to book API. Showing simulated data.');
        } finally {
            setLoading(false);
        }
    };

   
    const handleBorrowBook = async (id) => {
        const borrowEndpoint =  `${baseurl}/api/v1/library/borrow/${id}`;

        try {
            
            const payload = {
                studentId: 'CURRENT_STUDENT_ID_123',
                borrowDate: new Date().toISOString(),
            };

           
            const response = await axios.put(borrowEndpoint, payload);

            if (response.status === 200) {
                
                setBooks(prevBooks => 
                    prevBooks.map(book => 
                        book._id === id ? { ...book, isAvailable: false } : book
                    )
                );
                alert(`🎉 Successfully borrowed "${books.find(b => b._id === id)?.bookname || 'Book'}".`);
            } else {
                
                alert(`Borrow failed: ${response.data.message || 'Server returned an unknown error.'}`);
            }

        } catch (error) {
            console.error(`Error borrowing book ${id}:`, error.response?.data || error.message);
            
            const errorMessage = error.response?.data?.message || `Failed to connect to the server. Simulating success for ID ${id}.`;
            
            
            if (errorMessage.includes("Failed to connect")) {
                
                setBooks(prevBooks => 
                    prevBooks.map(book => 
                        book._id === id ? { ...book, isAvailable: false } : book
                    )
                );
                alert(`Simulated Borrow Success for "${books.find(b => b._id === id)?.bookname || 'Book'}". (Connection failed, check console for details).`);
            } else {
                alert(`Borrow Failed: ${errorMessage}`);
            }
        }
    };

    return (
        <LibraryContainer>
            <SidebarContainer>
                <Sidebar />
            </SidebarContainer>
            <Content>
                <LibraryHeader>Library Catalog 📚</LibraryHeader>

                {loading && <p>Loading book catalog...</p>}
                
                {!loading && books.length === 0 && <p>No books found in the catalog.</p>}

                <BookList>
                    {books.map((book) => (
                        <BookItem key={book._id}>
                            <div>
                                <BookTitle>{book.bookname}</BookTitle>
                                <p>Author: {book.author}</p>
                                
                                <p style={{ fontSize: '12px', color: book.isAvailable ? 'green' : 'red' }}>
                                    Status: {book.isAvailable ? 'Available' : 'Currently Borrowed'}
                                </p>
                            </div>
                            
                            
                            {book.isAvailable ? (
                                <BorrowButton onClick={() => handleBorrowBook(book._id)}>
                                    Borrow
                                </BorrowButton>
                            ) : (
                                <BorrowButton disabled style={{ backgroundColor: '#aaa', cursor: 'not-allowed' }}>
                                    Unavailable
                                </BorrowButton>
                            )}
                        </BookItem>
                    ))}
                </BookList>
            </Content>
        </LibraryContainer>
    );
};

export default LibrarySection;