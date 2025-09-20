import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Headphones, Users, Shield } from "lucide-react";

export default function PlatformSection() {
  const handleAction = (action: string) => {
    console.log(`${action} clicked`);
  };

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
            Platform and partner
          </h2>
          <p className="text-xl text-muted-foreground">
            Our dedicated account managers and customer support experts are here to help you 
            make the most of your ActBlue account. And when your donors have questions? 
            We handle that for you, too.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="text-center hover-elevate">
            <CardContent className="p-8">
              <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Headphones className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">24/7 Support</h3>
              <p className="text-muted-foreground mb-6">
                Round-the-clock assistance for campaigns and donors with questions about contributions.
              </p>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => handleAction("Contact support")}
                data-testid="button-contact-support"
              >
                Contact support
              </Button>
            </CardContent>
          </Card>

          <Card className="text-center hover-elevate">
            <CardContent className="p-8">
              <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Account Management</h3>
              <p className="text-muted-foreground mb-6">
                Dedicated account managers to help optimize your fundraising strategy and maximize results.
              </p>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => handleAction("Learn about management")}
                data-testid="button-account-management"
              >
                Learn more
              </Button>
            </CardContent>
          </Card>

          <Card className="text-center hover-elevate">
            <CardContent className="p-8">
              <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Security & Compliance</h3>
              <p className="text-muted-foreground mb-6">
                Enterprise-grade security with automatic compliance reporting and FEC filing support.
              </p>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => handleAction("Security details")}
                data-testid="button-security-details"
              >
                Security details
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-12">
          <Button 
            size="lg"
            onClick={() => handleAction("Find support resources")}
            data-testid="button-support-resources"
          >
            Find support and how-to resources
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}