import BookCard from "@/components/BookCard";
import HeroSection from "@/components/HeroSection";
import { getAllBooks } from "@/lib/actions/book.actions";
import { IBook } from "@/types";

const Page = async () => {
  const result = await getAllBooks();
  const books = result?.success ? (result.data as IBook[]) : [];

  return (
    <main className="wrapper container">
      <HeroSection />
      <div className="library-books-grid">
        {books.length > 0 ? (
          books.map((book) => (
            <BookCard
              key={book._id}
              title={book.title}
              author={book.author}
              coverURL={book.coverURL}
              slug={book.slug}
            />
          ))
        ) : (
          <p className="no-results">No books found</p>
        )}
      </div>
    </main>
  );
};

export default Page;
