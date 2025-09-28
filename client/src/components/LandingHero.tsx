import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Shield, Clock, Star } from "lucide-react";
import heroImage from '@assets/generated_images/Educational_hero_image_64a6de4e.png';

interface LandingHeroProps {
  onGetStarted: () => void;
}

export function LandingHero({ onGetStarted }: LandingHeroProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Students learning" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
      </div>
      
      {/* Content */}
      <div className="relative container mx-auto px-4 py-24 lg:py-32">
        <div className="max-w-2xl">
          {/* Trust Badge */}
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20" data-testid="badge-secure">
            <Shield className="w-3 h-3 mr-1" />
            Secure Learning Platform
          </Badge>
          
          {/* Main Heading */}
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight mb-6 text-white">
            Premium Educational Content
            <span className="block text-primary">Protected & Timed</span>
          </h1>
          
          {/* Description */}
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Access high-quality educational materials with advanced security features. 
            Pay 200 KSh per topic for one hour of protected viewing. No downloads, no copies - just pure learning.
          </p>
          
          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="flex items-center gap-2 text-white/80">
              <Clock className="w-5 h-5 text-primary" />
              <span className="text-sm">1 Hour Access</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <Shield className="w-5 h-5 text-primary" />
              <span className="text-sm">Copy Protection</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <Star className="w-5 h-5 text-primary" />
              <span className="text-sm">Premium Quality</span>
            </div>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              onClick={onGetStarted}
              className="bg-primary/90 backdrop-blur-sm border border-primary/20"
              data-testid="button-get-started"
            >
              <GraduationCap className="w-5 h-5 mr-2" />
              Start Learning Now
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>
          
          {/* Pricing Info */}
          <div className="mt-8 p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Simple Pricing</p>
                <p className="text-white/70 text-sm">Per topic access</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-white" data-testid="text-price">200 KSh</p>
                <p className="text-white/70 text-sm">M-Pesa Payment</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}