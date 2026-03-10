import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

interface ProgramCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  icon?: string;
  level?: string;
  duration?: string;
  href?: string;
  featured?: boolean;
}

export function ProgramCard({
  title,
  description,
  icon = "📚",
  level,
  duration,
  href,
  featured = false,
  className,
  ...props
}: ProgramCardProps) {
  return (
    <Card
      className={cn(
        "group overflow-hidden transition-all hover:shadow-lg hover:border-primary/50",
        featured && "border-primary",
        className
      )}
      {...props}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <span className="text-4xl">{icon}</span>
          {featured && <Badge variant="default">Popular</Badge>}
        </div>
        <h3 className="font-semibold text-xl mt-4 group-hover:text-primary transition-colors">
          {title}
        </h3>
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="text-muted-foreground text-sm line-clamp-3">{description}</p>
        
        {(level || duration) && (
          <div className="flex flex-wrap gap-2">
            {level && (
              <Badge variant="secondary" className="font-normal">
                {level}
              </Badge>
            )}
            {duration && (
              <Badge variant="outline" className="font-normal">
                {duration}
              </Badge>
            )}
          </div>
        )}
      </CardContent>

      {href && (
        <CardFooter className="pt-0">
          <Button variant="ghost" size="sm" asChild className="group/btn p-0 h-auto">
            <Link href={href} className="flex items-center gap-2">
              Learn More
              <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
            </Link>
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
