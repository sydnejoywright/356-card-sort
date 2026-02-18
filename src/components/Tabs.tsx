import { useState } from "react";
import { books, type Book } from "../data/books";
import BookCard from "./BookCard";

type Tab = "Genre" | "Era" | "Length";

export default function Tabs() {
  const [activeTab, setActiveTab] = useState<Tab>("Genre");
  const [activeSub, setActiveSub] = useState<string | null>(null);

  const groupBy = (key: keyof Book) => {
    return books.reduce((acc: Record<string, Book[]>, book) => {
      const k = book[key];
      if (!acc[k]) acc[k] = [];
      return acc;
    }, {});
  };

  // Determine subcategories per tab
  const subCategoryOrder: Record<Tab, string[]> = {
    Genre: [
      "Fiction",
      "Fantasy",
      "Philosophy",
      "Mystery",
      "Romance",
      "Thriller",
      "Science Fiction",
      "Memoir",
      "Historical Fiction",
      "Self-Help",
      "Young Adult",
      "Horror",
      "Business",
    ],
    Era: ["Classic", "Modern", "Contemporary"],
    Length: ["Short", "Medium", "Long"],
  };

  // Alphabetically sorted subcategories
  const subCategories = [...subCategoryOrder[activeTab]].sort((a, b) =>
    a.localeCompare(b)
  );

  // Filter books by the active tab + subcategory
  const filteredBooks = books.filter((book) => {
    if (!activeSub) return false;
    if (activeTab === "Genre") return book.genre === activeSub;
    if (activeTab === "Era") return book.era === activeSub;
    return book.length === activeSub;
  });

  // Reset subcategory whenever the tab changes
  const handleTabClick = (tab: Tab) => {
    setActiveTab(tab);
    setActiveSub(null);
  };

  return (
    <div>
      {/* Top-level tabs */}
      <div className="tabs">
        {(["Genre", "Era", "Length"] as Tab[]).map((tab) => (
          <button
            key={tab}
            className={`tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => handleTabClick(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Second-level subcategory filters */}
      <div className="sub-tabs">
        {subCategories.map((sub) => (
          <button
            key={sub}
            className={`sub-tab ${activeSub === sub ? "active" : ""}`}
            onClick={() => setActiveSub(sub)}
          >
            {sub}
          </button>
        ))}
      </div>

      {/* Book cards */}
      <div className="content">
        {activeSub ? (
          <div className="card-container">
            {filteredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <p style={{ textAlign: "center", marginTop: "40px" }}>
            Select a subcategory to view books.
          </p>
        )}
      </div>
    </div>
  );
}
