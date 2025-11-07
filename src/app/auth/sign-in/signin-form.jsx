"use client";

import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Eye, EyeOff, Lock, Mail, Loader2 } from "lucide-react";
import React, { useRef, useState } from "react";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function SignInForm() {
  const router = useRouter();
  const inputRef = useRef(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const togglePassword = () => {
    const cursorPos = inputRef.current.selectionStart;
    setShowPassword((prev) => !prev);
    setTimeout(() => {
      inputRef.current.focus();
      inputRef.current.setSelectionRange(cursorPos, cursorPos);
    }, 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (res?.error) {
        toast.error("Login failed. Please check your credentials.");
        setLoading(false);
        return;
      }

      router.push("/");
      toast.success("Login successful!");
    } catch (error) {
      console.error("Login error:", error);
      toast.error("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h1 className="text-2xl">Sign In</h1>
        </CardTitle>
        <CardDescription>
          Enter your email and password to access your account
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Email */}
          <InputGroup>
            <InputGroupAddon>
              <Mail className="w-5 h-5 text-gray-500" />
            </InputGroupAddon>
            <InputGroupInput
              placeholder="Email"
              className={'w-sm'}
              type="email"
              required
              value={email}
              disabled={loading}
              onChange={(e) => setEmail(e.target.value)}
            />
          </InputGroup>

          {/* Password */}
          <InputGroup>
            <InputGroupAddon align="inline-start">
              <Lock className="w-5 h-5 text-gray-500" />
            </InputGroupAddon>
            <InputGroupInput
              ref={inputRef}
              placeholder="Password"
              className={'w-sm'}
              type={showPassword ? "text" : "password"}
              required
              value={password}
              disabled={loading}
              onChange={(e) => setPassword(e.target.value)}
            />
            <InputGroupAddon align="inline-end">
              {showPassword ? (
                <EyeOff
                  className="w-5 h-5 text-gray-500 cursor-pointer"
                  onClick={togglePassword}
                />
              ) : (
                <Eye
                  className="w-5 h-5 text-gray-500 cursor-pointer"
                  onClick={togglePassword}
                />
              )}
            </InputGroupAddon>
          </InputGroup>

          {/* Button */}
          <Button type="submit" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
