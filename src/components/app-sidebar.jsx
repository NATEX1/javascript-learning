"use client";
import React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./ui/sidebar";
import Link from "next/link";
import { Album, Home, LogOut, User2 } from "lucide-react";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

export default function AppSidebar() {
  const pathname = usePathname();
  return (
    <Sidebar className={"sticky top-0 w-64 border-none"}>
      <SidebarHeader>
        <h1 className="text-lg font-bold">JavaScript Learning</h1>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname === "/"}>
              <Link href={"/"}>
                <Home />
                Home
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith("/lessons")}
            >
              <Link href={"/lessons"}>
                <Album />
                Lessons
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith("/account")}
            >
              <Link href={"/account"}>
                <User2 />
                Account
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenuButton className={"cursor-pointer"} onClick={()=> signOut()}>
          <LogOut /> Logout
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}
