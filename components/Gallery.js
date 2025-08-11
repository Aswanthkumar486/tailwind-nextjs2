import React from 'react'

export default function Gallery() {
  const galleryImages = [
    "https://i.pinimg.com/originals/33/55/f6/3355f60c62ac7448aa438706885d864b.jpg",
    "https://tse1.mm.bing.net/th/id/OIP.HIkKjAydSRxJ4C6Y-pGfbAHaEK?w=1996&h=1123&rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://retaildesignblog.net/wp-content/uploads/2019/08/EM_190603_MOCA_9006-780x1170.jpg",
    "https://insite-design.com/wp-content/uploads/bakery-lorraine_photo2-1.jpg",
    
    "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/b9077284030311.5d4ef0df97a11.jpg",
  ]

  return (
    <section className="max-w-6xl mx-auto px-6 py-10" id="gallery">
      <h1 className="text-4xl font-bold text-center mb-10 text-yellow-700">Gallery</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {galleryImages.map((src, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-lg shadow-lg cursor-pointer transform transition-transform duration-300 hover:scale-105"
          >
            <img
              src={src}
              alt={`Bakery Image ${index + 1}`}
              className="w-full h-48 object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  )
}
