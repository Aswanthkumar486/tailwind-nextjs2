import React from 'react'

function Footer() {
  return (
    <footer className="bg-yellow-900 text-yellow-100 py-6 text-center">
      <p>© {new Date().getFullYear()} Sweet Crumbs Bakery. All rights reserved.</p>
      <p>Designed with ❤️ by Your Company</p>
    </footer>
  )
}

export default Footer;