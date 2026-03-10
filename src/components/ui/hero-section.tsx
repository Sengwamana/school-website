import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface HeroSectionProps extends React.HTMLAttributes<HTMLElement> {
  title: string;
  subtitle?: string;
  description?: string;
  backgroundImage?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  overlay?: boolean;
  height?: "full" | "large" | "medium" | "small";
  align?: "left" | "center" | "right";
}

const heightClasses = {
  full: "min-h-screen",
  large: "min-h-[80vh]",
  medium: "min-h-[60vh]",
  small: "min-h-[40vh]",
};

export function HeroSection({
  title,
  subtitle,
  description,
  backgroundImage,
  primaryCta,
  secondaryCta,
  overlay = true,
  height = "large",
  align = "center",
  className,
  ...props
}: HeroSectionProps) {
  const alignmentClasses = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  return (
    <section
      className={cn(
        "relative flex items-center justify-center",
        heightClasses[height],
        className
      )}
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      {...props}
    >
      {/* Overlay */}
      {overlay && backgroundImage && (
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/70" />
      )}

      {/* Default gradient background if no image */}
      {!backgroundImage && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-blue-800" />
      )}

      {/* Content */}
      <div className={cn("container relative z-10 px-4 flex flex-col", alignmentClasses[align])}>
        {subtitle && (
          <span className="text-sm font-medium text-primary-foreground/80 uppercase tracking-wider mb-4 animate-fade-in">
            {subtitle}
          </span>
        )}
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white max-w-4xl leading-tight mb-6">
          {title}
        </h1>
        
        {description && (
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mb-8">
            {description}
          </p>
        )}

        {(primaryCta || secondaryCta) && (
          <div className="flex flex-col sm:flex-row gap-4">
            {primaryCta && (
              <Button size="lg" asChild className="bg-white text-primary hover:bg-white/90">
                <Link href={primaryCta.href}>{primaryCta.label}</Link>
              </Button>
            )}
            {secondaryCta && (
              <Button size="lg" variant="outline" asChild className="border-white text-white hover:bg-white/10">
                <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
