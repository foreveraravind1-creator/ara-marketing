"use client";

import React from "react";
import { openLeadModal, type LeadTier } from "@/lib/lead-tiers";

interface LeadCtaButtonProps {
  tier: LeadTier;
  location: "nav" | "hero" | "pricing";
  className?: string;
  children: React.ReactNode;
}

export default function LeadCtaButton({
  tier,
  location,
  className,
  children,
}: LeadCtaButtonProps) {
  return (
    <button
      type="button"
      onClick={() => openLeadModal(tier, location)}
      className={className}
    >
      {children}
    </button>
  );
}
