import Link from "next/link";
import { getAdminUser } from "@/lib/auth";
import { getSettings } from "@/lib/settings";
import AdminSignOut from "@/components/AdminSignOut";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getAdminUser();
  const settings = await getSettings();

  // Login page (and any unauthenticated state) renders bare — middleware handles redirects.
  if (!user) {
    return <div className="min-h-screen">{children}</div>;
  }

  const nav = [
    { label: "Dashboard", href: "/admin" },
    { label: "Products", href: "/admin/products" },
    { label: "Orders", href: "/admin/orders" },
    { label: "Site settings", href: "/admin/settings" },
  ];

  return (
    <div className="min-h-screen flex flex-col sm:flex-row">
      <aside className="sm:w-60 bg-ink text-white sm:min-h-screen p-5 flex sm:flex-col gap-4 justify-between">
        <div className="flex sm:flex-col gap-3 sm:gap-1 items-center sm:items-stretch">
          <Link href="/" className="text-lg font-black sm:mb-6 whitespace-nowrap">{settings.brand_name}</Link>
          <nav className="flex sm:flex-col gap-1">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="px-3 py-2 rounded-lg font-semibold hover:bg-white/10 text-sm">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="hidden sm:block text-xs text-white/50 mt-auto">
          <div className="truncate mb-2">{user.email}</div>
          <AdminSignOut />
        </div>
        <div className="sm:hidden"><AdminSignOut /></div>
      </aside>
      <div className="flex-1 bg-soft min-h-screen p-5 sm:p-10">{children}</div>
    </div>
  );
}
