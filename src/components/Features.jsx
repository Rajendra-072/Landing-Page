const books = [
  {
    id: 1,
    title: "Atomic Habits",
    image: "https://images-na.ssl-images-amazon.com/images/I/91bYsX41DVL.jpg",
  },
  {
    id: 2,
    title: "Rich Dad Poor Dad",
    image: "https://images-na.ssl-images-amazon.com/images/I/81bsw6fnUiL.jpg",
  },
  {
    id: 3,
    title: "The Alchemist",
    image: "https://images-na.ssl-images-amazon.com/images/I/71aFt4+OTOL.jpg",
  },
  {
    id: 4,
    title: "Think Like a Monk",
    image: "https://images-na.ssl-images-amazon.com/images/I/91bYsX41DVL.jpg",
  },
  {
    id: 5,
    title: "Deep Work",
    image: "https://images-na.ssl-images-amazon.com/images/I/71g2ednj0JL.jpg",
  },
  {
    id: 6,
    title: "Ikigai",
    image: "https://images-na.ssl-images-amazon.com/images/I/81l3rZK4lnL.jpg",
  },
];

export default function Features() {
  return (
    <section className="px-6 py-16">
      <h2 className="text-3xl font-bold text-center mb-10">Popular Books</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {books.map(book => (
          <div
            key={book.id}
            className="card bg-base-100 shadow-md hover:shadow-xl transition"
          >
            <figure className="p-3">
              <img
                src={book.image}
                alt={book.title}
                className="h-48 w-full object-cover rounded-md"
              />
            </figure>
            <div className="p-3 text-center">
              <h3 className="text-sm font-semibold">{book.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
