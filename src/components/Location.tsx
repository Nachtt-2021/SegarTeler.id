import { motion } from "motion/react";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Location() {
  return (
    <section id="location" className="py-24 bg-white">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold text-brand-green uppercase tracking-[0.2em] mb-4">Lokasi Kami</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-brand-green-dark mb-8">
              Kunjungi Outlet <span className="text-brand-green">Terdekat</span>
            </h3>
            
            <div className="space-y-8 mb-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-brand-green/10 rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-brand-green" />
                </div>
                <div>
                  <h4 className="text-xl font-display font-bold text-brand-green-dark mb-2">Alamat Utama</h4>
                  <p className="text-brand-green-dark/60 leading-relaxed">
                    J6FG+QR3, JL.Pramuka Rajabasa Kec.Rajabasa, <br />
                    Kota Bandar Lampung, Lampung <br />
                    Perumahan Pramuka Garden Residence Blok F18
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-brand-green/10 rounded-2xl flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-brand-green" />
                </div>
                <div>
                  <h4 className="text-xl font-display font-bold text-brand-green-dark mb-2">Jam Operasional</h4>
                  <p className="text-brand-green-dark/60 leading-relaxed">
                    Senin - Minggu: 10.00 - 22.00 WIB
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-brand-green/10 rounded-2xl flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-brand-green" />
                </div>
                <div>
                  <h4 className="text-xl font-display font-bold text-brand-green-dark mb-2">Kontak</h4>
                  <p className="text-brand-green-dark/60 leading-relaxed">
                    WhatsApp: +62 896-7198-4112 <br />
                    Email: naufalridhomikail@gmail.com
                  </p>
                </div>
              </div>
            </div>

            <Button className="bg-brand-green hover:bg-brand-green-dark text-white rounded-full px-8 py-6 text-lg group">
              Lihat di Google Maps
              <ExternalLink className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-video lg:aspect-square rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
              {/* Updated Google Maps Embed for Bandar Lampung location */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972.336443422471!2d105.218524!3d-5.365528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e40d02336332155%3A0x6334f5979509498a!2sPramuka%20Garden%20Residence!5e0!3m2!1sid!2sid!4v1712567152000!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location"
              ></iframe>
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl hidden md:block border border-brand-green/10">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-brand-green rounded-full flex items-center justify-center text-white">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-green uppercase">Outlet Lampung</p>
                  <p className="text-sm font-bold text-brand-green-dark">Pramuka Garden</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
