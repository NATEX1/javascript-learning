"use client";

import React, { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Mail, Lock, User, Loader2, EyeOff, Eye } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function SignUpForm() {
  const router = useRouter();
  const inputRef = useRef(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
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
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Register failed");
        setLoading(false);
        return;
      }

      toast.success("Register successful! Redirecting...");
      setTimeout(() => router.push("/auth/sign-in"), 1000);
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create an Account</CardTitle>
        <CardDescription>Join the JavaScript Learning course!</CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* 👇 first & last name ในแถวเดียวกัน */}
          <div className="flex gap-4">
            <InputGroup className="flex-1">
              <InputGroupAddon>
                <User className="w-5 h-5 text-gray-500" />
              </InputGroupAddon>
              <InputGroupInput
                placeholder="First Name"
                value={firstName}
                required
                disabled={loading}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </InputGroup>

            <InputGroup className="flex-1">
              <InputGroupAddon>
                <User className="w-5 h-5 text-gray-500" />
              </InputGroupAddon>
              <InputGroupInput
                placeholder="Last Name"
                value={lastName}
                required
                disabled={loading}
                onChange={(e) => setLastName(e.target.value)}
              />
            </InputGroup>
          </div>

          <InputGroup>
            <InputGroupAddon>
              <Mail className="w-5 h-5 text-gray-500" />
            </InputGroupAddon>
            <InputGroupInput
              placeholder="Email"
              type="email"
              value={email}
              required
              disabled={loading}
              onChange={(e) => setEmail(e.target.value)}
            />
          </InputGroup>

          <InputGroup>
            <InputGroupAddon align="inline-start">
              <Lock className="w-5 h-5 text-gray-500" />
            </InputGroupAddon>
            <InputGroupInput
              ref={inputRef}
              placeholder="Password"
              className={"w-sm"}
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

          <Button type="submit" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Registering...
              </>
            ) : (
              "Register"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
