import { motion } from "framer-motion";
import {
  TrendingUp,
  Briefcase,
  DollarSign,
} from "lucide-react";
import { Card } from "./ui/card";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export function ServicesSection() {
  const services = [
    {
      icon: Briefcase,
      title: "Investment Banking",
      description:
        "M&A advisory, deal structuring, and transaction support for transformative acquisitions and mergers.",
      color: "bg-slate-100 text-slate-700",
    },
    {
      icon: DollarSign,
      title: "Capital Raising",
      description:
        "Fundraising strategy, investor relations, and execution support for seed to growth-stage rounds and secondaries.",
      color: "bg-slate-100 text-slate-700",
    },
    {
      icon: TrendingUp,
      title: "Corporate Development",
      description:
        "Strategic partnerships, alliances, and business development initiatives to accelerate market presence and scale.",
      color: "bg-slate-100 text-slate-700",
    },
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div
          {...fadeInUp}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">
            Our Focus
          </h2>
          <p className="text-lg text-gray-600">
            Comprehensive solutions for founders at every stage
            of their journey
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
              >
                <Card className="p-8 h-full hover:shadow-md transition-all duration-300 bg-white border-gray-200">
                  <div
                    className={`w-14 h-14 rounded-lg ${service.color} flex items-center justify-center mb-6`}
                  >
                    <Icon size={28} />
                  </div>
                  <h3 className="text-2xl text-gray-900 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}