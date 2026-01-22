import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export function TestimonialsSection() {
  const testimonials = [
    {
      quote: "At Scale Moment, Manan and David are reliable and excellent executioners. Being strategic thinkers and contributing to Pundi X as OGs.",
      author: "Zac Cheah",
      title: "CEO - Pundi X"
    },
    {
      quote: "I am immensely grateful to Scale Moment as Advisors, for their invaluable support in shaping our strategic initiatives. Their extensive network and genuine dedication to connecting people have proven to be invaluable assets. The transparency, regular updates, and prompt responsiveness created a collaborative atmosphere that instilled trust and confidence. I highly recommend Scale Moment for their strategic prowess and commitment to client success.",
      author: "Yugal Chittara",
      title: "CEO - StreamNFT"
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <motion.div {...fadeInUp} className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">Why Work With Us</h2>
          <p className="text-lg text-gray-600">
            Trusted by leading founders and executives
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="mb-6">
                <svg
                  className="w-10 h-10 text-slate-300"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                {testimonial.quote}
              </p>
              <div className="border-t border-gray-200 pt-4">
                <p className="text-slate-900">{testimonial.author}</p>
                <p className="text-sm text-gray-500">{testimonial.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
