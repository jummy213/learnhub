import { Link } from "react-router-dom";
import logo from "/logo.png";

import heroIllustration from "/abc.png";
import aboutIllustration from "/image.png";

import booksIcon from "/icon.png";
import clockIcon from "/clock.png";
import targetIcon from "/Shape.png";
import handshakeIcon from "/Vector.png";

import facebookIcon from "/Facebook.png";
import twitterIcon from "/twitter.png";
import instagramIcon from "/Group.png";

function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-stretch bg-white text-gray-900 font-sans w-full overflow-x-hidden">
      {/* Header */}

      <header className="w-full max-w-screen-xl mx-auto flex items-center justify-between py-6 px-8">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src={logo} alt="LearnHub" className="w-36 h-26" />
        </div>

        <nav className="flex items-center space-x-6 text-gray-900 font-medium">
          {/* Login button - always visible */}
          <Link
            to="/login"
            className="bg-gray-900 text-white rounded-full px-4 py-1 transition"
          >
            Login
          </Link>

          {/* Links + Sign Up - only visible on md+ (desktop) */}
          <div className="hidden md:flex items-center space-x-6">
            <a href="#features" className="hover:underline">
              Features
            </a>
            <a href="#about" className="hover:underline">
              About
            </a>
            <a href="#contact" className="hover:underline">
              Contact
            </a>
            <Link
              to="/register"
              className="bg-gray-900 text-white rounded-full px-4 py-1 hover:bg-gray-800 transition"
            >
              Sign Up
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="flex flex-col md:flex-row max-w-screen-xl mx-auto w-full px-8 py-12 items-center justify-between text-center md:text-left">
        <div className="max-w-lg mb-8 md:mb-0">
          <h1 className="text-4xl font-extrabold mb-4">
            <span className="text-gray-900">Learn Smarter.</span>
            <span className="text-teal-400 ml-2">Grow Faster.</span>
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Unlock your full potential with LearnHub — a modern learning
            platform designed to make education simple, engaging, and
            goal-driven. Whether you’re a student, a professional, or simply
            curious, we help you sharpen your skills with interactive courses,
            progress tracking, and personalized recommendations. Join thousands
            of learners already transforming their future today.
          </p>

          <Link
            to="/register"
            className="bg-gray-900 text-white rounded-md px-6 py-2 font-semibold hover:bg-gray-800 transition"
          >
            Get Started
          </Link>
        </div>

        <div className="flex-shrink-0">
          <img
            src={heroIllustration}
            alt="Learners illustration"
            className="w-80 md:w-96 mx-auto"
          />
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-screen-xl mx-auto w-full px-8 py-12"
      >
        <div className="bg-teal-400 rounded-2xl p-6 text-gray-900 text-center flex flex-col items-center space-y-4">
          <img src={booksIcon} alt="Books" className="w-10 h-10" />
          <h3 className="font-bold text-lg">Wide Range of Courses</h3>
          <p>
            From technology and business to arts and personal development, our
            growing library offers something for everyone. Each course is
            crafted by experts to ensure you learn practical, real-world skills.
          </p>
        </div>
        <div className="bg-gray-900 rounded-2xl p-6 text-white text-center flex flex-col items-center space-y-4">
          <img src={clockIcon} alt="Clock" className="w-10 h-10" />
          <h3 className="font-bold text-lg">Track Your Progress</h3>
          <p>
            Never lose track of your goals again. With smart dashboards,
            progress charts, and reminders, you can stay consistent, motivated,
            and celebrate every milestone on your learning journey.
          </p>
        </div>
        <div className="bg-teal-400 rounded-2xl p-6 text-gray-900 text-center flex flex-col items-center space-y-4">
          <img src={targetIcon} alt="Target" className="w-10 h-10" />
          <h3 className="font-bold text-lg">Personalized Learning</h3>
          <p>
            No two learners are the same. Our platform adapts to your goals and
            interests, recommending the right resources to help you achieve more
            in less time with confidence and clarity.
          </p>
        </div>
        <div className="bg-gray-900 rounded-2xl p-6 text-white text-center flex flex-col items-center space-y-4">
          <img src={handshakeIcon} alt="Handshake" className="w-10 h-10" />
          <h3 className="font-bold text-lg">Community Support</h3>
          <p>
            Learning is better together. Connect with a vibrant community of
            learners, share knowledge, ask questions, and build meaningful
            relationships that keep you inspired and accountable.
          </p>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="flex flex-col md:flex-row max-w-screen-xl mx-auto w-full px-12 py-12 items-center space-y-8 md:space-y-0 md:space-x-12 text-gray-700"
      >
        <div className="flex-shrink-0">
          <img
            src={aboutIllustration}
            alt="About us illustration"
            className="w-60 md:w-72 mx-auto"
          />
        </div>
        <div className="max-w-lg font-serif ml-auto">
          {" "}
          <h2 className="font-bold text-xl mb-4 text-gray-900 ">About Us</h2>
          <p className="mb-6">
            At LearnHub, we believe education should go beyond textbooks and
            lectures. Our mission is to create a space where learning is
            accessible, engaging, and practical for everyone, regardless of
            background or location. With carefully curated resources, expert-led
            sessions, and intuitive technology, we empower learners to stay
            ahead in today’s fast-paced world. Whether you’re reskilling for a
            career change or pursuing lifelong learning, we’re here to guide you
            every step of the way.
          </p>
          <button className="bg-gray-900 text-white rounded-md px-6 py-2 font-semibold hover:bg-gray-800 transition">
            Learn more
          </button>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="bg-gray-50 w-full py-16 px-8 border-t border-gray-200"
      >
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-900">
              Get in Touch
            </h2>
            <p className="text-gray-600 mb-6">
              We’d love to hear from you. Whether you’re curious about features,
              need help with your account, or want to explore partnership
              opportunities, our team is ready to answer all your questions.
            </p>
            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-400"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-400"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Message
                </label>
                <textarea
                  rows="4"
                  className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-400"
                  placeholder="Write your message..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-teal-500 text-white font-semibold px-6 py-2 rounded-md hover:bg-teal-600 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="max-w-lg font-serif ml-auto">
            {" "}
            <h3 className="text-xl font-bold text-gray-900">Contact Info</h3>
            <p className="text-gray-600">
              Our support team works around the clock to assist you with any
              inquiries. Don’t hesitate to reach out — we’re only a message or a
              call away.
            </p>
            <div className="space-y-2 text-gray-700">
              <p> 2, Jummy's Crescent, Lagos, NG</p>
              <p> support@learnhub.com</p>
              <p> +234 8107651132</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-700 text-white w-full py-6 px-8">
        <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="flex items-center space-x-2">
            <img src={logo} alt="LearnHub" className="w-26 h-20" />
          </div>

          <nav className="flex space-x-6">
            <a href="#about" className="hover:underline">
              About
            </a>
            <a href="#privacy" className="hover:underline">
              Privacy Policy
            </a>
            <a href="#contact" className="hover:underline">
              Contact
            </a>
          </nav>

          <div className="flex space-x-4">
            <img
              src={facebookIcon}
              alt="Facebook"
              className="w-6 h-6 cursor-pointer"
            />
            <img
              src={twitterIcon}
              alt="Twitter"
              className="w-6 h-6 cursor-pointer"
            />
            <img
              src={instagramIcon}
              alt="Instagram"
              className="w-6 h-6 cursor-pointer"
            />
          </div>
        </div>

        <div className="w-full text-center mt-4 text-sm">
          © 2025 LearnHub. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
