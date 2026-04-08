import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/src/lib/store";
import { toast } from "sonner";

const menuItems = [
  {
    id: "teler-ori",
    name: "Es Teler Original",
    desc: "Perpaduan alpukat, nangka, kelapa muda, dan santan khas SegarTeler.",
    price: 25000,
    image: "/foto/es teller ori .jpeg",
    tag: "Best Seller",
  },
  {
    id: "teler-durian",
    name: "Es Teler Durian",
    desc: "Es teler original dengan topping daging durian Medan premium yang melimpah.",
    price: 35000,
    image: "/foto/es teler durian.jpeg",
    tag: "Premium",
  },
  {
    id: "teler-choco",
    name: "Es Teler Cokelat",
    desc: "Sensasi unik es teler dengan siraman saus cokelat Belgia yang lumer.",
    price: 28000,
    image: "/foto/es teler coklat.jpeg",
    tag: "Kids Favorite",
  },
  {
    id: "teler-matcha",
    name: "Es Teler Matcha",
    desc: "Perpaduan rasa tradisional dengan bubuk matcha Jepang berkualitas tinggi.",
    price: 30000,
    image: "/foto/es teler macha.jpeg",
    tag: "New Arrival",
  },
  {
    id: "teler-mix",
    name: "Es Teler Premium Mix",
    desc: "Menu lengkap dengan semua topping buah dan tambahan es krim vanilla.",
    price: 40000,
    image: "/foto/Permium mix.jpeg",
    tag: "Signature",
  },
];

export default function Menu() {
  const { addItem } = useCart();

  const handleAddToCart = (item: typeof menuItems[0]) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    });
    toast.success(`${item.name} ditambahkan ke keranjang!`);
  };

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-brand-green uppercase tracking-[0.2em] mb-4">Menu Kami</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-brand-green-dark">
              Pilih Kesegaran <span className="text-brand-green">Favoritmu</span>
            </h3>
          </div>
          <p className="text-brand-green-dark/60 max-w-sm">
            Setiap porsi dibuat dengan cinta menggunakan buah-buahan segar yang dipetik langsung dari petani lokal.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {menuItems.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all group rounded-[2rem]">
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-brand-yellow text-brand-green-dark font-bold px-3 py-1 rounded-full border-none">
                      {item.tag}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-2xl font-display font-bold text-brand-green-dark">{item.name}</h4>
                    <div className="flex items-center text-brand-yellow">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm font-bold ml-1 text-brand-green-dark">4.9</span>
                    </div>
                  </div>
                  <p className="text-brand-green-dark/60 text-sm mb-6 leading-relaxed">
                    {item.desc}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-display font-black text-brand-green">
                      Rp {item.price.toLocaleString()}
                    </span>
                    <Button
                      size="icon"
                      className="bg-brand-green hover:bg-brand-green-dark text-white rounded-2xl w-12 h-12"
                      onClick={() => handleAddToCart(item)}
                    >
                      <ShoppingCart className="w-5 h-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Price List Table */}
        <div className="bg-brand-green/5 rounded-[3rem] p-8 md:p-16 border border-brand-green/10">
          <div className="text-center mb-12">
            <h4 className="text-3xl font-display font-bold text-brand-green-dark mb-2">Daftar Harga Lengkap</h4>
            <p className="text-brand-green-dark/60">Harga terjangkau untuk kualitas premium</p>
          </div>
          <div className="grid md:grid-cols-2 gap-x-16 gap-y-4">
            {menuItems.map((item) => (
              <div key={item.name} className="flex items-center justify-between py-4 border-bottom border-dashed border-brand-green/20">
                <div className="flex flex-col">
                  <span className="font-display font-bold text-lg text-brand-green-dark">{item.name}</span>
                  <span className="text-xs text-brand-green-dark/50">{item.tag}</span>
                </div>
                <div className="flex-grow mx-4 border-b border-dashed border-brand-green/20 h-0 mt-2"></div>
                <span className="font-display font-black text-brand-green text-xl">Rp {item.price.toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-sm text-brand-green-dark/50 italic">* Harga dapat berubah sewaktu-waktu tergantung musim buah.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
