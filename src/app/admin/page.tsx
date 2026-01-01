import AdminPanel from "@/components/admin/AdminPanel";
import { Metadata } from "next";

// Force dynamic rendering to avoid build-time API calls
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: "Admin Panel - Contact Form",
  description: "Manage contact form submissions",
};

export default function AdminPage() {
  return (
    <div className="relative">
      <AdminPanel />
    </div>
  );
}
