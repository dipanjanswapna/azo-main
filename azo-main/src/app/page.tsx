"use client";

import { HeroCarousel } from '@/components/home/hero-carousel';
import { CategorySection } from '@/components/home/category-section';
import { FlashSaleSection } from '@/components/home/flash-sale-section';
import { ForYouSection } from '@/components/home/for-you-section';
import { BrandSection } from '@/components/home/brand-section';
import { RecommendationsSection } from '@/components/product/recommendations-section';
import { CategoryDiscountSection } from '@/components/home/category-discount-section';

export default function Home() {
  return (
    <div className="balanced-container pb-12">
      {/* Dynamic Hero Carousel */}
      <HeroCarousel />
      
      {/* Visual Category Discovery */}
      <CategorySection />
      
      {/* High Urgency Flash Sale */}
      <FlashSaleSection />

      {/* Zero-Gap Category Discounts Section */}
      <CategoryDiscountSection />
      
      {/* Randomized "For You" Catalog with Load More */}
      <ForYouSection />

      {/* Shop by Brands Section */}
      <BrandSection />

      {/* AI-Powered Logic-Based Recommendations */}
      <RecommendationsSection />
    </div>
  );
}
