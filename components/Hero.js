import React, { useState } from 'react'

export default function Hero() {
  const heroContent = [
    {
      image:
        "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=800&q=80",
      details:
        "At Sweet Crumbs Bakery, we bake fresh artisan breads and pastries daily, bringing you the finest flavors and quality ingredients.",
      title: "Delicious Artisan Breads & Pastries",
    },
    {
      image:
        "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
      details:
        "From classic sourdough to decadent chocolate croissants, our treats are made to satisfy every craving.",
      title: "Fresh Baked Goods for Every Taste",
    },
    {
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
      details:
        "Custom cakes and pastries crafted with care to make your special occasions unforgettable.",
      title: "Custom Cakes & Special Occasion Treats",
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? heroContent.length - 1 : prev - 1))
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === heroContent.length - 1 ? 0 : prev + 1))
  }

  return (
    <section className="flex w-full h-[400px] overflow-hidden" id="home">
      {/* Left half: image + arrows */}
      <div className="relative w-1/2">
        <img
          src={heroContent[currentIndex].image}
          alt={heroContent[currentIndex].title}
          className="w-full h-full object-cover"
        />
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-4 -translate-y-1/2 text-white text-4xl cursor-pointer select-none"
          aria-label="Previous Slide"
        >
          <i className="bi bi-arrow-left-circle-fill"></i>
        </button>
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-4 -translate-y-1/2 text-white text-4xl cursor-pointer select-none"
          aria-label="Next Slide"
        >
          <i className="bi bi-arrow-right-circle-fill"></i>
        </button>
      </div>

      {/* Right half: text overlay */}
      <div className="w-1/2 bg-yellow-500 bg-opacity-60 flex flex-col justify-center items-center p-8 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">{heroContent[currentIndex].title}</h2>
        <p className="text-lg">{heroContent[currentIndex].details}</p>
      </div>
    </section>
  )
}
