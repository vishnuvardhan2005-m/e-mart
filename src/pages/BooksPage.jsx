import React, { useState } from "react";
import { booksData } from "../stores/data/books";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const BooksPage = () => {
  const [selectedAuthors, setSelectedAuthors] = useState([]);

  const authorHandler = (author) => {
    if (selectedAuthors.includes(author)) {
      setSelectedAuthors((c) => c.filter((x) => x !== author));
    } else {
      setSelectedAuthors((c) => [...c, author]);
    }
  };

  const filteredBooks =
    selectedAuthors.length === 0
      ? booksData
      : booksData.filter((item) => selectedAuthors.includes(item.author));

  const authors = Array.from(new Set(booksData.map((b) => b.author)));

  return (
    <>
      <Navbar />

      <div className="fullpage">
        {/* Filter Section */}
        <div className="pro-selected">
          {authors.map((author) => (
            <div className="pro-input" key={author}>
              <label>
                <input
                  type="checkbox"
                  checked={selectedAuthors.includes(author)}
                  onChange={() => authorHandler(author)}
                />
                {author}
              </label>
            </div>
          ))}
        </div>

        {/* Books Section */}
        <div className="PageSection">
          {filteredBooks.map((item) => (
            <div className="product-card" key={item.id}>
              <Link to={`/books/${item.id}`}>
                <div className="PageImg">
                  {item.image ? (
                    <img
                      src={`/${item.image}`}
                      alt={item.title}
                      onError={(e) => {
                        console.error("Image failed:", item.image);
                        e.currentTarget.src = "/images/fallback.png";
                      }}
                    />
                  ) : (
                    <div
                      style={{ width: 200, height: 140, background: "#eee" }}
                    >
                      No image
                    </div>
                  )}
                </div>
              </Link>

              <div className="proModel">
                {item.title}, {item.author}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default BooksPage;
