import { motion } from "motion/react";
import { ShieldCheck, Lightbulb, Users, Sparkles, Heart } from "lucide-react";

const values = [
  {
    title: "Quality",
    desc: "Hanya menggunakan bahan baku terbaik dan buah segar pilihan.",
    icon: ShieldCheck,
    color: "bg-blue-500",
  },
  {
    title: "Innovation",
    desc: "Terus berkreasi menciptakan varian rasa es teler yang unik.",
    icon: Lightbulb,
    color: "bg-yellow-500",
  },
  {
    title: "Customer First",
    desc: "Kepuasan pelanggan adalah prioritas utama dalam setiap sajian.",
    icon: Users,
    color: "bg-green-500",
  },
  {
    title: "Hygiene",
    desc: "Menjaga kebersihan proses pembuatan dengan standar tinggi.",
    icon: Sparkles,
    color: "bg-purple-500",
  },
  {
    title: "Creativity",
    desc: "Menyajikan es teler dengan tampilan estetik dan modern.",
    icon: Heart,
    color: "bg-red-500",
  },
];

export default function Values() {
  return (
    <section className="py-24 bg-brand-cream">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-brand-green uppercase tracking-[0.2em] mb-4">Nilai Perusahaan</h2>
          <h3 className="text-4xl font-display font-bold text-brand-green-dark">
            Komitmen Kami untuk <span className="text-brand-green">Kualitas Terbaik</span>
          </h3>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all group text-center border border-brand-green/5"
            >
              <div className={`w-14 h-14 ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-6 text-white shadow-lg group-hover:scale-110 transition-transform`}>
                <value.icon className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-display font-bold text-brand-green-dark mb-3">{value.title}</h4>
              <p className="text-sm text-brand-green-dark/60 leading-relaxed">
                {value.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
