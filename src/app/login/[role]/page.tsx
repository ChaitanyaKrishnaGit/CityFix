import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Icons } from "@/components/app/icons";

export default function LoginPage({ params }: { params: { role: 'customer' | 'technician' } }) {
  const { role } = params;
  const roleTitle = role.charAt(0).toUpperCase() + role.slice(1);

  async function handleLogin(formData: FormData) {
    'use server'
    // In a real app, you'd validate credentials here.
    const email = formData.get('email');
    console.log(`Logging in ${roleTitle} with email: ${email}`);
    
    if (role === 'technician') {
      redirect('/technician/dashboard');
    } else {
      redirect('/home');
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center animated-gradient px-4 branded-background">
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
            <Link href="/" className="inline-block">
                <Icons.logo className="h-12 w-12 mx-auto text-primary" />
            </Link>
            <h1 className="font-headline text-3xl font-bold mt-4">CityFix</h1>
        </div>
        <Card className="bg-background/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">{roleTitle} Login</CardTitle>
            <CardDescription>
              Enter your credentials to access your account.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    <Link href="#" className="text-sm text-primary hover:underline">
                        Forgot password?
                    </Link>
                </div>
                <Input id="password" name="password" type="password" required />
              </div>
              <Button type="submit" className="w-full">
                Login
              </Button>
            </form>
             <div className="mt-4 text-center text-sm">
              Don&apos;t have an account?{" "}
              <Link href="#" className="underline text-primary">
                Sign up
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
