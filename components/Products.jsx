const books = [
  {
    id: 1,
    title: "Atomic Habits",
    price: "₹399",
    image: "https://images.unsplash.com/photo-1589998059171-988d887df646"
  },
  {
    id: 2,
    title: "Rich Dad Poor Dad",
    price: "₹299",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136"
  },
  {
    id: 3,
    title: "The Alchemist",
    price: "₹349",
    image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4"
  },
];

const Products = () => {
  return (
    <section className="page">
      <h2>Our Books</h2>

      <div className="grid">
        {books.map(book => (
          <div className="book-card" key={book.id}>
            <img src={book.image} alt={book.title} />
            <h3>{book.title}</h3>
            <p>{book.price}</p>
            <button>Buy Now</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
