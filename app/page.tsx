'use client'; // Add this line at the top

import React, { useRef } from 'react'
import { Truck, Package, Clock, Shield, Menu, MapPin, Mail, Phone, ExternalLink, Award } from 'lucide-react'
import { Button } from "@/components/ui/button"
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Top Speed Logistics',
  description: 'Fast, reliable logistics solutions for your business',
}

export default function Component() {
  const contactRef = useRef<HTMLDivElement>(null)

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <a href="#" className="flex items-center">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/TSlogo-T2KymD2tLk8giNPMEkPA8Wx3Zen045.jpg"
                  alt="Top Speed Logo"
                  width={50}
                  height={50}
                  className="h-8 w-auto"
                />
                <span className="sr-only">Top Speed</span>
              </a>
            </div>
            <nav className="hidden md:block">
              <ul className="flex space-x-4">
                <li><a href="#" className="text-gray-700 hover:text-red-600">Home</a></li>
                <li><a href="#" className="text-gray-700 hover:text-red-600">Services</a></li>
                <li><a href="#" className="text-gray-700 hover:text-red-600">About</a></li>
                <li><a href="#" className="text-gray-700 hover:text-red-600">Contact</a></li>
              </ul>
            </nav>
            <div className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gray-100 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Fast, Reliable Logistics Solutions</h1>
            <p className="text-xl mb-8">Delivering your goods with speed and precision</p>
            <Button className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-full" onClick={scrollToContact}>
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center bg-gray-50 p-6 rounded-lg shadow-sm">
              <Truck className="w-16 h-16 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Ground Transport</h3>
              <p>Efficient and reliable ground transportation solutions.</p>
            </div>
            <div className="text-center bg-gray-50 p-6 rounded-lg shadow-sm">
              <Package className="w-16 h-16 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Warehousing</h3>
              <p>Secure storage and inventory management services.</p>
            </div>
            <div className="text-center bg-gray-50 p-6 rounded-lg shadow-sm">
              <Clock className="w-16 h-16 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Express Delivery</h3>
              <p>Fast and timely delivery for urgent shipments.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-gray-100 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Top Speed</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start bg-white p-6 rounded-lg shadow-sm">
              <Shield className="w-12 h-12 text-red-600 mr-4 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Secure Shipping</h3>
                <p>Your goods are protected with our advanced security measures.</p>
              </div>
            </div>
            <div className="flex items-start bg-white p-6 rounded-lg shadow-sm">
              <Clock className="w-12 h-12 text-red-600 mr-4 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold mb-2">On-Time Delivery</h3>
                <p>We pride ourselves on punctuality and meeting deadlines.</p>
              </div>
            </div>
            <div className="flex items-start bg-white p-6 rounded-lg shadow-sm">
              <Truck className="w-12 h-12 text-red-600 mr-4 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Global Network</h3>
                <p>Our extensive network ensures worldwide coverage.</p>
              </div>
            </div>
            <div className="flex items-start bg-white p-6 rounded-lg shadow-sm">
              <Award className="w-12 h-12 text-red-600 mr-4 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold mb-2">High Experience</h3>
                <p>With over 7 years in the industry, we bring expertise to every shipment.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section ref={contactRef} className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Contact Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-4">Our Location</h3>
              <div className="flex items-start mb-4">
                <MapPin className="w-6 h-6 text-red-600 mr-2 flex-shrink-0" />
                <p>Al Hakam AL Mountaser St.<br />Riyadh, 12212<br />Saudi Arabia</p>
              </div>
              <div className="relative w-full h-64 mb-4">
                <Image
                  src="/placeholder.svg?height=300&width=400"
                  alt="Map of Top Speed Logistics location"
                  layout="fill"
                  objectFit="cover"
                  className="rounded-lg"
                />
              </div>
              <a 
                href="https://www.google.com/maps?q=Top+Speed+Logistics,+Riyadh,+Saudi+Arabia" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-red-600 hover:text-red-800 flex items-center justify-center"
              >
                View on Google Maps <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-4">Get in Touch</h3>
              <p className="mb-6">We're here to help with all your logistics needs. Reach out to us for a quote or any inquiries.</p>
              <div className="space-y-4">
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center" onClick={() => window.location.href = 'mailto:info@topspeedksa.com'}>
                  <Mail className="mr-2 h-4 w-4" /> Email Us
                </Button>
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center" onClick={() => window.location.href = 'tel:+966563945874'}>
                  <Phone className="mr-2 h-4 w-4" /> Call Us
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Top Speed</h3>
              <p>Fast, reliable logistics solutions for your business.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-red-600">Home</a></li>
                <li><a href="#" className="hover:text-red-600">Services</a></li>
                <li><a href="#" className="hover:text-red-600">About</a></li>
                <li><a href="#" className="hover:text-red-600">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
              <p>Al Hakam AL Mountaser St.</p>
              <p>Riyadh, 12212</p>
              <p>Phone: +966563945874</p>
              <p>Email: info@topspeedksa.com</p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center">
            <p>&copy; 2024 Top Speed Logistics. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

