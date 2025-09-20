import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/Political_campaign_hero_banner_1ec5cd3d.png";

export default function HeroSection() {
  const handleAction = (action: string) => {
    console.log(`${action} clicked`);
  };

  return (
    <section className="relative bg-gradient-to-br from-primary/10 to-background overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Political campaign supporters" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/70"></div>
      </div>

      <div className="relative container mx-auto px-4 py-16 lg:py-24">
        <div className="max-w-4xl">
          {/* Announcement Banner */}
          <div className="inline-flex items-center bg-primary/10 rounded-full px-6 py-2 mb-8 border border-primary/20">
            <span className="text-sm font-medium text-primary">
              Welcoming the organizing powerhouse Impactive to the family
            </span>
            <ArrowRight className="ml-2 h-4 w-4 text-primary" />
          </div>

          <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            Digital fundraising{" "}
            <span className="text-primary">starts here</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
            People-powered movements aren't just inspiring; they're effective. 
            ActBlue provides secure, optimized fundraising tools for campaigns, 
            organizations, and nonprofits.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6"
              onClick={() => handleAction("Start fundraising")}
              data-testid="button-hero-start-fundraising"
            >
              Start fundraising
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-8 py-6"
              onClick={() => handleAction("Find candidates")}
              data-testid="button-hero-find-candidates"
            >
              Find candidates & causes
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="text-center sm:text-left">
              <div className="text-3xl font-bold text-primary">$17.5B+</div>
              <div className="text-sm text-muted-foreground">Raised since 2004</div>
            </div>
            <div className="text-center sm:text-left">
              <div className="text-3xl font-bold text-primary">28M+</div>
              <div className="text-sm text-muted-foreground">Americans giving</div>
            </div>
            <div className="text-center sm:text-left">
              <div className="text-3xl font-bold text-primary">100K+</div>
              <div className="text-sm text-muted-foreground">Campaigns & organizations</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}