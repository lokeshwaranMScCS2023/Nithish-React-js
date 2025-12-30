const newBooks = [
  {
    id: 1,
    title: "Deep Work",
    image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc"
  },
  {
    id: 2,
    title: "Psychology of Money",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da"
  },
  {
    id: 3,
    title: "Ikigai",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794"
  }
];

const NewArrivals = () => {
  return (
    <section className="page">
      <h2>New Arrivals ✨</h2>
      <p>Check out the latest books added to our store.</p>

      <div className="grid">
        {newBooks.map(book => (
          <div className="arrival-card" key={book.id}>
            <img src={book.image} alt={book.title} />
            <h3>{book.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewArrivals;
