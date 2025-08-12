import { Card, CardContent } from "@/components/ui/card"
import { Hammer, Bath, Home, StepBackIcon as Stairs, Wrench, ArrowRight } from "lucide-react"

const services = [
  {
    icon: Hammer,
    title: "Kitchen Remodeling",
    description:
      "Modern designs, functional layouts, and premium finishes that transform your kitchen into the heart of your home.",
    image: "/images/kitchen-remodel.jpg",
  },
  {
    icon: Bath,
    title: "Bathroom Renovations",
    description:
      "Spa-like retreats with quality fixtures, sleek tiling, and luxurious finishes for ultimate relaxation.",
    image: "/images/modern-living.jpg",
  },
  {
    icon: Home,
    title: "Full Home Renovations",
    description:
      "Comprehensive upgrades from flooring to roofing, creating cohesive beauty throughout your entire home.",
    image: "/images/cozy-living.jpg",
  },
  {
    icon: Stairs,
    title: "Basement Finishing",
    description:
      "Transform unused space into extraordinary living areas, entertainment rooms, or functional home offices.",
    image: "/images/commercial-hallway.jpg",
  },
  {
    icon: Wrench,
    title: "Custom Carpentry",
    description:
      "Unique, handcrafted woodwork including built-ins, cabinetry, and architectural details that elevate your space.",
    image: "/images/kitchen-design.jpg",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-burgundy mb-6">
            Our Remodeling Expertise
          </h2>
          <p className="text-lg md:text-xl text-charcoal max-w-3xl mx-auto leading-relaxed">
            We specialize in turning houses into dream homes. Whether you want a modern kitchen, a luxury bathroom, or a
            full home makeover, our team is here to make it happen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundImage: `url('${service.image}')` }}
                />
                <div className="absolute inset-0 bg-burgundy/20 group-hover:bg-burgundy/10 transition-colors duration-300" />
                <div className="absolute top-4 left-4 bg-white/90 p-3 rounded-full">
                  <service.icon className="w-6 h-6 text-burgundy" />
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="font-serif text-xl font-bold text-charcoal mb-3 group-hover:text-burgundy transition-colors duration-200">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
                <div className="flex items-center text-burgundy font-medium group-hover:text-gold transition-colors duration-200">
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
