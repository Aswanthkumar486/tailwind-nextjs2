import Link from 'next/link'
import React from 'react'

const navList = [
  { name: "Home", id: "#home" },
  { name: "About Us", id: "#about" },
  { name: "Menu", id: "#menu" },
{name:"Services" , id:"#services"},
  { name: "Gallery", id: "#gallery" },
  { name: "Contact", id: "#contact" },

]

export default function Navbar() {
  return (
    <nav className="h-14 flex items-center w-full justify-between px-5 bg-[#C78A3B]">
      <h1 className="text-white text-2xl font-bold">Sweet Crumbs Bakery</h1>

      {/* Desktop Menu */}
      <ul className="hidden lg:flex space-x-4">
        {navList.map((ele, index) => (
          <li key={index} className="p-2 text-yellow-800 italic cursor-pointer hover:text-yellow-300">
            <a href={ele.id} className="cursor-pointer">
              {ele.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
