import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-warm-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-burgundy mb-6">
            Let's Start Your Project
          </h2>
          <p className="text-lg md:text-xl text-charcoal max-w-2xl mx-auto">
            Ready to transform your home? Get in touch for a free consultation and estimate.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="shadow-xl border-0">
            <CardContent className="p-8">
              <h3 className="font-serif text-2xl font-bold text-charcoal mb-6">Get Your Free Estimate</h3>

              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">First Name</label>
                    <Input placeholder="John" className="border-gray-300 focus:border-burgundy focus:ring-burgundy" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Last Name</label>
                    <Input placeholder="Doe" className="border-gray-300 focus:border-burgundy focus:ring-burgundy" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Email Address</label>
                  <Input
                    type="email"
                    placeholder="john@example.com"
                    className="border-gray-300 focus:border-burgundy focus:ring-burgundy"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Phone Number</label>
                  <Input
                    type="tel"
                    placeholder="(555) 123-4567"
                    className="border-gray-300 focus:border-burgundy focus:ring-burgundy"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Project Type</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-burgundy focus:ring-burgundy focus:outline-none">
                    <option>Select a service</option>
                    <option>Kitchen Remodeling</option>
                    <option>Bathroom Renovation</option>
                    <option>Full Home Renovation</option>
                    <option>Basement Finishing</option>
                    <option>Custom Carpentry</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Project Details</label>
                  <Textarea
                    placeholder="Tell us about your project vision, timeline, and any specific requirements..."
                    rows={4}
                    className="border-gray-300 focus:border-burgundy focus:ring-burgundy"
                  />
                </div>

                <Button className="w-full bg-burgundy hover:bg-burgundy/90 text-white py-3 text-lg rounded-lg transition-all duration-200 hover:shadow-lg">
                  Request Free Estimate
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-2xl font-bold text-charcoal mb-6">Get In Touch</h3>
              <p className="text-gray-600 leading-relaxed mb-8">
                We're here to answer your questions and help bring your remodeling vision to life. Contact us today to
                schedule your free consultation.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-burgundy/10 p-3 rounded-full">
                  <Phone className="w-6 h-6 text-burgundy" />
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal mb-1">Phone</h4>
                  <p className="text-gray-600">(555) 123-4567</p>
                  <p className="text-sm text-gray-500">Call or text anytime</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-burgundy/10 p-3 rounded-full">
                  <Mail className="w-6 h-6 text-burgundy" />
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal mb-1">Email</h4>
                  <p className="text-gray-600">info@daniloremodeling.com</p>
                  <p className="text-sm text-gray-500">We respond within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-burgundy/10 p-3 rounded-full">
                  <MapPin className="w-6 h-6 text-burgundy" />
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal mb-1">Service Area</h4>
                  <p className="text-gray-600">Greater Metropolitan Area</p>
                  <p className="text-sm text-gray-500">Free estimates within 30 miles</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-burgundy/10 p-3 rounded-full">
                  <Clock className="w-6 h-6 text-burgundy" />
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal mb-1">Business Hours</h4>
                  <p className="text-gray-600">Mon - Fri: 7:00 AM - 6:00 PM</p>
                  <p className="text-gray-600">Sat: 8:00 AM - 4:00 PM</p>
                  <p className="text-sm text-gray-500">Emergency calls accepted</p>
                </div>
              </div>
            </div>

            <Card className="bg-burgundy text-white border-0">
              <CardContent className="p-6">
                <h4 className="font-serif text-xl font-bold mb-3">Ready to Get Started?</h4>
                <p className="mb-4 opacity-90">
                  Schedule your free in-home consultation today and let's discuss your dream project.
                </p>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-burgundy bg-transparent"
                >
                  Schedule Consultation
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
