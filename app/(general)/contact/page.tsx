import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Page",
    description: "Página de contácto",
    keywords: ["Contact Page", "Planellas", "Contact"],
};

export default function ContactPage() {
    return (
        <>
            <span className="text-7xl">Contact Page</span>
        </>
    );
}
