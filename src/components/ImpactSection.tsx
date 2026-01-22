import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

function Counter({
  end,
  duration = 2000,
  suffix = "",
}: {
  end: number;
  duration?: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1,
      );

      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isVisible]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      onViewportEnter={() => setIsVisible(true)}
      transition={{ duration: 0.6 }}
      className="text-5xl md:text-6xl text-slate-800 mb-4"
    >
      {count}
      {suffix}
    </motion.div>
  );
}

export function ImpactSection() {
  const stats = [
    { label: "Strategic Partnerships", value: 50, suffix: "+" },
    { label: "Deals Supported", value: 100, suffix: "M+" },
    { label: "Countries Reached", value: 13, suffix: "+" },
  ];

  const testimonials = [
    {
      quote:
        "At Scale Moment, Manan and David are reliable and excellent executioners. Being strategic thinkers and contributing to Pundi X as OGs.",
      author: "Zac Cheah",
      role: "CEO - Pundi X",
    },
    {
      quote:
        "I am immensely grateful to Scale Moment as Advisors, for their invaluable support in shaping our strategic initiatives. Their extensive network and genuine dedication to connecting people have proven to be invaluable assets. The transparency, regular updates, and prompt responsiveness created a collaborative atmosphere that instilled trust and confidence. I highly recommend Scale Moment for their strategic prowess and commitment to client success.",
      author: "Yugal Chittara",
      role: "CEO - StreamNFT",
    },
  ];

  return (
    <section id="impact" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div
          {...fadeInUp}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">
            Why Work With Us
          </h2>
          <p className="text-lg text-gray-600">
            Trusted by leading founders and executives
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="text-center"
            >
              <Counter end={stat.value} suffix={stat.suffix} />
              <p className="text-gray-700 text-lg">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <p className="text-gray-700 italic mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div>
                <p className="text-gray-900">
                  {testimonial.author}
                </p>
                <p className="text-gray-600">
                  {testimonial.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}