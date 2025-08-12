import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Maria G.",
    text: "Danilo Remodeling transformed my kitchen into a dream space. The team was professional, on time, and delivered exactly what I wanted.",
    rating: 5,
    project: "Kitchen Remodeling",
  },
  {
    name: "James T.",
    text: "From start to finish, the process was smooth and stress-free. I highly recommend them for any remodeling work.",
    rating: 5,
    project: "Full Home Renovation",
  },
  {
    name: "Lena R.",
    text: "Attention to detail is unmatched! My bathroom renovation turned out better than I imagined.",
    rating: 5,
    project: "Bathroom Renovation",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-burgundy text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6">What Our Clients Say</h2>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers have to say about their experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300"
            >
              <CardContent className="p-6">
                <Quote className="w-8 h-8 text-gold mb-4" />

                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold fill-current" />
                  ))}
                </div>

                <p className="text-white/90 leading-relaxed mb-6 italic">"{testimonial.text}"</p>

                <div className="border-t border-white/20 pt-4">
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-gold text-sm">{testimonial.project}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
