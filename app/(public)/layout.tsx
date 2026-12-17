import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "../../components/Footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">

      <Suspense fallback={<div className="h-28 bg-gray-900" />}>
        <Navbar />
      </Suspense>

      <main className="flex-1">
        {children}
      </main>

      <Footer />

    </div>
  );
}