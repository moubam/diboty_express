"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { UtensilsCrossed, Search, Plus } from "lucide-react"
import Image from "next/image"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"

interface Dish {
  id: string
  name: string
  description: string | null
  price: number
  image_url: string | null
  category: string | null
  restaurant_id: string
  restaurants?: { id: string; name: string }
}

interface MenuContentProps {
  dishes: Dish[]
}

export function MenuContent({ dishes }: MenuContentProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const { addItem } = useCart()
  const { toast } = useToast()

  // Get unique categories
  const categories = Array.from(new Set(dishes.map((d) => d.category).filter(Boolean))) as string[]

  // Filter dishes
  const filteredDishes = dishes.filter((dish) => {
    const matchesSearch =
      dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dish.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dish.restaurants?.name.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = !selectedCategory || dish.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const handleAddToCart = (dish: Dish) => {
    addItem({
      dishId: dish.id,
      dishName: dish.name,
      restaurantId: dish.restaurant_id,
      restaurantName: dish.restaurants?.name || "Restaurant",
      price: dish.price,
      imageUrl: dish.image_url,
    })

    toast({
      title: "Ajouté au panier",
      description: `${dish.name} a été ajouté à votre panier`,
    })
  }

  return (
    <>
      {/* Hero Section */}
      <section className="bg-secondary/30 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-serif font-bold mb-4">Notre Menu</h1>
            <p className="text-muted-foreground text-lg">Découvrez tous nos plats disponibles</p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                placeholder="Rechercher un plat, un restaurant..."
                className="pl-10 h-12"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Category Filter */}
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2 justify-center mt-6">
              <Button
                variant={selectedCategory === null ? "default" : "outline"}
                onClick={() => setSelectedCategory(null)}
              >
                Tous
              </Button>
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Dishes Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          {filteredDishes.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">Aucun plat trouvé</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDishes.map((dish) => (
                <Card key={dish.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-48 w-full">
                    <Image
                      src={dish.image_url || "/placeholder.svg?height=200&width=400"}
                      alt={dish.name}
                      fill
                      className="object-cover"
                    />
                    {dish.category && <Badge className="absolute top-3 right-3 bg-primary">{dish.category}</Badge>}
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl">{dish.name}</CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      <UtensilsCrossed className="w-4 h-4" />
                      {dish.restaurants?.name}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{dish.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary">{dish.price.toFixed(2)} €</span>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full" onClick={() => handleAddToCart(dish)}>
                      <Plus className="w-4 h-4 mr-2" />
                      Ajouter au panier
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
