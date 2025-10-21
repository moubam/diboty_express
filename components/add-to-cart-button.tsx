"use client"

import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"

interface AddToCartButtonProps {
  dish: {
    id: string
    name: string
    price: number
    restaurant_id: string
    restaurantName: string
    image_url: string | null
  }
}

export function AddToCartButton({ dish }: AddToCartButtonProps) {
  const { addItem } = useCart()
  const { toast } = useToast()

  const handleAddToCart = () => {
    addItem({
      dishId: dish.id,
      dishName: dish.name,
      restaurantId: dish.restaurant_id,
      restaurantName: dish.restaurantName,
      price: dish.price,
      imageUrl: dish.image_url,
    })

    toast({
      title: "Ajouté au panier",
      description: `${dish.name} a été ajouté à votre panier`,
    })
  }

  return (
    <Button className="w-full" onClick={handleAddToCart}>
      <Plus className="w-4 h-4 mr-2" />
      Ajouter au panier
    </Button>
  )
}
