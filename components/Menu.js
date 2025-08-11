import React from 'react'

export default function Menu() {
 const menuItems = [
  {
    name: "Sourdough Bread",
    description: "Classic artisan sourdough loaf with a crispy crust and soft, tangy crumb.",
    price: "$5.99",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Chocolate Croissant",
    description: "Flaky, buttery croissant filled with rich dark chocolate.",
    price: "$3.49",
    image: "https://th.bing.com/th/id/OIP.G3XnLvH2dQ9W-8yvL7Nc4wHaFS?w=259&h=185&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3"
  },
  {
    name: "Blueberry Muffin",
    description: "Soft and moist muffin bursting with fresh blueberries.",
    price: "$2.99",
    image: "https://images.unsplash.com/photo-1542831371-d531d36971e6?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Cappuccino",
    description: "Espresso-based coffee topped with steamed milk and foam.",
    price: "$4.00",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Lemon Tart",
    description: "Tangy and sweet lemon tart with a buttery crust and fresh whipped cream.",
    price: "$4.50",
    image: "https://www.foodfusion.com/wp-content/uploads/2020/08/Lemon-tart-Recipe-by-Food-fusion-5.jpg?v=1598852138"
  },
  {
    name: "Cinnamon Roll",
    description: "Soft and gooey cinnamon roll topped with cream cheese icing.",
    price: "$3.99",
    image: "https://cdn.gardengrocer.com/attachments/photos/high_res/2101.jpg?2571"
  }
  ,
  {
    name: "Herbal Tea",
    description: "A soothing blend of natural herbs, perfect to accompany your bakery treats.",
    price: "$2.50",
    image: "https://tse3.mm.bing.net/th/id/OIP.qNArrquAYOG84pWvO7mC4QHaEH?rs=1&pid=ImgDetMain&o=7&rm=3"
  }
]

  return (
    <section className="max-w-8xl mx-auto px-6 py-10 " id="menu">
      <h1 className="text-4xl font-bold text-center mb-10 text-yellow-700">Our Menu</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {menuItems.map((item, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-black p-2 cursor-pointer">
            <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">{item.name}</h2>
              <p className="text-gray-600 mb-4">{item.description}</p>
              <p className="font-bold text-white w-12 pt-2 m-2 py-2 rounded-xl hover:bg-white hover:text-black bg-black border-2 border-blue-500 ">{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
