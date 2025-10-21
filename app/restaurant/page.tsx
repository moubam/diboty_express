import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { RestaurantDashboard } from "@/components/restaurant/dashboard"

export default async function RestaurantPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  if (profile?.role !== "restaurant") {
    redirect("/")
  }

  // Get restaurant data
  const { data: restaurant } = await supabase.from("restaurants").select("*").eq("owner_id", user.id).single()

  // Get dishes
  const { data: dishes } = await supabase
    .from("dishes")
    .select("*")
    .eq("restaurant_id", restaurant?.id || "")
    .order("created_at", { ascending: false })

  return <RestaurantDashboard restaurant={restaurant} dishes={dishes || []} userEmail={user.email || ""} />
}
