import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Pricing Page",
    description: "Página de precios",
    keywords: ["Pricing Page", "Planellas", "Pricing"],
};
export default function PricingPage() {
    return (
        <>
            <span className="text-7xl">Pricing Page</span>
        </>
    );
}
