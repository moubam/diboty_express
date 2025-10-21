import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, UtensilsCrossed, ChefHat, Shield } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { createClient } from "@/lib/supabase/server"
import { AddToCartButton } from "@/components/add-to-cart-button"

export default async function HomePage() {
  const supabase = await createClient()

  const { data: featuredDishes } = await supabase
    .from("dishes")
    .select("*, restaurants(id, name)")
    .eq("is_available", true)
    .order("created_at", { ascending: false })
    .limit(3)

  const features = [
    {
      icon: Clock,
      title: "Livraison Rapide",
      description: "Recevez vos plats en moins de 30 minutes",
    },
    {
      icon: ChefHat,
      title: "Restaurants de Qualité",
      description: "Sélection des meilleurs établissements",
    },
    {
      icon: Shield,
      title: "Paiement Sécurisé",
      description: "Transactions 100% sécurisées",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/restaurant-interior-warm-ambiance.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.4)",
          }}
        />
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <div className="max-w-3xl mx-auto space-y-6">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-balance">
              Savourez les Meilleurs Plats de Votre Ville
            </h1>
            <p className="text-xl text-balance text-white/90">
              Commandez en ligne et faites-vous livrer vos plats préférés en quelques clics
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="text-lg px-8" asChild>
                <Link href="/menu">Découvrir le Menu</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 bg-white/10 backdrop-blur border-white/20 text-white hover:bg-white/20"
                asChild
              >
                <Link href="/about">En Savoir Plus</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold mb-4">Nos Plats Populaires</h2>
            <p className="text-muted-foreground text-lg">Découvrez les coups de cœur de nos clients</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredDishes?.map((dish) => (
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
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">{dish.price.toFixed(2)} €</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <AddToCartButton
                    dish={{
                      id: dish.id,
                      name: dish.name,
                      price: dish.price,
                      restaurant_id: dish.restaurant_id,
                      restaurantName: dish.restaurants?.name || "Restaurant",
                      image_url: dish.image_url,
                    }}
                  />
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link href="/menu">Voir Tout le Menu</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-4xl font-serif font-bold">Vous êtes restaurateur ?</h2>
            <p className="text-lg text-primary-foreground/90">
              Rejoignez DIBOTY EXPRESS et développez votre activité en ligne
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/auth/signup">Devenir Partenaire</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
