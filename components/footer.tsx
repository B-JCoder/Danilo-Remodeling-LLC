import Image from "next/image"
import { Facebook, Instagram, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-charcoal text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <Image src="/images/logo.png" alt="Danilo Remodeling LLC" width={40} height={40} className="w-10 h-10" />
              <div>
                <h3 className="font-serif text-xl font-bold text-white">DANILO</h3>
                <p className="text-sm text-gray-400 -mt-1">REMODELING LLC</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
              Transforming homes with timeless craftsmanship, precision, and passion. Your trusted partner for all
              remodeling needs.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-burgundy/20 p-2 rounded-full hover:bg-burgundy transition-colors duration-200">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-burgundy/20 p-2 rounded-full hover:bg-burgundy transition-colors duration-200">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-burgundy/20 p-2 rounded-full hover:bg-burgundy transition-colors duration-200">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4">Our Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-gold transition-colors duration-200">
                  Kitchen Remodeling
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors duration-200">
                  Bathroom Renovations
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors duration-200">
                  Full Home Renovations
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors duration-200">
                  Basement Finishing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors duration-200">
                  Custom Carpentry
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact Info</h4>
            <ul className="space-y-2 text-gray-300">
              <li>(555) 123-4567</li>
              <li>info@daniloremodeling.com</li>
              <li>Greater Metropolitan Area</li>
              <li>Licensed & Insured</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">© 2024 Danilo Remodeling LLC. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-gold text-sm transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-gold text-sm transition-colors duration-200">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
