import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, User, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/app/icons";

export default function RoleSelectionPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center animated-gradient p-4 branded-background">
      <div className="relative z-10 w-full">
        <div className="mb-12 flex flex-col items-center text-center">
          <Icons.logo className="h-16 w-16 mb-4 text-primary" />
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Welcome to CityFix
          </h1>
          <p className="mt-4 max-w-xl text-muted-foreground md:text-lg">
            Your one-stop solution for household repairs. Please select your role to get started.
          </p>
        </div>

        <div className="grid w-full max-w-4xl grid-cols-1 gap-8 md:grid-cols-2 mx-auto">
          <RoleCard
            role="Customer"
            description="Book verified technicians and get spare parts delivered in minutes."
            icon={<User className="h-10 w-10 text-primary" />}
            href="/login/customer"
          />
          <RoleCard
            role="Technician"
            description="Accept job requests, manage your schedule, and grow your business."
            icon={<Wrench className="h-10 w-10 text-primary" />}
            href="/login/technician"
          />
        </div>
        <footer className="mt-16 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} CityFix. All Rights Reserved.
        </footer>
      </div>
    </div>
  );
}

function RoleCard({
  role,
  description,
  icon,
  href,
}: {
  role: string;
  description: string;
  icon: React.ReactNode;
  href: string;
}) {
  return (
    <Card className="transform-gpu transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-2xl bg-background/80 backdrop-blur-sm">
      <CardHeader className="items-center text-center">
        {icon}
        <CardTitle className="font-headline text-3xl">{role}</CardTitle>
      </CardHeader>
      <CardContent className="text-center">
        <p className="mb-6 text-muted-foreground">{description}</p>
        <Button asChild className="w-full" size="lg">
          <Link href={href}>
            Continue as {role} <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
