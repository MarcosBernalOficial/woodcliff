import AdminHeader from "@/components/admin/AdminHeader"
import AdminTabs from "@/components/admin/AdminTabs"
import { ToastProvider } from "@/components/admin/Toast"

export default function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <div className="min-h-screen flex flex-col" style={{ background: "var(--bg)" }}>
        <AdminHeader />
        <AdminTabs />
        <main style={{ flex: 1, padding: "14px 14px 80px" }}>
          {children}
        </main>
      </div>
    </ToastProvider>
  )
}
