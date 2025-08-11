import React from 'react'

export default function Services() {
  const servicesData = [
    {
      emoji: "🍞",
      title: "Artisan Bread Baking",
      description: "Crafting fresh, handcrafted breads using traditional recipes and high-quality ingredients.",
    },
    {
      emoji: "🎂",
      title: "Custom Cakes & Pastries",
      description: "Designing and baking personalized cakes and pastries perfect for birthdays, weddings, and special occasions.",
    },
    {
      emoji: "☕",
      title: "Coffee & Beverages",
      description: "Serving a selection of freshly brewed coffees and specialty drinks to complement your bakery treats.",
    },
    {
      emoji: "🥐",
      title: "Breakfast & Snacks",
      description: "Offering delicious breakfast items and light snacks, from flaky croissants to savory quiches.",
    },
  ]

  return (
    <>
      <h1 className="text-center text-5xl font-extrabold mt-8 mb-6 text-yellow-700" id="services">
        Our Services
      </h1>
      <section className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {servicesData.map((service, index) => (
          <article
            key={index}
            className="border-2 border-yellow-700 rounded-lg p-6 shadow-lg hover:shadow-2xl cursor-pointer transition-shadow duration-300 bg-white flex flex-col items-center text-center"
          >
            <div className="text-6xl mb-4">{service.emoji}</div>
            <h2 className="text-xl font-semibold mb-3 text-yellow-800">{service.title}</h2>
            <p className="text-gray-600">{service.description}</p>
          </article>
        ))}
      </section>
    </>
  )
}
