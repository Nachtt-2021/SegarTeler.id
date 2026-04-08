import { motion } from "motion/react";
import { CheckCircle2, Target, Eye } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-xl">
              <img
                src="/foto/tentang kami.jpeg"
                alt="Tentang SegarTeler"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-brand-green p-8 rounded-3xl shadow-xl text-white hidden md:block">
              <p className="text-4xl font-display font-bold mb-1">2026</p>
              <p className="text-sm font-medium opacity-80">Tahun Berdiri</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold text-brand-green uppercase tracking-[0.2em] mb-4">Tentang Kami</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-brand-green-dark mb-6 leading-tight">
              Inovasi Tradisi dalam <br />
              <span className="text-brand-green">Setiap Tetes Kesegaran</span>
            </h3>
            <p className="text-lg text-brand-green-dark/70 mb-8 leading-relaxed">
              PT Segar Teler Nusantara hadir dengan brand SegarTeler.id untuk mendefinisikan ulang cara kita menikmati minuman tradisional Indonesia. Kami percaya bahwa Es Teler adalah warisan rasa yang luar biasa, dan misi kami adalah membawanya ke level yang lebih tinggi dengan sentuhan modern, premium, dan estetik.
            </p>
            <p className="text-lg text-brand-green-dark/70 mb-10 leading-relaxed">
              Berawal dari kecintaan pada kuliner lokal, kami berinovasi menciptakan varian menu yang instagramable tanpa menghilangkan cita rasa autentik yang kita semua kenal dan cintai.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Bahan Premium & Segar",
                "Tampilan Instagramable",
                "Rasa Autentik Modern",
                "Pelayanan Standar Tinggi"
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-green" />
                  <span className="font-semibold text-brand-green-dark">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div id="vision" className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-brand-green/5 p-10 rounded-[2.5rem] border border-brand-green/10"
          >
            <div className="w-16 h-16 bg-brand-green rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-brand-green/20">
              <Eye className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-2xl font-display font-bold text-brand-green-dark mb-4">Visi Kami</h4>
            <p className="text-brand-green-dark/70 leading-relaxed text-lg">
              Menjadi perusahaan minuman tradisional modern terdepan di Indonesia yang menginspirasi gaya hidup sehat dan bangga akan kuliner nusantara.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-brand-yellow/5 p-10 rounded-[2.5rem] border border-brand-yellow/10"
          >
            <div className="w-16 h-16 bg-brand-yellow rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-brand-yellow/20">
              <Target className="w-8 h-8 text-brand-green-dark" />
            </div>
            <h4 className="text-2xl font-display font-bold text-brand-green-dark mb-4">Misi Kami</h4>
            <ul className="space-y-3">
              {[
                "Menggunakan bahan berkualitas tinggi dan segar setiap hari.",
                "Inovasi menu berkelanjutan mengikuti tren pasar.",
                "Memberikan pelayanan terbaik dan konsisten.",
                "Digital marketing yang aktif dan kreatif.",
                "Ekspansi franchise untuk menjangkau lebih banyak pecinta kuliner."
              ].map((misi, i) => (
                <li key={i} className="flex gap-3 text-brand-green-dark/70 leading-relaxed">
                  <span className="font-bold text-brand-green">•</span>
                  {misi}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
