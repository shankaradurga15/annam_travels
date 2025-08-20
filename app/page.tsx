import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Logo } from "@/components/ui/logo"
import { BrandPattern } from "@/components/ui/brand-pattern"
import { Car, MapPin, Shield, Star, Clock, Phone } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b relative">
        <BrandPattern variant="subtle" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex justify-between items-center h-16">
            <Logo size="md" />
            <div className="flex items-center space-x-4">
              <Link href="/login">
                <Button variant="outline" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <BrandPattern variant="subtle" />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="mb-8">
            <Logo size="xl" className="justify-center mb-6" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">Book Your Perfect Journey</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Professional travel booking system for cars, vans, and buses across India. State-level coverage with
            reliable service and trusted drivers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90">
                Start Booking Now
              </Button>
            </Link>
            <Link href="/admin/register">
              <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                Admin Access
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Choose Annam Travels?</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center relative overflow-hidden">
              <BrandPattern variant="subtle" />
              <CardHeader className="relative">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Car className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Multiple Vehicle Options</CardTitle>
              </CardHeader>
              <CardContent className="relative">
                <CardDescription>
                  Choose from cars, vans, and buses based on your travel needs and group size. All vehicles are
                  well-maintained and comfortable.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center relative overflow-hidden">
              <BrandPattern variant="subtle" />
              <CardHeader className="relative">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>State-Level Coverage</CardTitle>
              </CardHeader>
              <CardContent className="relative">
                <CardDescription>
                  Comprehensive coverage across all Indian states with local expertise, knowledge, and reliable service
                  partners.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center relative overflow-hidden">
              <BrandPattern variant="subtle" />
              <CardHeader className="relative">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Trusted & Secure</CardTitle>
              </CardHeader>
              <CardContent className="relative">
                <CardDescription>
                  Secure booking system with verified drivers, insured vehicles, and 24/7 customer support for your
                  peace of mind.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 bg-white relative">
        <BrandPattern variant="subtle" />
        <div className="max-w-6xl mx-auto relative">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">What Our Customers Say</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Rajesh Kumar",
                location: "Mumbai to Pune",
                rating: 5,
                comment: "Excellent service! The driver was punctual and the vehicle was clean and comfortable.",
              },
              {
                name: "Priya Sharma",
                location: "Delhi to Agra",
                rating: 5,
                comment: "Booked a van for family trip. Great experience with professional service throughout.",
              },
              {
                name: "Amit Patel",
                location: "Bangalore to Mysore",
                rating: 5,
                comment: "Reliable and affordable. Will definitely use Annam Travels for future bookings.",
              },
            ].map((testimonial, index) => (
              <Card key={index} className="relative">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                  <CardDescription>{testimonial.location}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 italic">"{testimonial.comment}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-white relative overflow-hidden">
        <BrandPattern variant="bold" />
        <div className="max-w-4xl mx-auto text-center relative">
          <h3 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h3>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of satisfied customers who trust Annam Travels for their transportation needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                Book Now
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              <Phone className="w-4 h-4 mr-2" />
              Call Us: +91-9876543210
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 relative">
        <BrandPattern variant="subtle" />
        <div className="max-w-6xl mx-auto relative">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <Logo variant="white" size="lg" className="mb-4" />
              <p className="text-gray-400 mb-4 max-w-md">
                Your trusted partner for safe, comfortable, and reliable journeys across India. Professional service
                with state-level coverage.
              </p>
              <div className="flex items-center gap-2 text-gray-400">
                <Clock className="w-4 h-4" />
                <span>24/7 Customer Support</span>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Car Booking</li>
                <li>Van Rental</li>
                <li>Bus Charter</li>
                <li>Airport Transfer</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Terms of Service</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">© 2024 Annam Travels. All rights reserved. Built with ❤️ for travelers.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
