import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"
import Link from "next/link"

export default function OrderSuccessPage({ searchParams }: { searchParams: { orderId?: string } }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-secondary/30 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl text-center">
          <CardHeader className="space-y-4">
            <div className="flex justify-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
            </div>
            <CardTitle className="text-3xl font-serif">Commande confirmée!</CardTitle>
            <CardDescription className="text-lg">
              Merci pour votre commande. Nous avons bien reçu votre demande.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {searchParams.orderId && (
              <div className="bg-secondary/50 p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">Numéro de commande</p>
                <p className="font-mono font-semibold">{searchParams.orderId}</p>
              </div>
            )}

            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Un email de confirmation a été envoyé à votre adresse.</p>
              <p>Vous serez notifié lorsque votre commande sera en cours de préparation.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
              <Button asChild size="lg">
                <Link href="/menu">Commander à nouveau</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/">Retour à l'accueil</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  )
}
