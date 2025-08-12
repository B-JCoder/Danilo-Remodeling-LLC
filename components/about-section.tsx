import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Award, Users, Clock } from "lucide-react"

const features = [
  {
    icon: CheckCircle,
    title: "Licensed & Insured",
    description: "Fully licensed and insured for your complete peace of mind.",
  },
  {
    icon: Award,
    title: "Quality Craftsmanship",
    description: "Meticulous attention to detail in every project we undertake.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Skilled professionals with years of remodeling experience.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "We respect your time and deliver projects as promised.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-warm-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-burgundy mb-6">Who We Are</h2>
            <p className="text-lg text-charcoal leading-relaxed mb-6">
              At Danilo Remodeling LLC, we combine skill, creativity, and dedication to deliver results that exceed
              expectations. With years of experience in the remodeling industry, we pride ourselves on transparent
              communication, meticulous attention to detail, and a commitment to customer satisfaction.
            </p>

            <div className="bg-burgundy/5 border-l-4 border-burgundy p-6 mb-8">
              <h3 className="font-serif text-xl font-bold text-burgundy mb-2">Our Mission</h3>
              <p className="text-charcoal italic">
                To bring your vision to life through craftsmanship, integrity, and personalized service.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div key={feature.title} className="flex items-start space-x-3">
                  <feature.icon className="w-6 h-6 text-burgundy mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-charcoal mb-1">{feature.title}</h4>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative h-80 md:h-96 lg:h-[500px] rounded-lg overflow-hidden shadow-2xl">
              <img
                src="/images/cozy-living.jpg"
                alt="Beautiful remodeled living space showcasing our craftsmanship"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Stats Card */}
            <Card className="absolute -bottom-4 md:-bottom-6 -left-4 md:-left-6 bg-white shadow-xl border-0">
              <CardContent className="p-4 md:p-6">
                <div className="flex items-center space-x-3 md:space-x-4">
                  <div className="text-center">
                    <div className="text-xl md:text-2xl font-bold text-burgundy">15+</div>
                    <div className="text-xs md:text-sm text-gray-600">Years Experience</div>
                  </div>
                  <div className="w-px h-10 md:h-12 bg-gray-200" />
                  <div className="text-center">
                    <div className="text-xl md:text-2xl font-bold text-burgundy">500+</div>
                    <div className="text-xs md:text-sm text-gray-600">Projects Completed</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
