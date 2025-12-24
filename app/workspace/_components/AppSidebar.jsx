'use client';
import React, { useState } from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Book, Compass, LayoutDashboard, PencilRulerIcon, WalletCards } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AddNewCourseDialog from './AddNewCourseDialog';

function AppSidebar() {
  const path = usePathname();
  const [activeIndex, setActiveIndex] = useState(null); // 👈 state for clicked button

  const SideBarOptions = [
    { title: "Dashboard", icon: LayoutDashboard, path: "/workspace" },
    { title: "My Learning", icon: Book, path: "/workspace/learning" },
    { title: "Explore Courses", icon: Compass, path: "/workspace/explore" },
    { title: "AI Tools", icon: PencilRulerIcon, path: "/workspace/ai-tools" },
    { title: "Billing", icon: WalletCards, path: "/workspace/billing" },
  ];

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Image src="/logo.svg" width={130} height={100} alt="Logo" />
        <h2 className="font-semibold text-lg mt-2">Workspace</h2>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <AddNewCourseDialog>
            <Button className="w-full">Create New Course</Button>
          </AddNewCourseDialog>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {SideBarOptions.map((item, index) => {
                // Active if clicked OR current route matches
                const isActive =
                  activeIndex === index ||
                  path === item.path ||
                  path.startsWith(item.path + '/');

                return (
                  <SidebarMenuItem key={index}>
                    <SidebarMenuButton asChild>
                      <Link
                        href={item.path}
                        onClick={() => setActiveIndex(index)} // 👈 store clicked button
                        className={`flex items-center gap-2 p-3 rounded-md transition duration-200 ${
                          isActive
                            ? 'bg-indigo-100 text-indigo-700 font-semibold'
                            : 'hover:bg-gray-100 text-gray-700'
                        }`}
                      >
                        <item.icon
                          className={`w-5 h-5 ${
                            isActive ? 'text-indigo-700' : 'text-gray-600'
                          }`}
                        />
                        {item.title}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter />
    </Sidebar>
  );
}

export default AppSidebar;
