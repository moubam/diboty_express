"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Trash2 } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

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

interface DishesTabProps {
  dishes: Dish[]
}

export function DishesTab({ dishes }: DishesTabProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [deletingDish, setDeletingDish] = useState<Dish | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const filteredDishes = dishes.filter(
    (dish) =>
      dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dish.restaurants?.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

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

  const toggleAvailable = async (dish: Dish) => {
    try {
      const { error } = await supabase.from("dishes").update({ is_available: !dish.is_available }).eq("id", dish.id)

      if (error) throw error

      router.refresh()
    } catch (err) {
      console.error("Error toggling dish availability:", err)
    }
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Gestion des Plats</CardTitle>
              <CardDescription>Gérez tous les plats de la plateforme</CardDescription>
            </div>
          </div>
          <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Rechercher un plat ou restaurant..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nom</TableHead>
                <TableHead>Restaurant</TableHead>
                <TableHead>Catégorie</TableHead>
                <TableHead>Prix</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDishes.map((dish) => (
                <TableRow key={dish.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{dish.name}</div>
                      <div className="text-sm text-muted-foreground line-clamp-1">{dish.description}</div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{dish.restaurants?.name}</TableCell>
                  <TableCell>
                    {dish.category && (
                      <Badge variant="outline" className="text-xs">
                        {dish.category}
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="font-medium">{dish.price.toFixed(2)} €</TableCell>
                  <TableCell>
                    <Badge variant={dish.is_available ? "default" : "secondary"}>
                      {dish.is_available ? "Disponible" : "Indisponible"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => toggleAvailable(dish)}>
                        {dish.is_available ? "Désactiver" : "Activer"}
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => setDeletingDish(dish)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredDishes.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">Aucun plat trouvé</div>
          )}
        </CardContent>
      </Card>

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
