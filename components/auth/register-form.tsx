"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { supabase } from "@/lib/supabase";
import { Loader2, Bus } from "lucide-react";

type RegisterFormProps = {
  type?: "user" | "admin"; // allow "user" or "admin"
};

export function RegisterForm({ type = "user" }: RegisterFormProps) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
    phone: "",
  });

  const [role, setRole] = useState<"user" | "admin">(type);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  // ✅ auto-set role when in admin path
  useEffect(() => {
    if (pathname?.includes("/admin/register")) {
      setRole("admin");
    }
  }, [pathname]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      // Step 1: Auth signup
      const { data, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            full_name: formData.fullName,
            phone: formData.phone,
            role, // ✅ dynamic role
          },
        },
      });

      if (authError) throw authError;

      if (data.user) {
        // Step 2: Prevent duplicate insert
        const { data: existingUser } = await supabase
          .from("app_users")
          .select("id")
          .eq("id", data.user.id)
          .maybeSingle();

        if (!existingUser) {
          const { error: insertError } = await supabase
            .from("app_users")
            .insert([
              {
                id: data.user.id,
                email: formData.email,
                full_name: formData.fullName,
                phone: formData.phone,
                role, // ✅ same role as above
              },
            ]);

          if (insertError) throw insertError;
        }
      } else {
        console.log(
          "Signup pending confirmation. Skipping insert until email verified."
        );
      }

      setSuccess(
        "Registration successful! Please check your email to verify your account."
      );

      // ✅ redirect depending on role
      setTimeout(() => {
        if (role === "admin") {
          router.push("/admin/dashboard");
        } else {
          router.push("/dashboard");
        }
      }, 2000);
    } catch (error: any) {
      setError(error.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
            <Bus className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Annam Travels</h1>
          <p className="text-gray-600 mt-2">Your trusted travel partner</p>
        </div>

        <Card className="shadow-lg border-0">
          <CardHeader className="space-y-1 pb-6">
            <CardTitle className="text-2xl font-bold text-center">
              {role === "admin"
                ? "Register Admin Account"
                : "Join Annam Travels"}
            </CardTitle>
            <CardDescription className="text-center text-gray-600">
              {role === "admin"
                ? "Create an admin account to manage bookings"
                : "Create your account to start booking your journeys"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange("fullName", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+91-9876543210"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  required
                  minLength={6}
                />
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {success && (
                <Alert className="border-green-200 bg-green-50">
                  <AlertDescription className="text-green-800">
                    {success}
                  </AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full h-11" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  "Create Account"
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
  <p className="text-sm text-gray-600">
    Already have an account?{" "}
    <a
      href={role === "admin" ? "/admin/login" : "/login"}
      className="text-primary hover:text-primary/80 font-medium"
    >
      Sign in
    </a>
  </p>
</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
