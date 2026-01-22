import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export function PortfolioSection() {
  const ventures = [
    {
      name: "Curio",
      logo: "https://static.wixstatic.com/media/b33b45_188917a3dd094a14bbb6e1ee556722e3~mv2.png/v1/fill/w_206,h_57,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/b33b45_188917a3dd094a14bbb6e1ee556722e3~mv2.png",
    },
    {
      name: "Ed Chess",
      logo: "https://static.wixstatic.com/media/b33b45_02355fee760a4525978df7573d4e4eae~mv2.png/v1/fill/w_163,h_165,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/b33b45_02355fee760a4525978df7573d4e4eae~mv2.png",
    },
    {
      name: "Loot Mogul",
      logo: "https://static.wixstatic.com/media/b33b45_a99f499138b1462487942cef65bb79ce~mv2.png/v1/fill/w_219,h_57,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/b33b45_a99f499138b1462487942cef65bb79ce~mv2.png",
    },
    {
      name: "Pundi",
      logo: "https://static.wixstatic.com/media/b33b45_937125b5f9564a14b05cf2c5fd3e9600~mv2.png/v1/fill/w_150,h_82,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/pundi%20x%20logo.png",
    },
    {
      name: "Shyft",
      logo: "https://static.wixstatic.com/media/b33b45_3a9a8e68ba3844b9ab437b681bdbecfc~mv2.png/v1/fill/w_163,h_91,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/shyft%20logo.png",
    },
    {
      name: "StreamNFT",
      logo: "https://static.wixstatic.com/media/b33b45_0acf314b66b8425ab806084fd29fe8b2~mv2.png/v1/fill/w_126,h_126,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/b33b45_0acf314b66b8425ab806084fd29fe8b2~mv2.png",
    },
  ];

  return (
    <section id="ventures" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          {...fadeInUp}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">
            Our Ventures
          </h2>
          <p className="text-lg text-gray-600">
            Trusted by innovative companies across AI,
            blockchain, and traditional industries
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
        >
          {ventures.map((venture, index) => (
            <motion.div
              key={venture.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex items-center justify-center p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-300"
            >
              <img
                src={venture.logo}
                alt={venture.name}
                className="max-w-full h-auto opacity-70 hover:opacity-100 transition-opacity duration-300"
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        ></motion.div>
      </div>
    </section>
  );
}