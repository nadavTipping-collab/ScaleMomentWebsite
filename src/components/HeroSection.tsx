import { motion } from "framer-motion";
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  scrollToSection: (id: string) => void;
}

export function HeroSection({ scrollToSection }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-900"
    >
      {/* Mountain background image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1728271524932-af1af1ccda0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudCUyMGV2ZXJlc3QlMjBtb3VudGFpbiUyMHBlYWt8ZW58MXx8fHwxNzU5MzEzMDA2fDA&ixlib=rb-4.1.0&q=80&w=1080)',
        }}
      />
      
      {/* Dark overlay for better text readability and "under radar" feel */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/70 to-slate-900/90" />

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl text-white mb-6"
          >
            Helping Founders Scale Peaks
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-12"
          >
            Corporate development, fundraising, M&A, and venture building.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              onClick={() => scrollToSection('contact')}
              className="bg-white text-slate-900 hover:bg-gray-100 text-lg px-8 py-6"
            >
              Get in Touch
              <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button
              size="lg"
              onClick={() => scrollToSection('services')}
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-slate-900 bg-white/5 text-lg px-8 py-6 transition-all duration-300"
            >
              Explore Services
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}