import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { MenuContent } from "@/components/menu-content"
import { createClient } from "@/lib/supabase/server"

export default async function MenuPage() {
  const supabase = await createClient()

  // Get all available dishes with restaurant info
  const { data: dishes } = await supabase
    .from("dishes")
    .select("*, restaurants(id, name)")
    .eq("is_available", true)
    .order("created_at", { ascending: false })

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <MenuContent dishes={dishes || []} />
      <Footer />
    </div>
  )
}
