import { type Book } from "../data/books";

type Props = { book: Book };

export default function BookCard({ book }: Props) {
  return (
    <div className="book-card">
      <strong>{book.title}</strong> by {book.author}
    </div>
  );
}
