"use client";
import { useState } from "react";
import Head from "next/head";
import {
  FileText,
  DollarSign,
  Paperclip,
  StickyNote,
  Zap,
  Smartphone,
  Lock,
  CheckCircle,
  ArrowRight,
  Star,
} from "lucide-react";

export default function InvoiceGeneratorLanding() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Email submitted:", email);
  };

  return (
    <>
      <Head>
        <title>Invoice Generator | Get paid right away!</title>
        <meta
          name="description"
          content="Create beautiful invoices in seconds and get paid faster with the most flexible invoice generator on the planet."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
        {/* Navigation */}
        <nav
          className="flex items-center justify-between p-6 max-w-7xl mx-auto"
          aria-label="Main navigation"
        >
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">InvoiceGen</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#features"
              className="text-gray-600 hover:text-indigo-600 transition-colors"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-gray-600 hover:text-indigo-600 transition-colors"
            >
              Pricing
            </a>
            <a
              href="#templates"
              className="text-gray-600 hover:text-indigo-600 transition-colors"
            >
              Templates
            </a>
            <a
              href="#support"
              className="text-gray-600 hover:text-indigo-600 transition-colors"
            >
              Support
            </a>
          </div>

          <div className="flex items-center space-x-4">
            <button className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">
              Log in
            </button>
            <button className="bg-white text-indigo-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors shadow-sm">
              Sign up
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-12 md:py-20">
          <div className="flex flex-col md:flex-row items-center">
            {/* Left Content */}
            <div className="md:w-1/2 mb-12 md:mb-0">
              <div className="mb-4 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800">
                <Star className="w-4 h-4 mr-1" />
                Trusted by 5000+ businesses
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Get paid{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                  right away!
                </span>
              </h1>

              <p className="text-xl text-gray-600 mb-8 max-w-lg">
                By sending customers the most flexible invoice on the planet.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center">
                  Create invoice in seconds
                  <ArrowRight className="ml-2 w-5 h-5" />
                </button>
                <button className="bg-white text-indigo-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-colors border border-gray-200 flex items-center justify-center">
                  View demo
                </button>
              </div>

              {/* Testimonials */}
              <div className="space-y-6">
                <div className="relative bg-white p-5 rounded-2xl shadow-md max-w-xs">
                  <div className="absolute -top-3 -left-3 w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-gray-700 italic mb-3">
                    "That was the easiest invoice I've ever paid lol"
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                      <span className="text-indigo-600 font-semibold text-sm">
                        EP
                      </span>
                    </div>
                    <div className="ml-3">
                      <p className="text-gray-900 font-medium">Eleanor Pena</p>
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative bg-white p-5 rounded-2xl shadow-md max-w-xs ml-12">
                  <div className="absolute -top-3 -left-3 w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-gray-700 italic mb-3">
                    "Wow, that was fast! Professional invoices in just a few
                    clicks!"
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                      <span className="text-purple-600 font-semibold text-sm">
                        MJ
                      </span>
                    </div>
                    <div className="ml-3">
                      <p className="text-gray-900 font-medium">
                        Michael Johnson
                      </p>
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Invoice Preview */}
            <div className="md:w-1/2 relative">
              <div className="relative bg-white rounded-2xl shadow-xl p-8 max-w-lg mx-auto transform rotate-1">
                {/* Invoice Preview */}
                <div className="border border-gray-200 rounded-lg p-6 bg-white">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">
                        INVOICE
                      </h3>
                      <p className="text-sm text-gray-500">#INV-2023-001</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Date</p>
                      <p className="text-sm font-medium">Oct 15, 2023</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <p className="text-sm text-gray-500 mb-1">Bill To</p>
                    <p className="font-medium">Acme Corporation</p>
                    <p className="text-sm text-gray-600">123 Business Ave</p>
                    <p className="text-sm text-gray-600">
                      San Francisco, CA 94107
                    </p>
                  </div>

                  <div className="mb-6">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-500">
                        Web Development Services
                      </span>
                      <span className="font-medium">$1,200.00</span>
                    </div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-500">UI/UX Design</span>
                      <span className="font-medium">$800.00</span>
                    </div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-500">Consultation</span>
                      <span className="font-medium">$300.00</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-600">Subtotal</span>
                      <span>$2,300.00</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-600">Tax (8%)</span>
                      <span>$184.00</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span>$2,484.00</span>
                    </div>
                  </div>

                  <div className="mt-6 text-center">
                    <p className="text-xs text-gray-500 mb-2">
                      Thank you for your business!
                    </p>
                    <div className="h-8 w-32 bg-gradient-to-r from-indigo-100 to-purple-100 rounded mx-auto"></div>
                  </div>
                </div>
              </div>

              {/* Floating Decorative Elements */}
              <div className="absolute -top-8 -left-8 animate-bounce">
                <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full p-3 shadow-lg">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
              </div>

              <div
                className="absolute top-1/4 -right-6 animate-bounce"
                style={{ animationDelay: "0.5s" }}
              >
                <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-lg p-3 shadow-lg">
                  <Paperclip className="w-6 h-6 text-white" />
                </div>
              </div>

              <div
                className="absolute bottom-1/4 -left-6 animate-bounce"
                style={{ animationDelay: "1s" }}
              >
                <div className="bg-gradient-to-r from-pink-500 to-pink-600 rounded-lg p-3 shadow-lg">
                  <StickyNote className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Everything you need to get paid faster
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our invoice generator comes packed with powerful features
                designed to help you create professional invoices and get paid
                quickly.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
                <div className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <Zap className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  Lightning Fast
                </h3>
                <p className="text-gray-600 mb-4">
                  Create professional invoices in seconds, not minutes. Our
                  intuitive interface makes invoicing a breeze.
                </p>
                <a
                  href="#"
                  className="text-indigo-600 font-medium flex items-center"
                >
                  Learn more
                  <ArrowRight className="ml-1 w-4 h-4" />
                </a>
              </div>

              <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
                <div className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <Smartphone className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  Mobile Friendly
                </h3>
                <p className="text-gray-600 mb-4">
                  Create and send invoices from any device, anywhere. Our
                  responsive design works perfectly on all screen sizes.
                </p>
                <a
                  href="#"
                  className="text-indigo-600 font-medium flex items-center"
                >
                  Learn more
                  <ArrowRight className="ml-1 w-4 h-4" />
                </a>
              </div>

              <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
                <div className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <Lock className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  Secure & Reliable
                </h3>
                <p className="text-gray-600 mb-4">
                  Your data is encrypted and backed up securely. We take
                  security seriously so you can focus on your business.
                </p>
                <a
                  href="#"
                  className="text-indigo-600 font-medium flex items-center"
                >
                  Learn more
                  <ArrowRight className="ml-1 w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-600">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to get paid faster?
            </h2>
            <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
              Join thousands of businesses that use our invoice generator to
              create professional invoices and get paid quickly.
            </p>

            <form
              onSubmit={handleSubmit}
              className="max-w-md mx-auto flex flex-col sm:flex-row gap-4"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-grow px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
                required
                aria-label="Email address"
              />
              <button
                type="submit"
                className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Get Started
              </button>
            </form>

            <p className="text-indigo-200 mt-4 text-sm">
              Start your free 14-day trial. No credit card required.
            </p>
          </div>
        </section>

        {/* Partners Section */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-center text-gray-500 mb-8 font-medium">
              TRUSTED BY TEAMS AT
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
              {[
                "Freshworks",
                "Outreach",
                "Slack",
                "HubSpot",
                "Zoom",
                "Notion",
              ].map((company, index) => (
                <div
                  key={index}
                  className="text-gray-400 font-semibold text-xl hover:text-gray-600 transition-colors"
                >
                  {company}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between">
            <div className="mb-8 md:mb-0 md:w-1/3">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">InvoiceGen</span>
              </div>
              <p className="text-gray-400 mb-4">
                The simplest way to create beautiful invoices and get paid
                faster.
              </p>
              <div className="flex space-x-4">
                {[1, 2, 3, 4].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                    aria-label={`Social media link ${item}`}
                  >
                    <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center">
                      <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:w-2/3">
              <div>
                <h4 className="font-semibold mb-4 text-gray-300">Product</h4>
                <ul className="space-y-2">
                  {["Features", "Templates", "Pricing", "Integrations"].map(
                    (item, index) => (
                      <li key={index}>
                        <a
                          href="#"
                          className="text-gray-400 hover:text-white transition-colors"
                        >
                          {item}
                        </a>
                      </li>
                    )
                  )}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4 text-gray-300">Company</h4>
                <ul className="space-y-2">
                  {["About", "Blog", "Careers", "Contact"].map(
                    (item, index) => (
                      <li key={index}>
                        <a
                          href="#"
                          className="text-gray-400 hover:text-white transition-colors"
                        >
                          {item}
                        </a>
                      </li>
                    )
                  )}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4 text-gray-300">Support</h4>
                <ul className="space-y-2">
                  {[
                    "Help Center",
                    "Privacy Policy",
                    "Terms of Service",
                    "Status",
                  ].map((item, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className="text-gray-400 hover:text-white transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2023 InvoiceGen. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
