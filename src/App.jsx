
import {
  FaLaptopCode,
  FaMobileAlt,
  FaPaintBrush,
  FaArrowRight,
  FaBars,
  FaCheckCircle
} from "react-icons/fa";
import './App.css'

const App = () => {
  const services = [
    {
      icon: <FaLaptopCode />,
      title: "Web Development",
      description: "Modern, responsive and user-friendly websites."
    },
    {
      icon: <FaMobileAlt />,
      title: "App Development",
      description: "Powerful applications for your business needs."
    },
    {
      icon: <FaPaintBrush />,
      title: "UI/UX Design",
      description: "Beautiful designs with excellent user experience."
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 md:px-16 py-5 shadow-sm">
        <h1 className="text-2xl font-bold text-blue-600">
          MyWebsite<span className="text-gray-800">.</span>
        </h1>

        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="hover:text-blue-600">Home</a>
          <a href="#about" className="hover:text-blue-600">About</a>
          <a href="#services" className="hover:text-blue-600">Services</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>
        </div>

        <a
          href="#contact"
          className="hidden md:block bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700"
        >
          Get Started
        </a>

        <button className="md:hidden text-2xl">
          <FaBars />
        </button>
      </nav>

      {/* Hero Section */}
      <section className="bg-blue-50 px-6 md:px-16 py-20 md:py-28">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <span className="text-blue-600 font-semibold">
              WELCOME TO OUR WEBSITE
            </span>

            <h2 className="text-4xl md:text-6xl font-bold leading-tight mt-4">
              Build Something
              <span className="text-blue-600"> Amazing </span>
              With Us.
            </h2>

            <p className="text-gray-600 text-lg mt-6 leading-relaxed">
              We help businesses grow with innovative solutions,
              modern technology and creative ideas.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="#services"
                className="bg-blue-600 text-white px-7 py-3 rounded-lg hover:bg-blue-700 flex items-center gap-2"
              >
                Explore Services <FaArrowRight />
              </a>

              <a
                href="#about"
                className="border border-gray-300 px-7 py-3 rounded-lg hover:bg-white"
              >
                Learn More
              </a>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900"
              alt="Workspace"
              className="w-full h-80 md:h-96 object-cover rounded-xl"
            />
          </div>

        </div>
      </section>

      {/* Services */}
      <section id="services" className="px-6 md:px-16 py-20">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-blue-600 font-semibold">OUR SERVICES</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            What We Offer
          </h2>
          <p className="text-gray-500 mt-4">
            We provide quality solutions to help you achieve your goals.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 mt-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 border border-gray-100 rounded-xl shadow-sm hover:shadow-lg transition"
            >
              <div className="text-3xl text-blue-600 bg-blue-50 w-16 h-16 rounded-xl flex items-center justify-center">
                {service.icon}
              </div>

              <h3 className="text-xl font-bold mt-6">
                {service.title}
              </h3>

              <p className="text-gray-500 mt-3">
                {service.description}
              </p>

              <a href="#contact" className="text-blue-600 font-semibold inline-flex items-center gap-2 mt-6">
                Learn More <FaArrowRight />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-gray-50 px-6 md:px-16 py-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
              alt="Our team"
              className="w-full h-80 object-cover rounded-2xl"
            />
          </div>

          <div>
            <span className="text-blue-600 font-semibold">ABOUT US</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              We Turn Ideas Into Reality
            </h2>

            <p className="text-gray-600 mt-5 leading-relaxed">
              We are passionate about delivering innovative solutions
              that make a difference. Our team focuses on quality,
              creativity and customer satisfaction.
            </p>

            <div className="mt-6 space-y-3">
              <p className="flex items-center gap-3">
                <FaCheckCircle className="text-blue-600" />
                Professional and experienced team
              </p>
              <p className="flex items-center gap-3">
                <FaCheckCircle className="text-blue-600" />
                Modern technology and solutions
              </p>
              <p className="flex items-center gap-3">
                <FaCheckCircle className="text-blue-600" />
                Customer-focused approach
              </p>
            </div>

            <a href="#contact" className="inline-block mt-8 bg-blue-600 text-white px-7 py-3 rounded-lg hover:bg-blue-700">
              Contact Us
            </a>
          </div>

        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="px-6 md:px-16 py-20">
        <div className="max-w-5xl mx-auto bg-blue-600 rounded-2xl p-10 md:p-16 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Get Started?
          </h2>
          <p className="mt-4 text-blue-100">
            Let's work together and turn your ideas into reality.
          </p>
          <a
            href="mailto:info@example.com"
            className="inline-block mt-8 bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100"
          >
            Get in Touch
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 px-6 md:px-16 py-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <h2 className="text-xl font-bold text-white">MyWebsite.</h2>
          <p className="text-sm">
            © 2026 MyWebsite. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  );
};

export default App;
