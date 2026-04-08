import { motion } from "motion/react";
import { Instagram, Heart, MessageCircle } from "lucide-react";

const galleryImages = [
  { id: 1, image: "/foto/Gallery.jpeg" },
  { id: 2, image: "/foto/gallery 2.jpeg" },
  { id: 3, image: "/foto/gallery 3.jpeg" },
  { id: 4, image: "/foto/gallery4.jpeg" },
  { id: 5, image: "/foto/gallery 5.jpeg" },
  { id: 6, image: "/foto/Gallery.jpeg" },
];

const hoverImgVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.1,
    transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] }
  }
};

const overlayVariants = {
  rest: { opacity: 0 },
  hover: {
    opacity: 1,
    transition: { duration: 0.3 }
  }
};

const iconStagger = {
  rest: {},
  hover: {
    transition: { staggerChildren: 0.1 }
  }
};

const iconItem = {
  rest: { opacity: 0, y: 30, scale: 0.5 },
  hover: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 350, damping: 20 }
  }
};

export default function Gallery() {
  // Triple the array to ensure perfectly seamless infinite scrolling
  const tripleImages = [...galleryImages, ...galleryImages, ...galleryImages];

  return (
    <section id="gallery" className="py-24 bg-brand-cream overflow-hidden">
      {/* Inline styles for marquee animation */}
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(calc(-100% / 3)); }
          }
          .animate-marquee {
            animation: marquee 35s linear infinite;
            will-change: transform;
          }
          .animate-marquee:hover {
            animation-play-state: paused;
          }
        `}
      </style>

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-sm font-bold text-brand-green uppercase tracking-[0.2em] mb-4">Gallery</h2>
          <h3 className="text-4xl font-display font-bold text-brand-green-dark mb-6">
            Momen <span className="text-brand-green">Instagramable</span> Kami
          </h3>
          <p className="text-brand-green-dark/60">
            Lihat betapa cantiknya sajian kami. Jangan lupa tag @SegarTeler.id di setiap postinganmu!
          </p>
        </motion.div>
      </div>

      {/* Infinite slider container (full width) */}
      <div className="relative w-full overflow-hidden py-10 mt-4 group/slider">
        {/* Gradient fades for the edges to blend into background */}
        <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-brand-cream to-transparent z-10 pointer-events-none hidden md:block" />
        <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-brand-cream to-transparent z-10 pointer-events-none hidden md:block" />

        <div className="flex gap-6 w-max items-center animate-marquee cursor-grab active:cursor-grabbing px-6">
          {tripleImages.map((img, i) => {
            // Create an alternating height effect for a dynamic masonry-style flow
            const isLarge = i % 2 === 0;
            return (
              <motion.div
                key={`gallery-${i}`}
                whileHover="hover"
                initial="rest"
                animate="rest"
                className={`relative overflow-hidden rounded-[2rem] shadow-lg cursor-pointer shrink-0 border-4 border-white ${isLarge ? "w-[260px] h-[360px] md:w-[340px] md:h-[460px]" : "w-[220px] h-[320px] md:w-[280px] md:h-[380px]"
                  }`}
              >
                <motion.img
                  src={img.image}
                  alt="Gallery"
                  variants={hoverImgVariants}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <motion.div
                  variants={overlayVariants}
                  className="absolute inset-0 bg-brand-green-dark/50 flex items-center justify-center pointer-events-none"
                >
                  <motion.div variants={iconStagger} className="flex gap-5 text-white pointer-events-auto">
                    <motion.div variants={iconItem} className="flex flex-col items-center gap-1 group/icon">
                      <Heart className="w-8 h-8 fill-transparent hover:fill-white hover:text-white transition-all duration-300 cursor-pointer" />
                      <span className="text-[10px] font-bold font-display tracking-widest uppercase">1.2k</span>
                    </motion.div>
                    <motion.div variants={iconItem} className="flex flex-col items-center gap-1 group/icon">
                      <MessageCircle className="w-8 h-8 hover:fill-white transition-all duration-300 cursor-pointer" />
                      <span className="text-[10px] font-bold font-display tracking-widest uppercase">84</span>
                    </motion.div>
                    <motion.div variants={iconItem} className="flex flex-col items-center gap-1 group/icon">
                      <Instagram className="w-8 h-8 hover:scale-110 transition-all duration-300 cursor-pointer" />
                      <span className="text-[10px] font-bold font-display tracking-widest uppercase">View</span>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 text-center"
        >
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white border border-brand-green/20 text-brand-green-dark px-8 py-4 rounded-full font-bold hover:bg-brand-green hover:text-white transition-all shadow-sm hover:shadow-xl hover:-translate-y-1"
          >
            <Instagram className="w-5 h-5" />
            Follow @SegarTeler.id
          </a>
        </motion.div>
      </div>
    </section>
  );
}
