"use client";

import { useState, useEffect } from 'react';
import { Filter, X, RotateCcw, Lock } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

export interface FilterState {
  priceRange: number[];
  categories: Record<string, string[]>;
}

// Data structures from DB
export interface SubCategory { id: string; name: string; slug: string; categoryId: string; }
export interface MainCategory { id: string; name: string; slug: string; motherCategoryId: string; subCategories: SubCategory[]; }
export interface MotherCategory { id: string; name: string; slug: string; categories: MainCategory[]; }

interface FilterSidebarProps {
  onClose?: () => void;
  className?: string;
  onFilterChange?: (filters: FilterState) => void;
  initialFilters?: FilterState;
  dynamicTree?: MotherCategory[];
}

export function FilterSidebar({ onClose, className, onFilterChange, initialFilters, dynamicTree = [] }: FilterSidebarProps) {
  const [priceRange, setPriceRange] = useState(initialFilters?.priceRange || [0, 5000]);
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>(initialFilters?.categories || {});

  useEffect(() => {
    if (initialFilters) {
      setPriceRange(initialFilters.priceRange);
      setSelectedFilters(initialFilters.categories);
    }
  }, [initialFilters]);

  useEffect(() => {
    if (onFilterChange) onFilterChange({ priceRange, categories: selectedFilters });
  }, [priceRange, selectedFilters, onFilterChange]);

  const handleCheckboxChange = (section: string, itemSlug: string) => {
    setSelectedFilters(prev => {
      const current = prev[section] || [];
      const updated = current.includes(itemSlug) ? current.filter(i => i !== itemSlug) : [...current, itemSlug];
      const nextFilters = { ...prev, [section]: updated };

      if (section === 'Mother Category' && updated.length === 0) {
        delete nextFilters['Categories'];
        delete nextFilters['Sub Category'];
      }
      if (section === 'Categories' && updated.length === 0) {
        delete nextFilters['Sub Category'];
      }

      return nextFilters;
    });
  };

  const handleReset = () => {
    setPriceRange([0, 5000]);
    setSelectedFilters({});
  };

  // Build dynamic section items based on selections!
  const selectedMotherSlugs = selectedFilters['Mother Category'] || [];
  const selectedMainSlugs = selectedFilters['Categories'] || [];

  const motherItems = dynamicTree.map(m => m.slug);
  
  // Flatten all child categories if their parent is selected (or all if none selected, but let's be strict: if locked, show nothing, otherwise show valid items)
  const availableMainCategories = dynamicTree
    .filter(m => selectedMotherSlugs.length === 0 || selectedMotherSlugs.includes(m.slug))
    .flatMap(m => m.categories)
    .map(c => c.slug);

  const availableSubCategories = dynamicTree
    .flatMap(m => m.categories)
    .filter(c => selectedMainSlugs.length === 0 || selectedMainSlugs.includes(c.slug))
    .flatMap(c => c.subCategories)
    .map(s => s.slug);

  const sections = [
    { title: 'Mother Category', items: motherItems, id: 'mother' },
    { title: 'Categories', items: availableMainCategories, id: 'category', dependsOn: 'Mother Category' },
    { title: 'Sub Category', items: availableSubCategories, id: 'sub', dependsOn: 'Categories' },
    { title: 'Brand', items: ['Sony', 'Samsung', 'Apple', 'LG', 'Logitech', 'Razer'], id: 'brand' }
  ];

  const hasAnyFilter = Object.values(selectedFilters).some(arr => arr.length > 0) || priceRange[0] !== 0 || priceRange[1] !== 5000;

  return (
    <div className={cn("flex flex-col h-full bg-white rounded-2xl border shadow-sm overflow-hidden", className)}>
      <div className="flex items-center justify-between p-4 border-b bg-neutral-50/50">
        <h2 className="text-sm font-black uppercase tracking-widest flex items-center gap-2 text-primary">
          <Filter size={16} /> Filter Central
        </h2>
        {onClose && (
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close filters" title="Close" className="h-8 w-8 md:hidden">
            <X size={18} />
          </Button>
        )}
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          <Accordion type="multiple" defaultValue={['Mother Category', 'Price Range', 'Brand']} className="w-full">
            {sections.map((section) => {
              const isLocked = section.dependsOn ? !(selectedFilters[section.dependsOn]?.length > 0) : false;
              const hasSelection = (selectedFilters[section.title]?.length || 0) > 0;

              return (
                <AccordionItem key={section.title} value={section.title} className="border-b last:border-none py-1">
                  <AccordionTrigger className={cn("hover:no-underline py-2 transition-all", isLocked ? "opacity-30 cursor-not-allowed pointer-events-none" : "hover:text-primary")}>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em]">{section.title}</span>
                      {isLocked && <Lock size={10} className="text-muted-foreground" />}
                      {hasSelection && (
                        <Badge className="h-4 px-1.5 text-[8px] bg-primary text-white rounded-full border-none font-black">
                          {selectedFilters[section.title].length}
                        </Badge>
                      )}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 pt-2">
                    {isLocked ? (
                      <div className="bg-neutral-50 p-3 rounded-xl border border-dashed text-center">
                        <p className="text-[9px] font-black uppercase tracking-tight text-muted-foreground leading-tight">
                          Select {section.dependsOn} <br /> to Unlock
                        </p>
                      </div>
                    ) : (
                      <div className="grid gap-2">
                        {section.items.map((item) => {
                          // Try to find the actual display name from dynamic tree
                          let displayName = item;
                          if (section.id === 'mother') displayName = dynamicTree.find(m => m.slug === item)?.name || item;
                          else if (section.id === 'category') displayName = dynamicTree.flatMap(m => m.categories).find(c => c.slug === item)?.name || item;
                          else if (section.id === 'sub') displayName = dynamicTree.flatMap(m => m.categories).flatMap(c => c.subCategories).find(s => s.slug === item)?.name || item;

                          return (
                            <div key={item} className="flex items-center space-x-2.5 group cursor-pointer" onClick={() => handleCheckboxChange(section.title, item)}>
                              <Checkbox 
                                id={`filter-${section.id}-${item}`} 
                                className="h-4 w-4 border-primary/20 data-[state=checked]:bg-primary rounded-md"
                                checked={(selectedFilters[section.title] || []).includes(item)}
                                onCheckedChange={() => {}} title={`Select ${displayName}`} aria-label={`Select ${displayName}`}
                              />
                              <label htmlFor={`filter-${section.id}-${item}`} className="text-[10px] font-bold leading-none cursor-pointer group-hover:text-primary transition-colors text-muted-foreground uppercase tracking-tight">
                                {displayName}
                              </label>
                            </div>
                          );
                        })}
                        {section.items.length === 0 && <span className="text-xs text-muted-foreground">No options found.</span>}
                      </div>
                    )}
                  </AccordionContent>
                </AccordionItem>
              );
            })}

            <AccordionItem value="Price Range" className="border-none py-1">
              <AccordionTrigger className="hover:no-underline hover:text-primary py-2">
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Price Range</span>
              </AccordionTrigger>
              <AccordionContent className="space-y-5 pt-4 px-1">
                <Slider value={priceRange} max={5000} step={50} onValueChange={setPriceRange} className="py-2" />
                <div className="flex items-center justify-between">
                  <div className="bg-neutral-50 border px-3 py-2 rounded-xl text-[10px] font-black text-primary">৳ {priceRange[0]}</div>
                  <div className="bg-neutral-50 border px-3 py-2 rounded-xl text-[10px] font-black text-primary">৳ {priceRange[1]}</div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <div className="pt-4 border-t">
            <Button variant="outline" onClick={handleReset} disabled={!hasAnyFilter}
              className="w-full h-12 rounded-xl border-primary/20 text-primary font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 hover:bg-primary/5 active:scale-95 transition-all disabled:opacity-30">
              <RotateCcw size={14} /> Reset All Filters
            </Button>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
