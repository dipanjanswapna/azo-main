
"use client";

import { useState } from 'react';
import { useCart } from '@/app/lib/cart-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { 
  CheckCircle2, 
  CreditCard, 
  Truck, 
  User, 
  Store, 
  MapPin, 
  Phone,
  ChevronRight,
  ArrowLeft,
  ShoppingBag,
  Lock
} from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { AuthModal } from '@/components/auth/auth-modal';

const BRANCHES = [
  { id: 'br-1', name: 'ShopSync Central - Dhaka', address: '123 Tech Avenue, Dhanmondi', city: 'Dhaka', phone: '+880 1234-567890' },
  { id: 'br-2', name: 'ShopSync Hub - Chittagong', address: '45 Gadget St, Agrabad', city: 'Chittagong', phone: '+880 1234-567891' },
  { id: 'br-3', name: 'ShopSync Express - Sylhet', address: '8 Zindabazar Road', city: 'Sylhet', phone: '+880 1234-567892' },
];

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [deliveryMethod, setDeliveryMethod] = useState<'home_delivery' | 'branch_pickup'>('home_delivery');
  const [selectedBranchId, setSelectedBranchId] = useState<string>('');
  
  // Auth simulation
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    card: ''
  });

  const nextStep = () => {
    if (!isLoggedIn && step === 1) {
      setShowAuthModal(true);
      return;
    }
    setStep(prev => prev + 1);
  };
  
  const prevStep = () => setStep(prev => prev - 1);
  
  const handleComplete = () => {
    toast({
      title: "Order Placed Successfully!",
      description: deliveryMethod === 'branch_pickup' 
        ? "Your items will be ready for pickup at the selected branch in 2 hours." 
        : "Your order is being processed for home delivery.",
    });
    clearCart();
    setStep(4);
  };

  if (cart.length === 0 && step < 4) {
    return (
      <div className="container mx-auto px-4 py-20 text-center space-y-6">
        <div className="bg-primary/5 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
          <ShoppingBag className="text-primary" size={40} />
        </div>
        <h1 className="text-2xl font-black uppercase tracking-tighter text-primary">Your cart is empty</h1>
        <p className="text-muted-foreground font-bold">Add some premium tech to your cart before checking out.</p>
        <Button asChild className="rounded-xl h-12 px-8 font-black uppercase tracking-widest bg-primary hover:bg-primary/90 transition-all shadow-lg">
          <Link href="/shop">Go to Shop</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-16 max-w-6xl">
      <AuthModal open={showAuthModal} onOpenChange={setShowAuthModal} />

      {/* Step Indicator */}
      <div className="flex justify-between mb-10 md:mb-16 relative px-2 md:px-4 max-w-2xl mx-auto">
        {[1, 2, 3].map(i => (
          <div key={i} className="flex flex-col items-center z-10">
            <div className={cn(
              "w-8 h-8 md:w-12 md:h-12 rounded-full flex items-center justify-center border-2 transition-all duration-500 font-black text-xs md:text-base",
              step >= i ? 'bg-primary border-primary text-white shadow-lg' : 'bg-white border-muted text-muted-foreground'
            )}>
              {step > i ? <CheckCircle2 className="w-4 h-4 md:w-6 md:h-6" /> : i}
            </div>
            <span className={cn(
              "text-[9px] md:text-[10px] mt-2 font-black uppercase tracking-widest text-center",
              step >= i ? 'text-primary' : 'text-muted-foreground'
            )}>
              {i === 1 ? 'Contact' : i === 2 ? 'Fulfillment' : 'Payment'}
            </span>
          </div>
        ))}
        <div className="absolute top-4 md:top-6 left-8 right-8 h-0.5 bg-muted -z-0" />
        <div 
          className="absolute top-4 md:top-6 left-8 h-0.5 bg-primary -z-0 transition-all duration-500" 
          style={{ width: `${((Math.min(step, 3) - 1) / 2) * 88}%` }} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {step === 1 && (
            <Card className="border-none shadow-xl rounded-xl overflow-hidden bg-white">
              <CardHeader className="bg-primary/5 p-4 md:p-6">
                <CardTitle className="flex items-center gap-2 text-primary uppercase font-black tracking-tight text-lg md:text-xl">
                  <User size={20} /> Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 md:p-8 space-y-6">
                {!isLoggedIn && (
                  <div className="p-4 bg-primary/5 rounded-xl border border-primary/20 flex items-center justify-between gap-4 mb-2">
                    <div className="flex items-center gap-3">
                      <Lock className="text-primary shrink-0" size={20} />
                      <p className="text-[10px] font-black uppercase leading-tight tracking-tight">Already have an account? Log in for faster checkout.</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => setShowAuthModal(true)} className="rounded-xl border-primary text-primary font-black uppercase text-[9px] tracking-widest h-8 px-4">Login</Button>
                  </div>
                )}
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name" className="text-[10px] font-black uppercase tracking-widest opacity-60">Full Name</Label>
                    <Input id="name" placeholder="John Doe" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="h-12 rounded-xl focus:ring-primary border-primary/10" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest opacity-60">Email Address</Label>
                      <Input id="email" type="email" placeholder="john@example.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="h-12 rounded-xl border-primary/10" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="phone" className="text-[10px] font-black uppercase tracking-widest opacity-60">Phone Number</Label>
                      <Input id="phone" placeholder="+880 1XXX-XXXXXX" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="h-12 rounded-xl border-primary/10" />
                    </div>
                  </div>
                </div>
                <Button onClick={nextStep} className="w-full h-14 text-sm bg-primary hover:bg-primary/90 rounded-xl font-black uppercase tracking-widest shadow-lg transition-all active:scale-95">
                  Continue to Fulfillment <ChevronRight size={18} className="ml-1" />
                </Button>
              </CardContent>
            </Card>
          )}

          {step === 2 && (
            <Card className="border-none shadow-xl rounded-xl overflow-hidden bg-white">
              <CardHeader className="bg-primary/5 p-4 md:p-6">
                <CardTitle className="flex items-center gap-2 text-primary uppercase font-black tracking-tight text-lg md:text-xl">
                  <Truck size={20} /> Fulfillment Method
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 md:p-8 space-y-8">
                <RadioGroup 
                  defaultValue={deliveryMethod} 
                  onValueChange={(val) => setDeliveryMethod(val as any)}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  <Label
                    htmlFor="delivery"
                    className={cn(
                      "flex flex-col items-center justify-center p-6 rounded-2xl border-2 cursor-pointer transition-all",
                      deliveryMethod === 'home_delivery' ? "border-primary bg-primary/5 shadow-md" : "border-muted hover:border-primary/20 bg-white"
                    )}
                  >
                    <RadioGroupItem value="home_delivery" id="delivery" className="sr-only" />
                    <Truck size={32} className={deliveryMethod === 'home_delivery' ? "text-primary" : "text-muted-foreground"} />
                    <div className="text-center mt-4">
                      <p className="font-black uppercase tracking-tighter">Home Delivery</p>
                      <p className="text-[10px] text-muted-foreground font-bold">Standard: 3-5 Days</p>
                    </div>
                  </Label>

                  <Label
                    htmlFor="pickup"
                    className={cn(
                      "flex flex-col items-center justify-center p-6 rounded-2xl border-2 cursor-pointer transition-all",
                      deliveryMethod === 'branch_pickup' ? "border-primary bg-primary/5 shadow-md" : "border-muted hover:border-primary/20 bg-white"
                    )}
                  >
                    <RadioGroupItem value="branch_pickup" id="pickup" className="sr-only" />
                    <Store size={32} className={deliveryMethod === 'branch_pickup' ? "text-primary" : "text-muted-foreground"} />
                    <div className="text-center mt-4">
                      <p className="font-black uppercase tracking-tighter">Branch Pickup</p>
                      <p className="text-[10px] text-muted-foreground font-bold">Ready in 2 Hours</p>
                    </div>
                  </Label>
                </RadioGroup>

                {deliveryMethod === 'home_delivery' ? (
                  <div className="space-y-4">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-primary/60">Shipping Address</h3>
                    <div className="grid gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="address" className="text-[10px] font-black tracking-widest opacity-60">Street Address</Label>
                        <Input id="address" placeholder="123 Road, Area" value={form.address} onChange={e => setForm({...form, address: e.target.value})} className="h-12 rounded-xl border-primary/10" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="city" className="text-[10px] font-black tracking-widest opacity-60">City</Label>
                        <Input id="city" placeholder="e.g., Dhaka" value={form.city} onChange={e => setForm({...form, city: e.target.value})} className="h-12 rounded-xl border-primary/10" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-primary/60">Select Pickup Branch</h3>
                    <div className="grid grid-cols-1 gap-3">
                      {BRANCHES.map(branch => (
                        <div 
                          key={branch.id}
                          onClick={() => setSelectedBranchId(branch.id)}
                          className={cn(
                            "p-4 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-4",
                            selectedBranchId === branch.id ? "border-primary bg-primary/5 shadow-md" : "border-muted hover:border-primary/10 bg-white"
                          )}
                        >
                          <div className={cn(
                            "w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5",
                            selectedBranchId === branch.id ? "border-primary bg-primary" : "border-muted"
                          )}>
                            {selectedBranchId === branch.id && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-black text-sm uppercase tracking-tight">{branch.name}</p>
                            <div className="flex items-center gap-1.5 text-muted-foreground mt-1">
                              <MapPin size={12} className="shrink-0" />
                              <p className="text-[10px] font-bold truncate">{branch.address}, {branch.city}</p>
                            </div>
                            <div className="flex items-center gap-1.5 text-muted-foreground mt-0.5">
                              <Phone size={12} className="shrink-0" />
                              <p className="text-[10px] font-bold">{branch.phone}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button variant="outline" onClick={prevStep} className="flex-1 h-14 border-primary text-primary rounded-xl font-black uppercase tracking-widest hover:bg-primary/5">
                    <ArrowLeft size={18} className="mr-1" /> Back
                  </Button>
                  <Button 
                    onClick={nextStep} 
                    disabled={deliveryMethod === 'branch_pickup' && !selectedBranchId}
                    className="flex-1 h-14 bg-primary hover:bg-primary/90 text-white rounded-xl font-black uppercase tracking-widest shadow-lg transition-all active:scale-95"
                  >
                    Payment Details <ChevronRight size={18} className="ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 3 && (
            <Card className="border-none shadow-xl rounded-xl overflow-hidden bg-white">
              <CardHeader className="bg-primary/5 p-4 md:p-6">
                <CardTitle className="flex items-center gap-2 text-primary uppercase font-black tracking-tight text-lg md:text-xl">
                  <CreditCard size={20} /> Secure Payment
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 md:p-8 space-y-6">
                <div className="bg-primary/5 p-6 rounded-2xl border-2 border-primary/10 flex flex-col items-center justify-center space-y-3 mb-4 text-center">
                  <CreditCard size={48} className="text-primary opacity-60" />
                  <div>
                    <p className="font-black uppercase tracking-tighter text-primary">Certified Checkout</p>
                    <p className="text-[10px] text-muted-foreground font-black max-w-[200px] uppercase tracking-widest">Encrypted & Secure Transaction</p>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="card" className="text-[10px] font-black uppercase tracking-widest opacity-60">Card Number</Label>
                  <Input id="card" placeholder="**** **** **** ****" value={form.card} onChange={e => setForm({...form, card: e.target.value})} className="h-12 rounded-xl border-primary/10" />
                </div>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button variant="outline" onClick={prevStep} className="flex-1 h-14 border-primary text-primary rounded-xl font-black uppercase tracking-widest hover:bg-primary/5">
                    <ArrowLeft size={18} className="mr-1" /> Back
                  </Button>
                  <Button onClick={handleComplete} className="flex-1 h-14 bg-primary hover:bg-primary/90 text-white font-black rounded-xl uppercase tracking-widest shadow-lg transition-all active:scale-95">
                    Place Order Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 4 && (
            <div className="text-center py-16 space-y-8 animate-in zoom-in-95 duration-700 bg-white rounded-2xl shadow-xl">
              <div className="flex justify-center">
                <div className="bg-primary/10 p-8 rounded-full text-primary shadow-inner">
                  <CheckCircle2 size={80} strokeWidth={2.5} />
                </div>
              </div>
              <div className="space-y-2 px-4">
                <h1 className="text-3xl md:text-5xl font-black font-headline text-primary uppercase tracking-tighter">Order Success!</h1>
                <p className="text-muted-foreground font-black uppercase tracking-widest text-xs">Reference: #SS-{Math.floor(1000 + Math.random() * 9000)}-Z</p>
              </div>
              <p className="text-sm md:text-lg text-muted-foreground max-w-md mx-auto leading-relaxed px-6">
                Thank you for choosing ShopSync. {deliveryMethod === 'branch_pickup' 
                  ? "Your products will be ready for collection shortly." 
                  : "We are preparing your express delivery."}
              </p>
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 h-16 px-12 rounded-xl font-black uppercase tracking-[0.2em] shadow-xl active:scale-95 transition-all">
                <Link href="/">Back to Home</Link>
              </Button>
            </div>
          )}
        </div>

        {step < 4 && (
          <div className="space-y-6">
            <Card className="border-none shadow-xl rounded-2xl bg-white overflow-hidden sticky top-24">
              <CardHeader className="border-b bg-neutral-50 p-4">
                <CardTitle className="text-sm font-black uppercase tracking-widest text-primary">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-4 md:p-6 space-y-6">
                <div className="max-h-[300px] overflow-y-auto space-y-4 pr-2 no-scrollbar">
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-14 h-14 rounded-xl bg-neutral-100 overflow-hidden shrink-0 border border-primary/5">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-black uppercase truncate leading-tight">{item.name}</p>
                        <p className="text-[10px] font-bold text-muted-foreground mt-1">{item.quantity} × ${item.price.toFixed(2)}</p>
                      </div>
                      <p className="text-xs font-black text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
                
                <div className="border-t pt-6 space-y-3">
                  <div className="flex justify-between text-[11px] font-black text-muted-foreground uppercase tracking-widest">
                    <span>Subtotal</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[11px] font-black text-muted-foreground uppercase tracking-widest">
                    <span>Fulfillment</span>
                    <span className="text-primary">{deliveryMethod === 'branch_pickup' ? 'FREE PICKUP' : 'FREE DELIVERY'}</span>
                  </div>
                  <div className="flex justify-between text-2xl font-black pt-4 border-t mt-4 text-primary">
                    <span className="uppercase tracking-tighter">Total</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                <div className="p-4 bg-primary/5 rounded-xl border border-primary/10 mt-6">
                  <p className="text-[9px] font-black uppercase tracking-widest text-primary/60 mb-1">Current Protocol</p>
                  <p className="text-[10px] font-black text-primary uppercase">
                    {deliveryMethod === 'branch_pickup' ? 'Branch Collection Verified' : 'Standard Express Delivery Active'}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
