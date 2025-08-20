
"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Bot, Loader2 } from "lucide-react";
import AuthGuard from "@/components/AuthGuard";

export default function LoginPage() {
    const { signInWithEmail, signUpWithEmail, loading, error } = useAuth();
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isSignUp) {
            if (password !== confirmPassword) {
                alert("Passwords do not match.");
                return;
            }
            await signUpWithEmail(email, password);
        } else {
            await signInWithEmail(email, password);
        }
    };

    return (
        <AuthGuard>
            <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center">
                <Card className="w-full max-w-sm">
                    <CardHeader className="text-center">
                        <Bot className="mx-auto h-12 w-12 text-primary" />
                        <CardTitle className="mt-4">{isSignUp ? "Create an Account" : "Welcome Back"}</CardTitle>
                        <CardDescription>
                            {isSignUp ? "Enter your details to get started." : "Sign in to continue to your dashboard."}
                        </CardDescription>
                    </CardHeader>
                    <form onSubmit={handleSubmit}>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="m@example.com"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                            {isSignUp && (
                                <div className="space-y-2">
                                    <Label htmlFor="confirm-password">Confirm Password</Label>
                                    <Input
                                        id="confirm-password"
                                        type="password"
                                        required
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                    />
                                </div>
                            )}
                             {error && <p className="text-sm text-destructive">{error}</p>}
                        </CardContent>
                        <CardFooter className="flex flex-col gap-4">
                            <Button type="submit" disabled={loading} className="w-full">
                                {loading ? (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                ) : isSignUp ? "Sign Up" : "Sign In"}
                            </Button>
                            <p className="text-sm text-muted-foreground">
                                {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
                                <Button variant="link" type="button" onClick={() => setIsSignUp(!isSignUp)} className="p-0 h-auto">
                                    {isSignUp ? "Sign In" : "Sign Up"}
                                </Button>
                            </p>
                        </CardFooter>
                    </form>
                </Card>
            </div>
        </AuthGuard>
    );
}
