import type { Metadata } from "next";
import { SitePage } from "../components/SitePage";

export const metadata: Metadata = {
  title: "Margarita Machine Rental DFW & Fort Worth",
  description: "Check availability for margarita and frozen drink machine rentals in Dallas, Fort Worth and across DFW. Call or text Viva Party Co.",
  alternates: { canonical: "/margarita-machine-rental" },
};

export default function MargaritaMachineRentalPage() { return <SitePage ad />; }
