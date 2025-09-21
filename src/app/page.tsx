 // src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-gray-50 text-gray-900 relative overflow-hidden">
      {/* Floating Icons */}
      <div className="fixed top-1/3 left-4 animate-bounce z-50">
        <a href="#home" className="bg-pink-600 text-white p-3 rounded-full shadow-lg hover:bg-pink-700">🏠</a>
      </div>
      <div className="fixed top-1/2 right-4 animate-pulse z-50">
        <a href="tel:+1234567890" className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700">📞</a>
      </div>
      <div className="fixed bottom-1/3 right-4 animate-bounce z-50">
        <a href="mailto:info@graphicstudio.com" className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700">✉️</a>
      </div>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-r from-pink-600 to-purple-700 text-white"
      >
        <h1 className="text-5xl font-extrabold mb-4">Creative Graphic Studio 🎨</h1>
        <p className="text-lg max-w-2xl mb-6 text-gray-100">
          We design modern graphics, brand identities, and digital art that inspire and impress.
        </p>
        <a
          href="#portfolio"
          className="bg-white text-pink-600 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-100 transition"
        >
          View Portfolio
        </a>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Graphic Services</h2>
          <p className="text-gray-600 mb-12">We create stunning designs tailored to your vision.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🎨 Branding</h3>
              <p>Logos, brand kits, and style guides that define your identity.</p>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🖌️ Illustration</h3>
              <p>Custom illustrations and digital art for every purpose.</p>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">📱 UI/UX Design</h3>
              <p>Modern, user-friendly web and mobile app designs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Portfolio</h2>
          <p className="text-gray-600 mb-12">A glimpse of our creative works.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <img src="https://via.placeholder.com/300x200" alt="Design 1" className="rounded-lg mb-4" />
              <h3 className="font-semibold">Logo Design</h3>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <img src="https://via.placeholder.com/300x200" alt="Design 2" className="rounded-lg mb-4" />
              <h3 className="font-semibold">Poster Design</h3>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <img src="https://via.placeholder.com/300x200" alt="Design 3" className="rounded-lg mb-4" />
              <h3 className="font-semibold">UI/UX Mockup</h3>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            We are passionate graphic designers dedicated to bringing creativity and innovation to every project.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="p-6 bg-gray-100 rounded-xl shadow-md w-64">
              🚀 <h3 className="font-semibold mt-2">Creative Ideas</h3>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow-md w-64">
              🤝 <h3 className="font-semibold mt-2">Trusted Clients</h3>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow-md w-64">
              🌍 <h3 className="font-semibold mt-2">Global Projects</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
          <p className="text-gray-600 mb-8">Let’s create something amazing together!</p>

          {/* Contact Info */}
          <div className="mb-10 space-y-2">
            <p className="text-lg">📧 Email: <a href="mailto:info@graphicstudio.com" className="text-pink-600">info@graphicstudio.com</a></p>
            <p className="text-lg">📱 Phone: <a href="tel:+1234567890" className="text-pink-600">+1 234 567 890</a></p>
          </div>

          {/* Contact Form */}
          <form className="grid gap-4 max-w-xl mx-auto">
            <input type="text" placeholder="Your Name" className="border p-3 rounded-lg w-full" />
            <input type="email" placeholder="Your Email" className="border p-3 rounded-lg w-full" />
            <textarea placeholder="Your Message" rows={4} className="border p-3 rounded-lg w-full"></textarea>
            <button type="submit" className="bg-pink-600 text-white py-3 px-6 rounded-full hover:bg-pink-700 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} Graphic Studio. All rights reserved.</p>
        <p>📧 info@graphicstudio.com | 📱 +1 234 567 890</p>
      </footer>
    </main>
  );
}
