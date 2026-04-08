import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Leaf } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-green/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-brand-yellow/10 rounded-full blur-3xl -z-10" />

      <div className="container grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 bg-brand-green/10 text-brand-green-dark px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green"></span>
            </span>
            Premium Es Teler Experience
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold text-brand-green-dark leading-[1.1] mb-6">
            Segarnya Tradisi, <br />
            <span className="text-brand-green">Modernnya Sensasi</span>
          </h1>
          
          <p className="text-lg text-brand-green-dark/70 mb-10 max-w-lg leading-relaxed">
            Nikmati kelezatan es teler autentik dengan sentuhan modern. 
            Dibuat dari bahan-bahan pilihan berkualitas tinggi untuk menghadirkan kesegaran premium di setiap suapan.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button className="bg-brand-green hover:bg-brand-green-dark text-white rounded-full px-8 py-6 text-lg group">
              Lihat Menu
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" className="border-brand-green text-brand-green hover:bg-brand-green/5 rounded-full px-8 py-6 text-lg">
              Pesan Sekarang
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://picsum.photos/seed/user${i}/100/100`}
                  alt="User"
                  className="w-12 h-12 rounded-full border-4 border-brand-cream object-cover"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <div>
              <p className="text-sm font-bold text-brand-green-dark">1,000+ Pelanggan Puas</p>
              <div className="flex text-brand-yellow">
                {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
            <img
              src="/foto/utama.jpeg"
              alt="Es Teler Premium"
              className="w-full h-auto object-cover aspect-[4/5]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-green-dark/60 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <p className="text-sm font-medium opacity-80 mb-1 uppercase tracking-widest">Our Signature</p>
              <h3 className="text-2xl font-display font-bold">Es Teler Premium Mix</h3>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-brand-yellow rounded-full flex items-center justify-center shadow-lg animate-bounce z-20">
            <div className="text-center">
              <p className="text-[10px] font-bold uppercase leading-none">Mulai</p>
              <p className="text-xl font-display font-black leading-none">25K</p>
            </div>
          </div>
          
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white p-4 rounded-3xl shadow-xl z-20 hidden md:block">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-brand-green/10 rounded-full flex items-center justify-center">
                <Leaf className="w-5 h-5 text-brand-green" />
              </div>
              <p className="text-xs font-bold text-brand-green-dark">100% Bahan Alami</p>
            </div>
            <p className="text-[10px] text-brand-green-dark/60">Kami hanya menggunakan buah-buahan segar pilihan setiap harinya.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
