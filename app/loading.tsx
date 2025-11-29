"use client";
import { usePathname } from "next/navigation";
import { BarChart3, Package, Plus, Settings } from "lucide-react";
import { UserButton } from "@stackframe/stack";
import Link from "next/link";

function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-gray-200 rounded ${className}`}></div>
  );
}

function LoadingSidebar() {
  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
    { name: "Inventory", href: "/inventory", icon: Package },
    { name: "Add Product", href: "/add-product", icon: Plus },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <div className="fixed left-0 top-0 bg-gray-900 text-white w-64 min-h-screen p-6 z-10">
      <div className="mb-8">
        <div className="flex items-center space-x-2 mb-4">
          <BarChart3 className="w-7 h-7" />
        </div>
        <span className="text-lg font-semibold">Inventory App</span>
      </div>

      <nav className="space-y-1">
        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Inventory
        </div>
        {navigation.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <Link
              href={item.href}
              key={index}
              className="flex items-center space-x-3 py-2 px-3 rounded-lg transition-colors hover:bg-gray-800 text-gray-300"
            >
              <IconComponent className="w-5 h-5" />
              <span className="text-sm">{item.name}</span>
            </Link>
          );
        })}
      </nav>
      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <Skeleton className="w-16 h-4 mb-1" />
            <Skeleton className="w-24 h-3" />
          </div>
          <div className="ml-3">
            <UserButton />
          </div>
        </div>
      </div>
    </div>
  );
}

function MainContentSkeleton({
  showSidebar = true,
}: {
  showSidebar?: boolean;
}) {
  return (
    <main className={showSidebar ? "ml-64 p-8" : "p-8"}>
      {/* Header skeleton */}
      <div className="mb-8">
        <Skeleton className="w-32 h-8 mb-2" />
        <Skeleton className="w-64 h-4" />
      </div>

      {/* Key Metrics skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <Skeleton className="w-24 h-6 mb-6" />
          <div className="grid grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="text-center">
                <Skeleton className="w-16 h-8 mb-2 mx-auto" />
                <Skeleton className="w-20 h-4 mb-1 mx-auto" />
                <div className="flex items-center justify-center">
                  <Skeleton className="w-8 h-3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function Loading() {
  const pathname = usePathname();

  const showSidebar = !["/", "/sign-in", "sign-up"].includes(pathname);
  return (
    <div className="min-h-screen bg-gray-50">
      {showSidebar && <LoadingSidebar />}
      <MainContentSkeleton showSidebar={showSidebar}/>
    </div>
  );
}
