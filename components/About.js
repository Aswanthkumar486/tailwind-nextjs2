import React from 'react'

export default function About() {
  return (
    <section
      id="about"
      className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 text-gray-800"
    >
      {/* Left Image */}
         <div className="flex flex-col justify-center">
        <h1 className="text-center text-5xl p-3 font-serif font-bold text-yellow-800">
          About Our Bakery
        </h1>
        <p className="mb-4">
          At Sweet Crumbs Bakery, we craft delicious artisan breads and pastries with love and the finest ingredients. Our bakery is committed to bringing you fresh, wholesome treats every day.
        </p>

        <p className="mb-4">
          From classic sourdoughs to decadent chocolate croissants, our variety satisfies all cravings. We bake daily to ensure freshness and quality in every bite.
        </p>

        <p className="mb-4">
          Whether you're after a quick snack or a custom cake for your special occasion, Sweet Crumbs Bakery has you covered.
        </p>

        <ul className="list-disc list-inside space-y-2 font-serif text-yellow-700">
          <li>Artisan Breads baked fresh daily</li>
          <li>Custom Cakes & Pastries for every event</li>
          <li>Locally sourced, natural ingredients</li>
        </ul>
        </div>
      {/* Right Text */}
   



        <div>
        <img
          src="https://images.squarespace-cdn.com/content/v1/56b15eb140261dd5dfcc7da0/1679273723679-AD1A7163X07S2S6DSADZ/Copyright+Mamma+Knows+East++-++Drom+Bakery%2C+Bayswater-24.jpg"
          alt="Fresh Bakery Goods"
          className="w-full h-auto rounded"
        />
      </div>


    </section>
  )
}
