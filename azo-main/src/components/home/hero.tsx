"use client";

export function Hero() {
  return (
    <section className="relative h-[200px] md:h-[300px] flex items-center overflow-hidden rounded-xl my-6 bg-[#F5F5F5] border border-primary/5">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent z-0" />
      <div className="balanced-container relative z-10 flex flex-col items-center justify-center text-center">
        <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold mb-4">
          SHOP SYNC V2.0
        </div>
        <h2 className="text-2xl md:text-4xl font-black text-primary font-headline max-w-lg uppercase">
          Simplicity and Accessibility
        </h2>
        <p className="text-xs md:text-sm text-muted-foreground mt-2 max-w-md">
          Premium technology designed for everyone, everywhere.
        </p>
      </div>
    </section>
  );
}