import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, BookOpen, LogIn } from "lucide-react";
import donorsImage from "@assets/generated_images/Campaign_team_collaboration_image_1a254e1d.png";

export default function DonorsSection() {
  const handleAction = (action: string) => {
    console.log(`${action} clicked`);
  };

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Image */}
          <div className="relative">
            <img 
              src={donorsImage} 
              alt="Donors and supporters working together" 
              className="w-full rounded-lg shadow-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-lg"></div>
          </div>

          {/* Right side - Content */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Donors & Supporters
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Take action and find how-to resources – all through ActBlue.
            </p>

            <div className="space-y-4">
              <Card className="hover-elevate cursor-pointer" onClick={() => handleAction("Find candidates")}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="bg-primary/10 p-3 rounded-md">
                        <Users className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Find candidates and causes to support</h3>
                        <p className="text-muted-foreground text-sm">Discover campaigns and organizations that align with your values</p>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-elevate cursor-pointer" onClick={() => handleAction("Explore resources")}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="bg-primary/10 p-3 rounded-md">
                        <BookOpen className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Explore donor resources</h3>
                        <p className="text-muted-foreground text-sm">Learn about giving strategies and impact</p>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-elevate cursor-pointer" onClick={() => handleAction("Sign in")}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="bg-primary/10 p-3 rounded-md">
                        <LogIn className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Sign in to view your donation history</h3>
                        <p className="text-muted-foreground text-sm">Track your contributions and impact</p>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-primary" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Solution Types */}
            <div className="mt-12">
              <h3 className="font-semibold text-foreground mb-4">Solutions for every campaign:</h3>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="justify-start h-auto p-4" onClick={() => handleAction("Federal campaigns")}>
                  <div className="text-left">
                    <div className="font-medium">Federal campaigns</div>
                    <div className="text-xs text-muted-foreground">Presidential, Senate, House</div>
                  </div>
                </Button>
                <Button variant="outline" className="justify-start h-auto p-4" onClick={() => handleAction("State campaigns")}>
                  <div className="text-left">
                    <div className="font-medium">State & local campaigns</div>
                    <div className="text-xs text-muted-foreground">Governor, Mayor, City Council</div>
                  </div>
                </Button>
                <Button variant="outline" className="justify-start h-auto p-4" onClick={() => handleAction("Political orgs")}>
                  <div className="text-left">
                    <div className="font-medium">Political organizations</div>
                    <div className="text-xs text-muted-foreground">PACs, 501(c)(4)s</div>
                  </div>
                </Button>
                <Button variant="outline" className="justify-start h-auto p-4" onClick={() => handleAction("Nonprofits")}>
                  <div className="text-left">
                    <div className="font-medium">501(c)(3) nonprofits</div>
                    <div className="text-xs text-muted-foreground">Via AB Charities</div>
                  </div>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}