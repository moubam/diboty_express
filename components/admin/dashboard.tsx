"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LogOut, Shield, Store, UtensilsCrossed, ShoppingCart, Users } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { RestaurantsTab } from "./restaurants-tab"
import { DishesTab } from "./dishes-tab"
import { OrdersTab } from "./orders-tab"
import { UsersTab } from "./users-tab"

interface Restaurant {
  id: string
  name: string
  description: string | null
  address: string | null
  phone: string | null
  image_url: string | null
  is_active: boolean
  owner_id: string
  created_at: string
}

interface Dish {
  id: string
  name: string
  description: string | null
  price: number
  image_url: string | null
  category: string | null
  is_available: boolean
  restaurant_id: string
  restaurants?: { name: string }
}

interface Order {
  id: string
  customer_name: string
  customer_email: string
  customer_phone: string
  customer_address: string
  total_amount: number
  status: string
  notes: string | null
  created_at: string
}

interface Profile {
  id: string
  email: string
  role: string
  created_at: string
}

interface AdminDashboardProps {
  restaurants: Restaurant[]
  dishes: Dish[]
  orders: Order[]
  profiles: Profile[]
  userEmail: string
}

export function AdminDashboard({ restaurants, dishes, orders, profiles, userEmail }: AdminDashboardProps) {
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/")
    router.refresh()
  }

  const stats = [
    {
      title: "Restaurants",
      value: restaurants.length,
      icon: Store,
      description: `${restaurants.filter((r) => r.is_active).length} actifs`,
    },
    {
      title: "Plats",
      value: dishes.length,
      icon: UtensilsCrossed,
      description: `${dishes.filter((d) => d.is_available).length} disponibles`,
    },
    {
      title: "Commandes",
      value: orders.length,
      icon: ShoppingCart,
      description: `${orders.filter((o) => o.status === "pending").length} en attente`,
    },
    {
      title: "Utilisateurs",
      value: profiles.length,
      icon: Users,
      description: `${profiles.filter((p) => p.role === "restaurant").length} restaurants`,
    },
  ]

  return (
    <div className="min-h-screen bg-secondary/30">
      {/* Header */}
      <header className="bg-background border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-serif font-bold">DIBOTY EXPRESS</h1>
                <p className="text-sm text-muted-foreground">Administration</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground hidden sm:inline">{userEmail}</span>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <stat.icon className="w-4 h-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="restaurants" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="restaurants">Restaurants</TabsTrigger>
            <TabsTrigger value="dishes">Plats</TabsTrigger>
            <TabsTrigger value="orders">Commandes</TabsTrigger>
            <TabsTrigger value="users">Utilisateurs</TabsTrigger>
          </TabsList>

          <TabsContent value="restaurants">
            <RestaurantsTab restaurants={restaurants} />
          </TabsContent>

          <TabsContent value="dishes">
            <DishesTab dishes={dishes} />
          </TabsContent>

          <TabsContent value="orders">
            <OrdersTab orders={orders} />
          </TabsContent>

          <TabsContent value="users">
            <UsersTab profiles={profiles} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
