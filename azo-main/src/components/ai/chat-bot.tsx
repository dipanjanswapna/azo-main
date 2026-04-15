
"use client";

import { useState, useRef, useEffect } from 'react';
import { Send, X, Bot, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { shoppingAssistant } from '@/ai/flows/shopping-assistant-flow';
import { PRODUCTS, Product } from '@/app/lib/products';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type Message = {
  role: 'user' | 'assistant';
  content: string;
  recommendations?: Product[];
};

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hi! I am your ShopSync assistant. How can I help you find the perfect gadget today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role === 'assistant' ? 'model' as const : 'user' as const,
        content: m.content
      }));

      const result = await shoppingAssistant({
        message: userMessage,
        history,
        availableProducts: PRODUCTS.map(p => ({
          id: p.id,
          name: p.name,
          description: p.description,
          category: p.category,
          price: p.price
        }))
      });

      const recommendedProducts = result.recommendedProductIds
        .map(id => PRODUCTS.find(p => p.id === id))
        .filter((p): p is Product => !!p);

      setMessages(prev => [...prev, {
        role: 'assistant',
        content: result.reply,
        recommendations: recommendedProducts
      }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I'm currently undergoing maintenance to serve you better. Please try again in a moment!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed right-0 top-1/2 -translate-y-1/2 z-[200] bg-primary text-white p-1.5 md:p-2 rounded-l-lg shadow-2xl transition-all duration-300 hover:pr-4 group",
          isOpen && "translate-x-full opacity-0"
        )}
      >
        <div className="flex flex-col items-center gap-1">
          <Bot size={16} className="group-hover:scale-110 transition-transform md:w-5 md:h-5" />
          <span className="[writing-mode:vertical-lr] text-[7px] md:text-[9px] font-black uppercase tracking-widest py-1">AI Shop</span>
        </div>
      </button>

      {isOpen && (
        <Card className="fixed right-4 bottom-4 md:bottom-auto md:top-1/2 md:-translate-y-1/2 w-[90vw] md:w-[400px] h-[600px] max-h-[80vh] z-[210] shadow-2xl border-2 border-primary/20 flex flex-col animate-in slide-in-from-right-10 duration-300 bg-white">
          <CardHeader className="bg-primary text-white p-4 flex flex-row items-center justify-between rounded-t-xl">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-2 rounded-lg">
                <Bot size={20} />
              </div>
              <div>
                <CardTitle className="text-sm font-bold uppercase tracking-tight">AI Assistant</CardTitle>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-[10px] opacity-80 font-medium">Online</span>
                </div>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-white hover:bg-white/10 h-8 w-8">
              <X size={20} />
            </Button>
          </CardHeader>

          <CardContent className="flex-1 overflow-hidden p-0 bg-neutral-50">
            <ScrollArea className="h-full p-4" ref={scrollRef}>
              <div className="space-y-4">
                {messages.map((msg, i) => (
                  <div key={i} className={cn("flex flex-col gap-2", msg.role === 'user' ? "items-end" : "items-start")}>
                    <div className={cn(
                      "max-w-[85%] p-3 rounded-2xl text-sm shadow-sm",
                      msg.role === 'user' 
                        ? "bg-primary text-white rounded-tr-none" 
                        : "bg-white text-foreground rounded-tl-none border"
                    )}>
                      {msg.content}
                    </div>
                    
                    {msg.recommendations && msg.recommendations.length > 0 && (
                      <div className="flex flex-col gap-2 w-full mt-2">
                        <p className="text-[10px] font-black uppercase text-muted-foreground ml-1">Recommendations</p>
                        <div className="flex flex-col gap-2">
                          {msg.recommendations.map(product => (
                            <Link 
                              key={product.id} 
                              href={`/products/${product.id}`}
                              onClick={() => setIsOpen(false)}
                              className="bg-white border rounded-xl p-2 flex gap-3 hover:border-primary transition-colors group"
                            >
                              <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted shrink-0">
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                              </div>
                              <div className="flex-1 min-w-0 flex flex-col justify-center">
                                <h4 className="text-xs font-bold truncate group-hover:text-primary transition-colors">{product.name}</h4>
                                <p className="text-[10px] font-black text-primary">${product.price}</p>
                              </div>
                              <div className="flex items-center">
                                <ShoppingBag size={14} className="text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex items-start gap-2">
                    <div className="bg-white border p-3 rounded-2xl rounded-tl-none text-sm flex gap-1 items-center">
                      <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>

          <CardFooter className="p-3 bg-white border-t">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex w-full gap-2"
            >
              <Input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 h-10 bg-neutral-50 border-none focus-visible:ring-primary rounded-xl"
                disabled={isLoading}
              />
              <Button type="submit" size="icon" disabled={isLoading} className="h-10 w-10 bg-primary rounded-xl shrink-0">
                <Send size={18} />
              </Button>
            </form>
          </CardFooter>
        </Card>
      )}
    </>
  );
}
