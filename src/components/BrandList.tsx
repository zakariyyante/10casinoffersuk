import React from "react";
import BrandCard from "./BrandCard";
import { Partner } from "@/lib/mockDev";

interface BrandListProps {
  partners: Partner[];
  isMobile: boolean;
}

const BrandList: React.FC<BrandListProps> = ({ partners, isMobile }) => {
  // Sort brands ascending by order field
  const sortedPartners = [...partners].sort((a, b) => (a.order || 999) - (b.order || 999));

  return (
    <div className="w-full">
      {sortedPartners.map((partner, index) => (
        <BrandCard 
          key={partner.id} 
          partner={partner} 
          order={index + 1} // 1-based render index
          isMobile={isMobile}
        />
      ))}
      
      {sortedPartners.length === 0 && (
        <div className="text-center py-12 bg-panel rounded-3xl border border-dashed border-border">
          <p className="text-text-muted">No brands found for your current selection.</p>
        </div>
      )}
    </div>
  );
};

export default BrandList;
