import React, { useEffect, useState } from "react";
import "../index.css";

const testimonials = [
  {
    name: "Aarav Mehta",
    message:  "Amazing platform! Easy to use, smooth performance, and a great collection of movies. I especially love the UI design — it’s so clean and intuitive!",
    rating: 5,
    img: "https://i.pravatar.cc/150?img=1",
  },
  {
    name: "Rohit Sharma",
    message: "The streaming quality is top-notch, and everything loads quickly. The recommendations are accurate too. Highly recommended for binge-watchers!",
    rating: 4,
    img: "https://i.pravatar.cc/150?img=2",
  },
  {
    name: "Tilak Verma",
    message: "Affordable plans and high-quality content. The family section has great kids’ shows. Totally worth every rupee spent!",
    rating: 5,
    img: "https://i.pravatar.cc/150?img=3",
  },
];

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);

  // Auto-slide every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 3000);
    return () => clearInterval(timer);
  }, [index]);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="carousel-container">
      {testimonials.map((item, i) => (
        <div
          key={i}
          className={`testimonial-slide ${i === index ? "active" : ""}`}
        >
          <img
            src={item.img}
            alt={item.name}
            className="testimonial-avatar"
          />
          <h3 className="testimonial-name">{item.name}</h3>
          <p className="testimonial-message">{item.message}</p>
          <div className="testimonial-rating">
            {"★".repeat(item.rating)}
          </div>
        </div>
      ))}

      <div className="carousel-buttons">
        <button onClick={prevSlide}>◀ Prev</button>
        <button onClick={nextSlide}>Next ▶</button>
      </div>

      <div className="dots">
        {testimonials.map((_, i) => (
          <button
            key={i}
            className={i === index ? "active" : ""}
            onClick={() => setIndex(i)}
          ></button>
        ))}
      </div>
    </div>
  );
}
