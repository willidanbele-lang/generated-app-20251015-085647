import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { FilterSidebar } from "@/components/FilterSidebar";
import { ProductGrid } from "@/components/ProductGrid";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
export function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <AppHeader />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-gray-900 text-white py-20 md:py-32">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=2070&auto=format&fit=crop')" }}
          ></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
              Elevate Your Everyday
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-300">
              Discover premium small appliances that blend style and performance, designed for the modern home.
            </p>
            <div className="mt-8">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg font-semibold rounded-full transition-transform hover:scale-105"
                onClick={() => {
                  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Shop Now
              </Button>
            </div>
          </div>
        </section>
        {/* Main Content */}
        <div id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
          <div className="py-8 md:py-10 lg:py-12">
            <div className="flex flex-col lg:flex-row lg:gap-12">
              <div className="hidden lg:block w-1/4">
                <FilterSidebar />
              </div>
              <div className="w-full lg:w-3/4">
                <ProductGrid />
              </div>
            </div>
          </div>
        </div>
      </main>
      <AppFooter />
      <Toaster richColors position="top-right" />
    </div>
  );
}