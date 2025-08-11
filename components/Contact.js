import React from 'react'

export default function Contact() {
  return (
    <section className="bg-yellow-50 p-8" id="contact">
      <h2 className="text-3xl mb-4 font-semibold text-center text-yellow-800">Contact Us</h2>
      <form className="max-w-md mx-auto space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border border-yellow-300 rounded focus:outline-yellow-500"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border border-yellow-300 rounded focus:outline-yellow-500"
        />
        <textarea
          placeholder="Your Message"
          rows={5}
          className="w-full p-3 border border-yellow-300 rounded focus:outline-yellow-500"
        />
        <button
          type="submit"
          className="bg-yellow-600 text-white px-6 py-3 rounded hover:bg-yellow-700 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  )
}