import React from 'react'

function Home() {
  return (
    <main className="flex-grow">
      {/* Hero Section */}
      <section id="home-hero" className="bg-blue-700 text-white">
        <div className="container mx-auto px-6 py-20 md:py-32 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Innovate. Transform. Succeed.</h1>
          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            ZekeInnovate delivers cutting-edge software solutions tailored to your business needs, helping you achieve digital excellence.
          </p>
          <a
            href="/services" // In a real React app, you'd use <Link to="/services"> from react-router-dom
            className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-gray-100 transition duration-300 ease-in-out transform hover:scale-105"
          >
            Our Solutions
          </a>
        </div>
      </section>

      {/* Discover Section */}
      <section className="container mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-semibold mb-6 text-gray-800">Discover Zekeinnovate</h2>
        <p className="text-gray-600 mb-12 max-w-xl mx-auto">
          We are passionate about crafting software that solves real-world problems and drives business growth. Explore our services and learn more about our commitment to innovation.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1: Services */}
          <div className="bg-white p-8 rounded-lg shadow-lg transform hover:-translate-y-2 transition duration-300">
            <h3 className="text-2xl font-bold mb-3">Our Services</h3>
            <p className="text-gray-600 mb-4">
              From web and mobile apps to cloud solutions and AI, find out how we can help you.
            </p>
            <a href="/services" className="text-blue-500 hover:text-blue-700 font-medium">
              Learn More &rarr;
            </a>
          </div>

          {/* Card 2: About */}
          <div className="bg-white p-8 rounded-lg shadow-lg transform hover:-translate-y-2 transition duration-300">
            <h3 className="text-2xl font-bold mb-3">About Our Team</h3>
            <p className="text-gray-600 mb-4">
              Meet the passionate innovators behind ZekeInnovate and understand our mission.
            </p>
            <a href="/about" className="text-green-500 hover:text-green-700 font-medium">
              Meet Us &rarr;
            </a>
          </div>

          {/* Card 3: Contact */}
          <div className="bg-white p-8 rounded-lg shadow-lg transform hover:-translate-y-2 transition duration-300">
            <h3 className="text-2xl font-bold mb-3">Contact Us</h3>
            <p className="text-gray-600 mb-4">
              Have a project in mind or a question? We're here to help.
            </p>
            <a href="/contact" className="text-gray-600 hover:text-gray-800 font-medium">
              Get in Touch &rarr;
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home