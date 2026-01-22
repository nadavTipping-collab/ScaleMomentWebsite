import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export function AboutSection() {
  const team = [
    {
      name: "David (Omri) Shabi",
      role: "Founder & CEO",
      image:
        "https://static.wixstatic.com/media/b33b45_6bb335ab99d246f69021a7b2b22371ad~mv2.jpg/v1/fill/w_443,h_431,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/david.jpg",
      linkedin: "https://www.linkedin.com/in/omrishabi/",
    },
    {
      name: "Manan Mehta",
      role: "Managing Partner",
      image:
        "https://static.wixstatic.com/media/b33b45_b7621c9171c649d8b1a0d8538785f2bb~mv2.jpg/v1/fill/w_443,h_431,al_c,lg_1,q_80,enc_avif,quality_auto/Manan.jpg",
      linkedin: "https://www.linkedin.com/in/mananmehta288/",
    },
    {
      name: "Konstantin Kalinin",
      role: "Managing Partner",
      image:
        "https://static.wixstatic.com/media/b33b45_ab1362c1b30d4bbba2259caf287913c8~mv2.jpg/v1/fill/w_443,h_431,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/kosta_edited.jpg",
      linkedin: "",
    },
    {
      name: "Nadav Hodeda Sharakny",
      role: "Partner",
      image:
        "https://cdn.prod.website-files.com/66e175769a12f4c1d290f2fa/693ff67c7dbf0bf4e7caf8fa_Image%20Wrapper%20(5).png",
      linkedin:
        "https://www.linkedin.com/in/nadav-hodeda-sharkany-1b4053228/",
    },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          {...fadeInUp}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">
            Who We Are
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            ScaleMoment is a strategic partner for ambitious
            founders navigating growth, capital raises, and
            transformative deals. We combine deep expertise in
            venture building, corporate development, and
            investment banking to help AI companies, startups,
            and traditional industries scale sustainably and
            unlock new opportunities. Our mission is to empower
            visionary leaders to achieve their peak potential.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-lg mb-4">
                <img
                  src={member.image}
                  alt={member.name}
                  className={`w-full aspect-square object-cover transition-transform duration-300 group-hover:scale-105 ${
                    member.name === "Nadav Hodeda Sharakny"
                      ? "object-[center_45%]"
                      : ""
                  }`}
                />
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-4 right-4 bg-white/90 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-blue-600 hover:text-white"
                  >
                    <Linkedin size={20} />
                  </a>
                )}
              </div>
              <h3 className="text-gray-900 mb-1">
                {member.name}
              </h3>
              <p className="text-gray-600">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}