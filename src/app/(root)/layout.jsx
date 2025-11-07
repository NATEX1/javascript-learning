import AppSidebar from "@/components/app-sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import React from "react";

export default function layout({ children }) {
  return (
    <div className="flex items-start max-w-7xl mx-auto ">
      <SidebarProvider>
        <AppSidebar />
        <main className="flex-1 shadow bg-background p-8 my-4 ml-4 rounded-2xl">
          {children}
        </main>
      </SidebarProvider>
    </div>
  );
}
