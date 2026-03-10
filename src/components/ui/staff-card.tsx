import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface StaffCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  role: string;
  department: string;
  image?: string;
  qualifications?: string;
  compact?: boolean;
}

export function StaffCard({
  name,
  role,
  department,
  image,
  qualifications,
  compact = false,
  className,
  ...props
}: StaffCardProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  if (compact) {
    return (
      <div className={cn("flex items-center gap-4 p-4 rounded-lg border bg-card", className)} {...props}>
        <Avatar className="h-12 w-12">
          <AvatarImage src={image} alt={name} />
          <AvatarFallback className="bg-primary text-primary-foreground">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-medium">{name}</h3>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
      </div>
    );
  }

  return (
    <Card className={cn("group overflow-hidden text-center transition-all hover:shadow-lg", className)} {...props}>
      <CardHeader className="pb-0">
        <div className="relative mx-auto w-32 h-32 rounded-full overflow-hidden bg-muted">
          {image ? (
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex items-center justify-center h-full bg-gradient-to-br from-primary to-primary/70">
              <span className="text-3xl font-bold text-primary-foreground">{initials}</span>
            </div>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="pt-4">
        <h3 className="font-semibold text-lg">{name}</h3>
        <p className="text-primary font-medium text-sm">{role}</p>
        <p className="text-muted-foreground text-sm">{department}</p>
        {qualifications && (
          <p className="text-xs text-muted-foreground mt-2">{qualifications}</p>
        )}
      </CardContent>
    </Card>
  );
}
