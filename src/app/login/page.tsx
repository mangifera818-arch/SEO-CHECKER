
"use client";

import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, Loader2 } from "lucide-react";
import AuthGuard from "@/components/AuthGuard";

const GoogleIcon = () => (
    <svg className="mr-2 h-4 w-4" viewBox="0 0 48 48">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6.04C45.39 38.63 48 32.17 48 24c0-.66-.05-1.32-.14-1.97L46.98 24.55z"></path>
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6.04c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
        <path fill="none" d="M0 0h48v48H0z"></path>
    </svg>
)

export default function LoginPage() {
    const { signInWithGoogle, loading } = useAuth();
    
    return (
        <AuthGuard>
            <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center">
                <Card className="w-full max-w-sm">
                    <CardHeader className="text-center">
                        <Bot className="mx-auto h-12 w-12 text-primary" />
                        <CardTitle className="mt-4">Welcome to TubeSEO</CardTitle>
                        <CardDescription>Sign in to continue to your dashboard.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button
                            onClick={signInWithGoogle}
                            disabled={loading}
                            className="w-full"
                            variant="outline"
                        >
                            {loading ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <GoogleIcon />
                            )}
                            Sign in with Google
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </AuthGuard>
    );
}
