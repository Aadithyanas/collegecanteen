import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { OrderProvider } from "@/context/OrderContext";
import { AuthProvider } from "@/context/AuthContext";
import { ToastProvider } from "@/context/ToastContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";
import FloatingCart from "@/components/ui/FloatingCart";

export const metadata: Metadata = {
  title: "CampusBite | Premium College Canteen",
  description: "Experience the finest dining at your college campus with CampusBite.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        <AuthProvider>
          <CartProvider>
            <OrderProvider>
              <ToastProvider>
                <Navbar />
                <main className="min-h-screen">
                  <PageTransition>
                    {children}
                  </PageTransition>
                </main>
                <FloatingCart />
                <Footer />
              </ToastProvider>
            </OrderProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
