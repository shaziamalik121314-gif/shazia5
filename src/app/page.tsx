export default function Page() {

  const shoes = [
    {name:"Luxury Sneakers",price:"$120",img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"},
    {name:"Running Shoes",price:"$95",img:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600"},
    {name:"White Sneakers",price:"$110",img:"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600"},
    {name:"Sport Shoes",price:"$85",img:"https://images.unsplash.com/photo-1519741497674-611481863552?w=600"}
  ];

  const dresses = [
    {name:"Fashion Dress",price:"$70",img:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600"},
    {name:"Modern Outfit",price:"$90",img:"https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600"},
    {name:"Luxury Style",price:"$120",img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"}
  ];

  const gallery = [
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600",
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600",
    "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600",
    "https://images.unsplash.com/photo-1520975693419-3dff6e8d1b64?w=600",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600",
    "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=600",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
  ];

  return (
    <main className="bg-black text-white min-h-screen">

      {/* HERO */}
      <section className="text-center py-24">
        <h1 className="text-6xl font-bold">Luxury Fashion Store</h1>
        <p className="text-gray-400 mt-4">Unique Online Shopping Experience</p>
      </section>

      {/* ABOUT */}
      <section className="max-w-5xl mx-auto text-center p-8">
        <h2 className="text-3xl mb-4">About Brand</h2>
        <p className="text-gray-400">
          Premium fashion brand providing shoes, dressing collections and
          luxury modern styles. Easy online shopping with stylish experience.
        </p>
      </section>

      {/* SHOES */}
      <section className="max-w-6xl mx-auto p-6">
        <h2 className="text-3xl text-center mb-10">Shoes Collection</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {shoes.map((item,i)=>(
            <div key={i} className="bg-gray-900 p-4 rounded-xl">
              <img src={item.img} className="h-48 w-full object-cover rounded"/>
              <h3 className="mt-3">{item.name}</h3>
              <p className="text-green-400">{item.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DRESSES */}
      <section className="max-w-6xl mx-auto p-6">
        <h2 className="text-3xl text-center mb-10">Dressing Collection</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {dresses.map((item,i)=>(
            <div key={i} className="bg-gray-900 p-4 rounded-xl">
              <img src={item.img} className="h-48 w-full object-cover rounded"/>
              <h3 className="mt-3">{item.name}</h3>
              <p className="text-green-400">{item.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WRITING SKILLS */}
      <section className="bg-gray-950 p-10">
        <h2 className="text-3xl text-center mb-6">Writing Skills</h2>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div>Content Writing</div>
          <div>SEO Writing</div>
          <div>Creative Writing</div>
          <div>Fashion Copywriting</div>
          <div>Storytelling</div>
          <div>Blog Writing</div>
        </div>
      </section>

      {/* BIG GALLERY */}
      <section className="max-w-6xl mx-auto p-10">
        <h2 className="text-3xl text-center mb-8">Gallery</h2>
        <div className="grid md:grid-cols-4 gap-4">
          {gallery.map((img,i)=>(
            <img key={i} src={img} className="h-60 w-full object-cover rounded-xl"/>
          ))}
        </div>
      </section>

      {/* REVIEWS */}
      <section className="text-center p-12 bg-gray-900">
        <h2 className="text-3xl mb-4">Customer Reviews</h2>
        <p className="text-gray-400">Amazing quality and beautiful design!</p>
      </section>

      {/* ONLINE SHOPPING */}
      <section className="text-center p-12">
        <h2 className="text-3xl">Online Shopping Steps</h2>
        <p className="text-gray-400 mt-4">
          Select Product → Add to Cart → Checkout → Delivery
        </p>
      </section>

      {/* CONTACT */}
      <section className="bg-gray-950 text-center p-12">
        <h2 className="text-3xl">Contact</h2>
        <p className="text-gray-400 mt-3">email@fashion.com</p>
      </section>

    </main>
  );
}
