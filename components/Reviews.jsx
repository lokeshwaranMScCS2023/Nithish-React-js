const reviews = [
  {
    id: 1,
    name: "Arun",
    text: "Great collection and fast delivery!",
    stars: 5,
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 2,
    name: "Priya",
    text: "Affordable prices and quality books.",
    stars: 4,
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: 3,
    name: "Karthik",
    text: "Excellent packaging and fast response.",
    stars: 5,
    image: "https://randomuser.me/api/portraits/men/55.jpg"
  },
  {
    id: 4,
    name: "Sneha",
    text: "Loved the new arrivals section!",
    stars: 4,
    image: "https://randomuser.me/api/portraits/women/68.jpg"
  }
];

const Reviews = () => {
  return (
    <section className="page">
      <h2>Customer Reviews ⭐</h2>

      <div className="grid">
        {reviews.map(review => (
          <div className="review-card" key={review.id}>
            <img src={review.image} alt={review.name} />
            <p>"{review.text}"</p>

            <div className="stars">
              {"★".repeat(review.stars)}
              {"☆".repeat(5 - review.stars)}
            </div>

            <strong>- {review.name}</strong>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Reviews;
