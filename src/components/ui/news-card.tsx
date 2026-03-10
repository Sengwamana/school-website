import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays } from "lucide-react";

interface NewsCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image?: string;
  href: string;
  featured?: boolean;
}

export function NewsCard({
  title,
  excerpt,
  date,
  category,
  image,
  href,
  featured = false,
  className,
  ...props
}: NewsCardProps) {
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Card
      className={cn(
        "group overflow-hidden transition-all hover:shadow-lg",
        featured && "md:flex md:h-[300px]",
        className
      )}
      {...props}
    >
      {/* Image */}
      <div className={cn(
        "relative overflow-hidden bg-muted",
        featured ? "md:w-1/2 h-48 md:h-full" : "h-48"
      )}>
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex items-center justify-center h-full bg-gradient-to-br from-primary/20 to-primary/5">
            <span className="text-4xl">📰</span>
          </div>
        )}
        <Badge className="absolute top-3 left-3">{category}</Badge>
      </div>

      {/* Content */}
      <div className={cn(featured && "md:w-1/2 flex flex-col")}>
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <CalendarDays className="h-4 w-4" />
            {formattedDate}
          </div>
          <Link href={href}>
            <h3 className="font-semibold text-lg leading-tight line-clamp-2 group-hover:text-primary transition-colors">
              {title}
            </h3>
          </Link>
        </CardHeader>
        
        <CardContent className={cn("pt-0", featured && "flex-grow")}>
          <p className="text-muted-foreground text-sm line-clamp-3">{excerpt}</p>
        </CardContent>
        
        <CardFooter className="pt-0">
          <Link
            href={href}
            className="text-sm font-medium text-primary hover:underline"
          >
            Read More →
          </Link>
        </CardFooter>
      </div>
    </Card>
  );
}
