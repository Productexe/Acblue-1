import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Calendar } from "lucide-react";
import blogImage from "@assets/generated_images/Campaign_team_collaboration_image_1a254e1d.png";

export default function InsightsSection() {
  const handleAction = (action: string) => {
    console.log(`${action} clicked`);
  };

  const blogPosts = [
    {
      title: "ActBlue Welcomes Organizing Powerhouse Impactive to the Family",
      excerpt: "Learn how we're expanding our vision for Democratic success with innovative campaign technology.",
      date: "September 17, 2025",
      category: "Announcements",
      image: blogImage
    },
    {
      title: "Maximizing Small-Dollar Fundraising in 2025",
      excerpt: "Best practices and strategies for building sustainable grassroots fundraising programs.",
      date: "August 21, 2025", 
      category: "Strategy",
      image: blogImage
    }
  ];

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
            Insights & Updates
          </h2>
          <Button 
            variant="outline"
            onClick={() => handleAction("View all posts")}
            data-testid="button-view-all-posts"
          >
            View all posts
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {blogPosts.map((post, index) => (
            <Card 
              key={index} 
              className="hover-elevate cursor-pointer overflow-hidden group"
              onClick={() => handleAction(`Read: ${post.title}`)}
              data-testid={`card-blog-post-${index}`}
            >
              <div className="relative">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary">{post.category}</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center text-sm text-muted-foreground mb-3">
                  <Calendar className="h-4 w-4 mr-2" />
                  {post.date}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {post.excerpt}
                </p>
                <div className="flex items-center text-primary font-medium">
                  Read the blog
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured callout */}
        <div className="mt-16 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-8 border border-primary/20">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Stay informed with ActBlue insights
            </h3>
            <p className="text-muted-foreground mb-6">
              Get the latest updates on fundraising strategies, platform features, 
              and success stories from campaigns and organizations.
            </p>
            <Button onClick={() => handleAction("Subscribe newsletter")} data-testid="button-subscribe-newsletter">
              Subscribe to our newsletter
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}