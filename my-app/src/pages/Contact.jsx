import React from 'react';
import Image from '../components/image';

const Contact = () => {
  return (
    <div className="relative min-h-screen">
      {/* Fixed Background Section */}
      <div className="fixed inset-0 z-0 bg-black">
        <div className="absolute inset-0">
          <Image />
        </div>

        {/* Intricate Overlay Gradients for Premium Look */}
        <div className='absolute inset-0 bg-gradient-to-br from-black/60 via-black/30 to-black/60'></div>
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-40'></div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 pt-28 pb-20 px-6 md:px-12 lg:px-24 text-white max-w-7xl mx-auto space-y-16">

        {/* Header & Introduction Section */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-wider text-yellow-300">Contact Us</h1>
          <p className="text-xl md:text-2xl font-light text-gray-300 max-w-4xl mx-auto leading-relaxed">
            EART Technologies welcomes project inquiries, collaboration opportunities, and technical consultations related to embedded systems, IoT, and electronics solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">

          {/* Left Column: Contact Info & Business Inquiries */}
          <div className="space-y-10 flex flex-col">
            {/* Contact Information */}
            <section className="bg-white/5 backdrop-blur-md p-8 md:p-10 rounded-2xl border border-white/10 flex-grow">
              <h2 className="text-3xl font-semibold mb-8 text-yellow-300">Contact Information</h2>
              <ul className="space-y-8 text-lg text-gray-200">
                <li className="flex items-start gap-5">
                  <span className="text-yellow-300 text-3xl mt-1">📍</span>
                  <div>
                    <strong className="block text-white font-medium mb-1 tracking-wide">Address</strong>
                    <span className="text-gray-300 block leading-relaxed">Plot No. 18, Azad Hind Nagar, Jaitala Road,<br />Nagpur – 440022, Maharashtra, India</span>
                  </div>
                </li>
                <li className="flex items-start gap-5">
                  <span className="text-yellow-300 text-3xl mt-1">📞</span>
                  <div>
                    <strong className="block text-white font-medium mb-1 tracking-wide">Phone</strong>
                    <span className="text-gray-300">+91 9923975776</span>
                  </div>
                </li>
                <li className="flex items-start gap-5">
                  <span className="text-yellow-300 text-3xl mt-1">✉️</span>
                  <div>
                    <strong className="block text-white font-medium mb-1 tracking-wide">Email</strong>
                    <a href="mailto:info@earttech.com" className="text-gray-300 hover:text-yellow-300 transition-colors block leading-relaxed">info@earttech.com</a>
                  </div>
                </li>
                <li className="flex items-start gap-5">
                  <span className="text-yellow-300 text-3xl mt-1">🕒</span>
                  <div>
                    <strong className="block text-white font-medium mb-1 tracking-wide">Working Hours</strong>
                    <span className="text-gray-300 block leading-relaxed">Monday – Friday, 9:00 AM – 6:00 PM</span>
                  </div>
                </li>
              </ul>
            </section>

            {/* Business Inquiries Section */}
            <section className="bg-gradient-to-br from-yellow-300/10 to-transparent p-8 md:p-10 rounded-2xl border border-yellow-300/20">
              <h2 className="text-2xl font-semibold mb-4 text-yellow-300">Business Inquiries</h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                We strongly encourage businesses, startups, and innovators to contact our engineering team to explore and discuss your next big idea. Partner with us for cutting-edge <strong className="text-white font-medium">embedded systems</strong>, <strong className="text-white font-medium">IoT development</strong>, <strong className="text-white font-medium">PCB design</strong>, and <strong className="text-white font-medium">prototype development</strong> projects.
              </p>
            </section>
          </div>

          {/* Right Column: Contact Form Section */}
          <div className="flex flex-col h-full">
            <section className="bg-white/5 backdrop-blur-md p-8 md:p-10 rounded-2xl border border-white/10 flex-grow flex flex-col">
              <h2 className="text-3xl font-semibold mb-8 text-yellow-300">Send Us a Message</h2>
              <form className="space-y-6 flex-grow flex flex-col" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                  <input type="text" id="name" className="w-full bg-black/40 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-300 focus:ring-1 focus:ring-yellow-300 transition-colors" placeholder="Mohit Sharma" required />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                    <input type="email" id="email" className="w-full bg-black/40 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-300 focus:ring-1 focus:ring-yellow-300 transition-colors" required />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                    <input type="tel" id="phone" className="w-full bg-black/40 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-300 focus:ring-1 focus:ring-yellow-300 transition-colors" required />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                  <input type="text" id="subject" className="w-full bg-black/40 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-300 focus:ring-1 focus:ring-yellow-300 transition-colors" placeholder="Project Inquiry" required />
                </div>

                <div className="flex-grow flex flex-col min-h-[200px]">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                  <textarea id="message" className="w-full flex-grow bg-black/40 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-300 focus:ring-1 focus:ring-yellow-300 transition-colors resize-none relative" placeholder="Tell us about your project or inquiry..." required></textarea>
                </div>

                <button type="submit" className="w-full mt-6 bg-yellow-400 text-black font-bold text-lg py-4 rounded-lg hover:bg-yellow-300 transition-colors focus:outline-none focus:ring-4 focus:ring-yellow-400/50">
                  Send Message
                </button>
              </form>
            </section>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;