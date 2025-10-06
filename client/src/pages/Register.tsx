import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Eye, EyeOff } from "lucide-react";
import { mockApi } from "@/lib/mockApi";
import { useToast } from "@/hooks/use-toast";

// Form validation schema
const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type RegisterFormData = z.infer<typeof registerSchema>;

export const Register = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const password = watch("password");

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await mockApi.auth.signup({
        name: data.name,
        email: data.email,
        password: data.password,
      });

      // Check if user was created successfully
      if (response.user) {
        toast({
          title: "Account created successfully!",
          description: "Welcome to FairForm. You can now start your first case.",
        });
        
        // Navigate to dashboard
        setLocation("/dashboard");
      } else {
        setError("Failed to create account. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
      console.error("Registration error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignInClick = () => {
    // For now, just show a toast - in a real app, this would navigate to login
    toast({
      title: "Sign In",
      description: "Sign in functionality will be implemented in the next phase.",
    });
  };

  return (
    <div className="flex flex-col min-h-screen items-start relative bg-[#f6fbff]">
      <header className="flex items-center gap-3 pt-4 pb-[17px] px-4 relative self-stretch w-full flex-[0_0_auto] bg-white border-b [border-bottom-style:solid] border-[#dcebf8]">
        <img
          className="relative w-8 h-8"
          alt="FairForm Logo"
          src="/figmaAssets/background.svg"
        />

        <div className="inline-flex items-start flex-[0_0_auto] flex-col relative">
          <div className="w-[76.22px] h-[21px] text-[#0f1724] text-lg whitespace-nowrap relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
            FairForm
          </div>
        </div>
      </header>

      <main className="flex flex-col flex-1 items-start relative self-stretch w-full">
        <div className="flex items-start gap-2 pt-5 pb-4 px-4 self-stretch w-full flex-[0_0_auto] flex-col relative">
          <div className="flex items-start self-stretch w-full flex-[0_0_auto] flex-col relative">
            <h1 className="text-[#0f1724] text-[22px] sm:text-2xl relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
              Create your account
            </h1>
          </div>

          <div className="flex items-start self-stretch w-full flex-[0_0_auto] flex-col relative">
            <p className="text-gray-500 text-[15px] sm:text-base relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
              Save your progress securely to return anytime.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-4 self-stretch flex-[0_0_auto] flex-col relative max-w-md mx-auto w-full">
          <Card className="flex flex-col items-start gap-3 p-[17px] relative self-stretch w-full flex-[0_0_auto] bg-white rounded-3xl border border-solid border-[#dcebf8] shadow-[0px_2px_10px_#0000000a]">
            <CardContent className="p-0 w-full">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Name Field */}
                <div className="flex items-start gap-1.5 self-stretch w-full flex-[0_0_auto] flex-col relative">
                  <div className="flex flex-col items-start pt-0 pb-1.5 px-0 relative self-stretch w-full flex-[0_0_auto]">
                    <div className="flex items-start self-stretch w-full flex-[0_0_auto] flex-col relative">
                      <Label className="w-[85.66px] text-gray-500 text-[13px] relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
                        Full name
                      </Label>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 p-[13px] relative self-stretch w-full flex-[0_0_auto] bg-white rounded-xl border border-solid border-[#dcebf8]">
                    <img
                      className="relative flex-[0_0_auto]"
                      alt="User icon"
                      src="/figmaAssets/iconify-icon.svg"
                    />

                    <Input
                      {...register("name")}
                      placeholder="Enter your full name"
                      className="w-full h-[19px] mt-[-1.00px] text-[#0f1724] text-[15px] relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal] border-0 p-0 bg-transparent placeholder:text-gray-400"
                    />
                  </div>
                  {errors.name && (
                    <div className="text-red-500 text-[13px] mt-1">
                      {errors.name.message}
                    </div>
                  )}
                </div>

                {/* Email Field */}
                <div className="flex items-start gap-1.5 self-stretch w-full flex-[0_0_auto] flex-col relative">
                  <div className="flex flex-col items-start pt-0 pb-1.5 px-0 relative self-stretch w-full flex-[0_0_auto]">
                    <div className="flex items-start self-stretch w-full flex-[0_0_auto] flex-col relative">
                      <Label className="w-[85.66px] text-gray-500 text-[13px] relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
                        Email address
                      </Label>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 p-[13px] relative self-stretch w-full flex-[0_0_auto] bg-white rounded-xl border border-solid border-[#dcebf8]">
                    <img
                      className="relative flex-[0_0_auto]"
                      alt="Email icon"
                      src="/figmaAssets/iconify-icon-5.svg"
                    />

                    <Input
                      {...register("email")}
                      type="email"
                      placeholder="name@email.com"
                      className="w-full h-[19px] mt-[-1.00px] text-[#0f1724] text-[15px] relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal] border-0 p-0 bg-transparent placeholder:text-gray-400"
                    />
                  </div>
                  {errors.email && (
                    <div className="text-red-500 text-[13px] mt-1">
                      {errors.email.message}
                    </div>
                  )}
                </div>

                {/* Password Field */}
                <div className="flex items-start gap-1.5 self-stretch w-full flex-[0_0_auto] flex-col relative">
                  <div className="flex flex-col items-start pt-0 pb-1.5 px-0 relative self-stretch w-full flex-[0_0_auto]">
                    <div className="flex items-start self-stretch w-full flex-[0_0_auto] flex-col relative">
                      <Label className="w-[60.17px] text-gray-500 text-[13px] relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
                        Password
                      </Label>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 p-[13px] relative self-stretch w-full flex-[0_0_auto] bg-white rounded-xl border border-solid border-[#dcebf8]">
                    <img
                      className="relative flex-[0_0_auto]"
                      alt="Password icon"
                      src="/figmaAssets/iconify-icon-4.svg"
                    />

                    <Input
                      {...register("password")}
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      className="w-full h-[19px] mt-[-1.00px] text-[#0f1724] text-[15px] relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal] border-0 p-0 bg-transparent placeholder:text-gray-400"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="p-1 hover:bg-gray-100 rounded transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-gray-400" />
                      ) : (
                        <Eye className="h-4 w-4 text-gray-400" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-start self-stretch w-full flex-[0_0_auto] flex-col relative">
                    <div className="w-[156.86px] text-gray-500 text-[13px] relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
                      Use at least 8 characters.
                    </div>
                  </div>
                  {errors.password && (
                    <div className="text-red-500 text-[13px] mt-1">
                      {errors.password.message}
                    </div>
                  )}
                </div>

                {/* Error Alert */}
                {error && (
                  <Alert className="border-red-200 bg-red-50">
                    <AlertDescription className="text-red-600 text-sm">
                      {error}
                    </AlertDescription>
                  </Alert>
                )}

                {/* Submit Button */}
                <Button 
                  type="submit" 
                  disabled={isLoading}
                  className="flex flex-col items-center p-3 relative self-stretch w-full flex-[0_0_auto] bg-blue-600 rounded-3xl mt-3 h-auto hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span className="text-white text-[15px] text-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
                        Creating Account...
                      </span>
                    </div>
                  ) : (
                    <div className="w-[111.42px] text-white text-[15px] text-center relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
                      Create Account
                    </div>
                  )}
                </Button>

                <div className="flex items-start self-stretch w-full flex-[0_0_auto] flex-col relative mt-3">
                  <div className="w-[260.81px] text-gray-500 text-[13px] relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
                    By continuing, you agree to our Terms and
                    <br />
                    Privacy Policy.
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>

          <div className="flex items-center justify-center relative self-stretch w-full flex-[0_0_auto] flex-col sm:flex-row gap-2">
            <div className="text-gray-500 text-[15px] text-center relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal]">
              Already have an account?
            </div>

            <Button
              variant="link"
              onClick={handleSignInClick}
              className="text-blue-600 text-sm text-center relative flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold tracking-[0] leading-[normal] p-0 h-auto hover:text-blue-700"
            >
              Sign in
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};