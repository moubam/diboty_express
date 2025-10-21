import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { AdminDashboard } from "@/components/admin/dashboard"

export default async function AdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  if (profile?.role !== "super_admin") {
    redirect("/")
  }

  // Get all restaurants
  const { data: restaurants } = await supabase.from("restaurants").select("*").order("created_at", { ascending: false })

  // Get all dishes
  const { data: dishes } = await supabase
    .from("dishes")
    .select("*, restaurants(name)")
    .order("created_at", { ascending: false })

  // Get all orders
  const { data: orders } = await supabase.from("orders").select("*").order("created_at", { ascending: false })

  // Get all profiles
  const { data: profiles } = await supabase.from("profiles").select("*").order("created_at", { ascending: false })

  return (
    <AdminDashboard
      restaurants={restaurants || []}
      dishes={dishes || []}
      orders={orders || []}
      profiles={profiles || []}
      userEmail={user.email || ""}
    />
  )
}
