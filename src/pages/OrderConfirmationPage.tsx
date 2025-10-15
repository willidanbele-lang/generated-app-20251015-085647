import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
export function OrderConfirmationPage() {
  return (
    <div className="min-h-screen flex flex-col bg-secondary/50">
      <AppHeader />
      <main className="flex-grow flex items-center justify-center">
        <div className="max-w-2xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8 md:py-10 lg:py-12">
            <Card className="text-center p-8 animate-scale-in">
              <CardHeader className="items-center">
                <CheckCircle2 className="h-16 w-16 text-green-500 mb-4" />
                <CardTitle className="text-3xl font-bold">Thank You for Your Order!</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mt-2 mb-6">
                  Your order has been placed successfully. A confirmation email has been sent to you.
                </p>
                <div className="flex justify-center">
                  <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                    <Link to="/">Continue Shopping</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <AppFooter />
    </div>
  );
}