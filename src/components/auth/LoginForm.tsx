"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/lib/auth/useAuth";
import { MOCK_USERS } from "@/lib/mock/users.mock";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ShieldCheck } from "lucide-react";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  // For testing convenience
  const [selectedMockUser, setSelectedMockUser] = useState<string>(MOCK_USERS[0].email);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: MOCK_USERS[0].email,
      password: "password123",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const mockUser = MOCK_USERS.find(u => u.email === data.email);
      
      if (!mockUser) {
        toast.error("Invalid credentials");
        return;
      }

      // Mock token
      const token = `mock_jwt_${mockUser.id}_${Date.now()}`;
      login(mockUser, token);
      
      toast.success(`Welcome back, ${mockUser.name}`);
      router.push("/docvault");
    } catch (error) {
      toast.error("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleMockUserChange = (email: string) => {
    setSelectedMockUser(email);
    setValue("email", email);
  };

  return (
    <Card className="w-full max-w-md shadow-lg border-primary/10">
      <CardHeader className="space-y-2 text-center">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-primary/10 rounded-full">
            <ShieldCheck className="w-8 h-8 text-primary" />
          </div>
        </div>
        <CardTitle className="text-2xl font-bold tracking-tight">CivicVault Login</CardTitle>
        <CardDescription>Enter your credentials to access the governance platform.</CardDescription>
      </CardHeader>
      
      <CardContent>
        {process.env.NEXT_PUBLIC_USE_MOCK !== "false" && (
          <div className="mb-6 p-4 bg-muted rounded-lg border border-border text-sm">
            <Label className="mb-2 block text-muted-foreground">Mock User Selection (Dev Only)</Label>
            <Select value={selectedMockUser} onValueChange={(val) => handleMockUserChange(val as string)}>
              <SelectTrigger>
                <SelectValue placeholder="Select a test user" />
              </SelectTrigger>
              <SelectContent>
                {MOCK_USERS.map((user) => (
                  <SelectItem key={user.id} value={user.email}>
                    {user.name} - {user.role}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              placeholder="name@civicvault.gov"
              type="email"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect="off"
              disabled={isLoading}
              {...register("email")}
              className={errors.email ? "border-destructive" : ""}
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <a href="#" className="text-sm font-medium text-primary hover:underline" onClick={(e) => { e.preventDefault(); toast.info("Contact IT admin for reset"); }}>
                Forgot password?
              </a>
            </div>
            <Input
              id="password"
              type="password"
              disabled={isLoading}
              {...register("password")}
              className={errors.password ? "border-destructive" : ""}
            />
            {errors.password && (
              <p className="text-sm text-destructive">{errors.password.message}</p>
            )}
          </div>
          
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Authenticating..." : "Sign In"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
