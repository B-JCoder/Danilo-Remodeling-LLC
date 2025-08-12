import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "How long will my project take?",
    answer:
      "Timelines vary depending on project size and complexity. Kitchen remodels typically take 3-6 weeks, bathroom renovations 2-4 weeks, and full home renovations 2-4 months. We provide a detailed schedule during the planning phase and keep you updated throughout the process.",
  },
  {
    question: "Do you offer free estimates?",
    answer:
      "Yes, we provide free, no-obligation estimates for all remodeling projects. Our team will visit your home, discuss your vision, assess the space, and provide a detailed quote within 48 hours.",
  },
  {
    question: "Are you licensed and insured?",
    answer:
      "Absolutely. We are fully licensed and insured for your peace of mind. Our insurance covers both liability and workers' compensation, protecting you and our team throughout the project.",
  },
  {
    question: "Can you work within my budget?",
    answer:
      "We work closely with clients to design solutions that match both their vision and budget. During our consultation, we'll discuss your priorities and suggest options that maximize value while staying within your financial comfort zone.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We proudly serve the greater metropolitan area and surrounding communities. Contact us to confirm service availability in your specific location.",
  },
  {
    question: "Do you handle permits and inspections?",
    answer:
      "Yes, we handle all necessary permits and coordinate inspections as required. Our team is familiar with local building codes and regulations, ensuring your project meets all requirements.",
  },
]

export function FAQSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-burgundy mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-lg md:text-xl text-charcoal max-w-2xl mx-auto">
              Get answers to common questions about our remodeling process, timelines, and services.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-gray-200 rounded-lg px-6 hover:shadow-md transition-shadow duration-200"
              >
                <AccordionTrigger className="text-left font-semibold text-charcoal hover:text-burgundy transition-colors duration-200 py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed pb-6">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
