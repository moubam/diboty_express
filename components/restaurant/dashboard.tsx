"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LogOut, Plus, Store, UtensilsCrossed } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { RestaurantSetup } from "./restaurant-setup"
import { DishList } from "./dish-list"
import { AddDishDialog } from "./add-dish-dialog"
import { EditRestaurantDialog } from "./edit-restaurant-dialog"

interface Restaurant {
  id: string
  name: string
  description: string | null
  address: string | null
  phone: string | null
  image_url: string | null
  is_active: boolean
}

interface Dish {
  id: string
  name: string
  description: string | null
  price: number
  image_url: string | null
  category: string | null
  is_available: boolean
}

interface RestaurantDashboardProps {
  restaurant: Restaurant | null
  dishes: Dish[]
  userEmail: string
}

export function RestaurantDashboard({ restaurant, dishes, userEmail }: RestaurantDashboardProps) {
  const [showAddDish, setShowAddDish] = useState(false)
  const [showEditRestaurant, setShowEditRestaurant] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/")
    router.refresh()
  }

  if (!restaurant) {
    return <RestaurantSetup userEmail={userEmail} />
  }

  return (
    <div className="min-h-screen bg-secondary/30">
      {/* Header */}
      <header className="bg-background border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <UtensilsCrossed className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-serif font-bold">DIBOTY EXPRESS</h1>
                <p className="text-sm text-muted-foreground">Tableau de bord restaurant</p>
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
        {/* Restaurant Info Card */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-2xl font-serif">{restaurant.name}</CardTitle>
                <CardDescription>{restaurant.description}</CardDescription>
              </div>
              <Button variant="outline" onClick={() => setShowEditRestaurant(true)}>
                <Store className="w-4 h-4 mr-2" />
                Modifier
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Adresse:</span>
                <p className="font-medium">{restaurant.address || "Non renseignée"}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Téléphone:</span>
                <p className="font-medium">{restaurant.phone || "Non renseigné"}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Statut:</span>
                <p className="font-medium">{restaurant.is_active ? "Actif" : "Inactif"}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="dishes" className="space-y-6">
          <TabsList>
            <TabsTrigger value="dishes">Mes Plats</TabsTrigger>
            <TabsTrigger value="orders">Commandes</TabsTrigger>
            <TabsTrigger value="stats">Statistiques</TabsTrigger>
          </TabsList>

          <TabsContent value="dishes" className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold">Gestion des Plats</h2>
                <p className="text-muted-foreground">Ajoutez et gérez vos plats</p>
              </div>
              <Button onClick={() => setShowAddDish(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Ajouter un plat
              </Button>
            </div>

            <DishList dishes={dishes} restaurantId={restaurant.id} />
          </TabsContent>

          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>Commandes</CardTitle>
                <CardDescription>Gérez les commandes de vos clients</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center py-8">
                  La gestion des commandes sera disponible prochainement
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="stats">
            <Card>
              <CardHeader>
                <CardTitle>Statistiques</CardTitle>
                <CardDescription>Suivez les performances de votre restaurant</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center py-8">
                  Les statistiques seront disponibles prochainement
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Dialogs */}
      <AddDishDialog
        open={showAddDish}
        onOpenChange={setShowAddDish}
        restaurantId={restaurant.id}
        onSuccess={() => router.refresh()}
      />
      <EditRestaurantDialog
        open={showEditRestaurant}
        onOpenChange={setShowEditRestaurant}
        restaurant={restaurant}
        onSuccess={() => router.refresh()}
      />
    </div>
  )
}
