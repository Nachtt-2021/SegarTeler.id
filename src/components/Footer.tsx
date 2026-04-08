import { Leaf, Instagram, Twitter, Facebook, Youtube, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-brand-green-dark text-white pt-24 pb-12 overflow-hidden relative">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="container relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-8 group">
              <div className="bg-brand-green p-1.5 rounded-lg">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-display font-bold text-white">
                SegarTeler<span className="text-brand-green">.id</span>
              </span>
            </a>
            <p className="text-white/60 leading-relaxed mb-8">
              Membawa kesegaran es teler tradisional ke era modern dengan kualitas premium dan tampilan estetik.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-green transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-display font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {["Home", "Tentang Kami", "Visi & Misi", "Menu Favorit", "Gallery", "Lokasi"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/60 hover:text-brand-green transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-display font-bold mb-8">Layanan</h4>
            <ul className="space-y-4">
              {["Dine In", "Take Away", "Delivery Order", "Franchise", "Catering Event", "Custom Order"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/60 hover:text-brand-green transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-display font-bold mb-8">Newsletter</h4>
            <p className="text-white/60 mb-6">Dapatkan info promo dan menu baru langsung di emailmu.</p>
            <div className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Email Anda"
                className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-green transition-colors"
              />
              <Button className="bg-brand-green hover:bg-brand-green-dark text-white rounded-xl w-full py-6">
                Berlangganan
              </Button>
            </div>
          </div>
        </div>

        <Separator className="bg-white/10 mb-12" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-sm">
            © 2026 PT Segar Teler Nusantara. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm text-white/40">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
          <Button
            onClick={scrollToTop}
            variant="outline"
            size="icon"
            className="rounded-full border-white/20 bg-transparent hover:bg-brand-green hover:border-brand-green text-white"
          >
            <ArrowUp className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
