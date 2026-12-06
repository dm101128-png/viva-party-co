"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { PartyPackageId } from "../site-config";

const PartySelectionContext = createContext<{
  selectedPackage: PartyPackageId | "";
  selectPackage: (value: PartyPackageId | "") => void;
} | null>(null);

export function PartySelectionProvider({ children }: { children: ReactNode }) {
  const [selectedPackage, selectPackage] = useState<PartyPackageId | "">("");
  return <PartySelectionContext.Provider value={{ selectedPackage, selectPackage }}>{children}</PartySelectionContext.Provider>;
}

export function usePartySelection() {
  const selection = useContext(PartySelectionContext);
  if (!selection) throw new Error("Party selection must be inside PartySelectionProvider");
  return selection;
}
