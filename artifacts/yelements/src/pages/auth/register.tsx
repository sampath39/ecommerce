import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRegisterUser } from "@workspace/api-client-react";
import { useAuth } from "@/lib/auth";
import { AppLayout } from "@/components/layout/app-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
<<<<<<< HEAD
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";

// ✅ Validation schema
const registerSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
=======
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import { useEffect } from "react";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
  role: z.enum(["user", "vendor"]),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function Register() {
<<<<<<< HEAD
  const [, setLocation] = useLocation();
  const { login } = useAuth();

=======
  const [location, setLocation] = useLocation();
  const { login } = useAuth();
  
  // Extract role from URL query params if present
  const searchParams = new URLSearchParams(window.location.search);
  const defaultRole = (searchParams.get("role") as "user" | "vendor") || "user";
  
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
<<<<<<< HEAD
=======
      role: ["user", "vendor"].includes(defaultRole) ? defaultRole : "user",
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
    },
  });

  const registerMutation = useRegisterUser();

  const onSubmit = (data: RegisterFormValues) => {
<<<<<<< HEAD
    // ✅ IMPORTANT FIX: role must be literal type
    const apiData = {
      name: data.name,
      email: data.email,
      password: data.password,
      role: "user" as const, // 🔥 FIXED
    };

    registerMutation.mutate(
      { data: apiData },
      {
        onSuccess: (response) => {
          login(response.user, response.token);

          toast.success("Account created!", {
            description: "Welcome to Yelements.",
          });

          setLocation("/dashboard");
        },
        onError: (error: any) => {
          toast.error("Registration failed", {
            description:
              error?.data?.error ||
              "Could not create account. Email may already be in use.",
          });
        },
      }
    );
=======
    // Exclude confirmPassword for the API call
    const { confirmPassword, ...apiData } = data;
    
    registerMutation.mutate({ data: apiData }, {
      onSuccess: (response) => {
        login(response.user, response.token);
        toast.success("Account created!", {
          description: "Welcome to Yelements.",
        });
        setLocation(response.user.role === 'vendor' ? '/vendor' : '/dashboard');
      },
      onError: (error) => {
        toast.error("Registration failed", {
          description: error.data?.error || "Could not create account. Email may already be in use.",
        });
      }
    });
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
  };

  return (
    <AppLayout>
      <div className="flex-1 flex items-center justify-center py-12 px-4 bg-muted/30">
        <Card className="w-full max-w-md shadow-lg border-border">
          <CardHeader className="space-y-1 text-center pb-6">
<<<<<<< HEAD
            <CardTitle className="text-3xl font-bold tracking-tight text-primary">
              Create Customer Account
            </CardTitle>
            <CardDescription className="text-base">
              Join Yelements to start ordering supplies
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4"
              >
                {/* NAME */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Full Name / Organization Name
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="John Doe or Acme Hospital"
                          {...field}
                        />
=======
            <CardTitle className="text-3xl font-bold tracking-tight text-primary">Create an account</CardTitle>
            <CardDescription className="text-base">
              Join Yelements to start ordering or selling supplies
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem className="space-y-3 pb-4">
                      <FormLabel>I want to...</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-col space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4 hover:bg-muted/50 cursor-pointer transition-colors">
                            <FormControl>
                              <RadioGroupItem value="user" />
                            </FormControl>
                            <div className="space-y-1 leading-none cursor-pointer w-full" onClick={() => field.onChange("user")}>
                              <FormLabel className="cursor-pointer">Purchase Supplies</FormLabel>
                              <p className="text-sm text-muted-foreground">For institutions, labs, schools, etc.</p>
                            </div>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4 hover:bg-muted/50 cursor-pointer transition-colors">
                            <FormControl>
                              <RadioGroupItem value="vendor" />
                            </FormControl>
                            <div className="space-y-1 leading-none cursor-pointer w-full" onClick={() => field.onChange("vendor")}>
                              <FormLabel className="cursor-pointer">Sell Supplies</FormLabel>
                              <p className="text-sm text-muted-foreground">List your products on our marketplace</p>
                            </div>
                          </FormItem>
                        </RadioGroup>
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
<<<<<<< HEAD

                {/* EMAIL */}
=======
                
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name / Organization Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe or Acme Hospital" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
<<<<<<< HEAD
                        <Input
                          placeholder="name@institution.edu"
                          {...field}
                        />
=======
                        <Input placeholder="name@institution.edu" {...field} />
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
<<<<<<< HEAD

                {/* PASSWORD */}
=======
                
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
<<<<<<< HEAD
                        <Input
                          type="password"
                          placeholder="••••••••"
                          {...field}
                        />
=======
                        <Input type="password" placeholder="••••••••" {...field} />
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
<<<<<<< HEAD

                {/* CONFIRM PASSWORD */}
=======
                
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirm Password</FormLabel>
                      <FormControl>
<<<<<<< HEAD
                        <Input
                          type="password"
                          placeholder="••••••••"
                          {...field}
                        />
=======
                        <Input type="password" placeholder="••••••••" {...field} />
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
<<<<<<< HEAD

                {/* SUBMIT */}
                <Button
                  type="submit"
                  className="w-full h-12 text-base mt-4 bg-primary hover:bg-primary/90"
                  disabled={registerMutation.isPending}
                >
                  {registerMutation.isPending
                    ? "Creating account..."
                    : "Create Customer Account"}
=======
                
                <Button 
                  type="submit" 
                  className="w-full h-12 text-base mt-4 bg-primary hover:bg-primary/90" 
                  disabled={registerMutation.isPending}
                >
                  {registerMutation.isPending ? "Creating account..." : "Create account"}
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
                </Button>
              </form>
            </Form>
          </CardContent>
<<<<<<< HEAD

          <CardFooter className="flex justify-center border-t p-6 mt-2">
            <div className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-primary hover:underline"
              >
=======
          <CardFooter className="flex justify-center border-t p-6 mt-2">
            <div className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="font-medium text-primary hover:underline">
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
                Log in
              </Link>
            </div>
          </CardFooter>
        </Card>
      </div>
    </AppLayout>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
