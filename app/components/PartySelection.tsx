"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { PartyPackageId, RentalCategoryId } from "../site-config";

const PartySelectionContext = createContext<{
  selectedPackage: PartyPackageId | "";
  selectPackage: (value: PartyPackageId | "") => void;
  selectedCategory: RentalCategoryId | "";
  selectCategory: (value: RentalCategoryId | "") => void;
} | null>(null);

export function PartySelectionProvider({ children }: { children: ReactNode }) {
  const [selectedPackage, setPackage] = useState<PartyPackageId | "">("");
  const [selectedCategory, setCategory] = useState<RentalCategoryId | "">("");
  function selectPackage(value: PartyPackageId | "") {
    setPackage(value);
    setCategory(value === "tables-chairs" ? "tables-chairs" : value === "frozen-drinks" ? "party-favorites" : "");
  }
  function selectCategory(value: RentalCategoryId | "") {
    setCategory(value);
    if (value) setPackage(value === "tables-chairs" ? "tables-chairs" : value === "party-favorites" ? "frozen-drinks" : "custom-party");
  }
  return <PartySelectionContext.Provider value={{ selectedPackage, selectPackage, selectedCategory, selectCategory }}>{children}</PartySelectionContext.Provider>;
}

export function usePartySelection() {
  const selection = useContext(PartySelectionContext);
  if (!selection) throw new Error("Party selection must be inside PartySelectionProvider");
  return selection;
}
