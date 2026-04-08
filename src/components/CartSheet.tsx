import * as React from "react";
import { useState } from "react";
import { useCart } from "@/src/lib/store";
import { ShoppingBag, Trash2, Plus, Minus, X, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function CartSheet() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems, clearCart } = useCart();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate WhatsApp Checkout
    const message = `Halo SegarTeler.id! Saya mau pesan:%0A%0A` +
      items.map(item => `- ${item.name} (${item.quantity}x) - Rp ${(item.price * item.quantity).toLocaleString()}`).join('%0A') +
      `%0A%0ATotal: Rp ${totalPrice().toLocaleString()}` +
      `%0A%0ADetail Pengiriman:%0A- Nama: ${formData.name}%0A- No. HP: ${formData.phone}%0A- Alamat: ${formData.address}`;
    
    window.open(`https://wa.me/6289671984112?text=${message}`, '_blank');
    
    toast.success("Pesanan berhasil dibuat! Mengalihkan ke WhatsApp...");
    clearCart();
    setIsCheckoutOpen(false);
    setIsSheetOpen(false);
  };

  return (
    <>
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="relative rounded-full border-brand-green text-brand-green hover:bg-brand-green/5">
            <ShoppingBag className="w-5 h-5" />
            {totalItems() > 0 && (
              <Badge className="absolute -top-2 -right-2 bg-brand-yellow text-brand-green-dark border-none h-5 w-5 p-0 flex items-center justify-center text-[10px] font-bold">
                {totalItems()}
              </Badge>
            )}
          </Button>
        </SheetTrigger>
        <SheetContent className="w-full sm:max-w-md flex flex-col p-0">
          <SheetHeader className="p-6 border-b">
            <SheetTitle className="font-display font-bold text-2xl text-brand-green-dark">Keranjang Belanja</SheetTitle>
          </SheetHeader>

          <ScrollArea className="flex-grow p-6">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[400px] text-center">
                <div className="w-20 h-20 bg-brand-green/10 rounded-full flex items-center justify-center mb-4">
                  <ShoppingBag className="w-10 h-10 text-brand-green/40" />
                </div>
                <p className="text-brand-green-dark/60 font-medium">Keranjangmu masih kosong</p>
                <Button 
                  variant="link" 
                  className="text-brand-green mt-2"
                  onClick={() => setIsSheetOpen(false)}
                >
                  Mulai Belanja
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between mb-1">
                        <h4 className="font-display font-bold text-brand-green-dark">{item.name}</h4>
                        <button onClick={() => removeItem(item.id)} className="text-destructive hover:scale-110 transition-transform">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-brand-green font-bold text-sm mb-3">Rp {item.price.toLocaleString()}</p>
                      <div className="flex items-center gap-3">
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="h-8 w-8 rounded-lg border-brand-green/20"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="font-bold text-brand-green-dark w-4 text-center">{item.quantity}</span>
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="h-8 w-8 rounded-lg border-brand-green/20"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>

          {items.length > 0 && (
            <div className="p-6 border-t bg-brand-cream/50">
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-brand-green-dark/60">
                  <span>Subtotal</span>
                  <span>Rp {totalPrice().toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-brand-green-dark/60">
                  <span>Biaya Pengiriman</span>
                  <span className="text-brand-green font-medium">Gratis</span>
                </div>
                <Separator />
                <div className="flex justify-between text-xl font-display font-black text-brand-green-dark">
                  <span>Total</span>
                  <span>Rp {totalPrice().toLocaleString()}</span>
                </div>
              </div>
              <Button 
                className="w-full bg-brand-green hover:bg-brand-green-dark text-white py-6 rounded-2xl text-lg font-bold shadow-lg shadow-brand-green/20"
                onClick={() => setIsCheckoutOpen(true)}
              >
                Lanjut ke Checkout
              </Button>
            </div>
          )}
        </SheetContent>
      </Sheet>

      <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
        <DialogContent className="sm:max-w-[425px] rounded-[2rem]">
          <DialogHeader>
            <DialogTitle className="font-display font-bold text-2xl text-brand-green-dark">Detail Pengiriman</DialogTitle>
            <DialogDescription>
              Lengkapi data berikut untuk memproses pesananmu via WhatsApp.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCheckout} className="space-y-6 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nama Lengkap</Label>
              <Input 
                id="name" 
                required 
                placeholder="Masukkan nama anda" 
                className="rounded-xl border-brand-green/20 focus:border-brand-green"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Nomor WhatsApp</Label>
              <Input 
                id="phone" 
                required 
                type="tel" 
                placeholder="Contoh: 08123456789" 
                className="rounded-xl border-brand-green/20 focus:border-brand-green"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Alamat Pengiriman</Label>
              <Input 
                id="address" 
                required 
                placeholder="Masukkan alamat lengkap" 
                className="rounded-xl border-brand-green/20 focus:border-brand-green"
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
              />
            </div>
            <DialogFooter>
              <Button type="submit" className="w-full bg-brand-green hover:bg-brand-green-dark text-white py-6 rounded-xl font-bold">
                <CreditCard className="w-5 h-5 mr-2" />
                Konfirmasi & Pesan via WA
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
