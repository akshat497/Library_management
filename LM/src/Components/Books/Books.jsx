import React, { useEffect, useState } from "react";
import Layout from "../Layout";

export default function Books() {
  const [books, setbookss] = useState(
    JSON.parse(localStorage.getItem("books")) || [],
  );
  const [user, setuser] = useState(
    JSON.parse(localStorage.getItem("user")) || {},
  );
  function IssueBook(book) {
    try {
      let issuedbook;
      if (book.availableCopies === 0) {
        alert("out of stock");
        return;
      }
    let duplicate=  user.borrowed.find(function(borrowedBook){
        return book.id==borrowedBook.id
      })

      if(duplicate){
        alert("alred have a book")
        return
      }
      let updatedBook = books.map((dbBook) => {
        if (book.id == dbBook.id) {
          issuedbook = dbBook;

          return { ...dbBook, availableCopies: dbBook.availableCopies - 1 };
        }
        return dbBook;
      });

      const obj = {
        ...user,
        borrowed: [...(user.borrowed || []), issuedbook],
      };
      setuser(obj);
     

      localStorage.setItem("user", JSON.stringify(obj));
      localStorage.setItem("books", JSON.stringify(updatedBook));
      setbookss(updatedBook);
    } catch (error) {}
  }
   console.log("updated user", user);

  console.log(books);

  return (
    <Layout>
      <h1>Books List</h1>

      <table border="1" cellPadding="10" cellSpacing="0" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>Genre</th>
            <th>Publisher</th>
            <th>Year</th>
            <th>Available</th>
            <th>Total</th>
            <th>Price</th>
            <th>Rating</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {books?.map((book) => (
            <tr key={book.id}>
              <td>{book.id}</td>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.genre}</td>
              <td>{book.publisher}</td>
              <td>{book.publishedYear}</td>
              <td>{book.availableCopies}</td>
              <td>{book.totalCopies}</td>
              <td>₹{book.price}</td>
              <td>⭐ {book.rating}</td>
              <td>
                <button
                  onClick={() => {
                    IssueBook(book);
                  }}
                >
                  Issue book
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  );
}
