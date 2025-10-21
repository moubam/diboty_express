import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Users, Award, TrendingUp } from "lucide-react"
import Image from "next/image"

export default function AboutPage() {
  const stats = [
    { icon: Users, value: "500+", label: "Restaurants Partenaires" },
    { icon: Heart, value: "50K+", label: "Clients Satisfaits" },
    { icon: Award, value: "4.8/5", label: "Note Moyenne" },
    { icon: TrendingUp, value: "100K+", label: "Commandes Livrées" },
  ]

  const values = [
    {
      title: "Qualité",
      description: "Nous sélectionnons rigoureusement nos restaurants partenaires pour garantir la meilleure qualité.",
    },
    {
      title: "Rapidité",
      description: "Notre système optimisé assure une livraison rapide et efficace de vos commandes.",
    },
    {
      title: "Transparence",
      description: "Prix clairs, pas de frais cachés. Ce que vous voyez est ce que vous payez.",
    },
    {
      title: "Service Client",
      description: "Notre équipe est disponible 7j/7 pour répondre à toutes vos questions.",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/restaurant-kitchen-chefs-cooking.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.4)",
          }}
        />
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">À Propos de Nous</h1>
          <p className="text-xl text-balance max-w-2xl mx-auto">
            Découvrez l'histoire et les valeurs qui font de DIBOTY EXPRESS votre partenaire de confiance
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="pt-6 text-center space-y-2">
                  <div className="flex justify-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-serif font-bold">Notre Histoire</h2>
              <p className="text-muted-foreground leading-relaxed">
                DIBOTY EXPRESS est né d'une passion pour la gastronomie et d'une volonté de rendre accessible les
                meilleurs plats de votre ville. Fondée en 2024, notre plateforme connecte les restaurants de qualité
                avec des clients exigeants.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Nous croyons que chacun mérite de savourer des plats délicieux, préparés avec soin, dans le confort de
                son foyer. C'est pourquoi nous travaillons sans relâche pour améliorer notre service et élargir notre
                réseau de restaurants partenaires.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Aujourd'hui, nous sommes fiers de servir des milliers de clients satisfaits et de soutenir des centaines
                de restaurants locaux dans leur développement.
              </p>
            </div>
            <div className="relative h-[400px] rounded-lg overflow-hidden">
              <Image src="/restaurant-team-happy-staff.jpg" alt="Notre équipe" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold mb-4">Nos Valeurs</h2>
            <p className="text-muted-foreground text-lg">Les principes qui guident notre action au quotidien</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index}>
                <CardContent className="pt-6 space-y-3">
                  <h3 className="text-xl font-semibold">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-4xl font-serif font-bold">Notre Mission</h2>
            <p className="text-lg leading-relaxed text-primary-foreground/90">
              Rendre la gastronomie accessible à tous en connectant les meilleurs restaurants avec des clients
              passionnés, tout en offrant une expérience de commande simple, rapide et agréable. Nous nous engageons à
              soutenir les restaurants locaux et à promouvoir une alimentation de qualité.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
