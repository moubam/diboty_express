"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2 } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { EditDishDialog } from "./edit-dish-dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import Image from "next/image"

interface Dish {
  id: string
  name: string
  description: string | null
  price: number
  image_url: string | null
  category: string | null
  is_available: boolean
}

interface DishListProps {
  dishes: Dish[]
  restaurantId: string
}

export function DishList({ dishes, restaurantId }: DishListProps) {
  const [editingDish, setEditingDish] = useState<Dish | null>(null)
  const [deletingDish, setDeletingDish] = useState<Dish | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleDelete = async () => {
    if (!deletingDish) return

    setLoading(true)
    try {
      const { error } = await supabase.from("dishes").delete().eq("id", deletingDish.id)

      if (error) throw error

      router.refresh()
      setDeletingDish(null)
    } catch (err) {
      console.error("Error deleting dish:", err)
    } finally {
      setLoading(false)
    }
  }

  if (dishes.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">Aucun plat pour le moment. Commencez par en ajouter un!</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dishes.map((dish) => (
          <Card key={dish.id} className="overflow-hidden">
            {dish.image_url && (
              <div className="relative h-48 w-full">
                <Image src={dish.image_url || "/placeholder.svg"} alt={dish.name} fill className="object-cover" />
              </div>
            )}
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg">{dish.name}</CardTitle>
                <Badge variant={dish.is_available ? "default" : "secondary"}>
                  {dish.is_available ? "Disponible" : "Indisponible"}
                </Badge>
              </div>
              {dish.category && <Badge variant="outline">{dish.category}</Badge>}
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground line-clamp-2">{dish.description}</p>
              <p className="text-2xl font-bold text-primary mt-4">{dish.price.toFixed(2)} €</p>
            </CardContent>
            <CardFooter className="gap-2">
              <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setEditingDish(dish)}>
                <Edit className="w-4 h-4 mr-2" />
                Modifier
              </Button>
              <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setDeletingDish(dish)}>
                <Trash2 className="w-4 h-4 mr-2" />
                Supprimer
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Edit Dialog */}
      {editingDish && (
        <EditDishDialog
          open={!!editingDish}
          onOpenChange={(open) => !open && setEditingDish(null)}
          dish={editingDish}
          restaurantId={restaurantId}
          onSuccess={() => {
            router.refresh()
            setEditingDish(null)
          }}
        />
      )}

      {/* Delete Confirmation */}
      <AlertDialog open={!!deletingDish} onOpenChange={(open) => !open && setDeletingDish(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
            <AlertDialogDescription>
              Êtes-vous sûr de vouloir supprimer "{deletingDish?.name}" ? Cette action est irréversible.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} disabled={loading}>
              {loading ? "Suppression..." : "Supprimer"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
