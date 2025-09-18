"use client";
import React from "react";

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-green-50 text-gray-900 scroll-smooth">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full bg-white shadow-md z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-extrabold text-green-700">GreenLeaf</h1>
          <nav className="space-x-6">
            <a href="#home" className="hover:text-green-700">Home</a>
            <a href="#about" className="hover:text-green-700">About</a>
            <a href="#plants" className="hover:text-green-700">Plants</a>
            <a href="#contact" className="hover:text-green-700">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col justify-center items-center text-center px-6 pt-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="bg-black bg-opacity-50 p-8 rounded-xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Bring Nature to Your Home
          </h2>
          <p className="max-w-2xl text-lg text-gray-200 mb-8">
            Explore our wide collection of indoor and outdoor plants that make
            your life greener and healthier.
          </p>
          <a
            href="#plants"
            className="px-6 py-3 bg-green-700 text-white rounded-lg shadow hover:bg-green-800 transition"
          >
            Shop Plants
          </a>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 px-6 py-20 items-center"
      >
        <img
          src="https://images.unsplash.com/photo-1755398105124-6ab63def4afb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxNXx8fGVufDB8fHx8fA%3D%3D"
          alt="About Us"
          className="rounded-xl shadow-lg"
        />
        <div>
          <h2 className="text-3xl font-bold mb-6">About Us</h2>
          <p className="text-gray-600 mb-4">
            At GreenLeaf, we’re passionate about plants. From small succulents
            to large outdoor trees, we bring nature’s beauty right to your
            doorstep.
          </p>
          <p className="text-gray-600">
            Our mission is to promote sustainable living and help you create a
            calming, fresh environment at home and work.
          </p>
        </div>
      </section>

      {/* Plants Section */}
      <section id="plants" className="bg-green-50 px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">Our Plants</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow overflow-hidden hover:shadow-lg transition">
              <img
                src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80"
                alt="Indoor Plant"
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">Indoor Plant</h3>
                <p className="font-bold text-green-700 mb-2">$15</p>
                <button className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition">
                  Buy Now
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow overflow-hidden hover:shadow-lg transition">
              <img
                src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80"
                alt="Succulent"
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">Succulent</h3>
                <p className="font-bold text-green-700 mb-2">$10</p>
                <button className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition">
                  Buy Now
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow overflow-hidden hover:shadow-lg transition">
              <img
                src="https://media.istockphoto.com/id/1380361370/photo/decorative-banana-plant-in-concrete-vase-isolated-on-white-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=I_6AOu8fONWOpDWFal1UpuvbBKkqva3TVcOFuA_lKnM="
                alt="Outdoor Plant"
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">Outdoor Plant</h3>
                <p className="font-bold text-green-700 mb-2">$25</p>
                <button className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
          <p className="text-gray-600 mb-6">
            Have questions? Want plant care tips? Reach out to us today!
          </p>
          <form className="grid gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="p-3 border rounded-lg w-full"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-3 border rounded-lg w-full"
            />
            <textarea
              placeholder="Your Message"
              className="p-3 border rounded-lg w-full"
              rows={4}
            ></textarea>
            <button className="px-6 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-900 text-green-100 text-center py-6">
        <p>© 2025 GreenLeaf. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;

