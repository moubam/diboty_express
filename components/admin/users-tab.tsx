"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface Profile {
  id: string
  email: string
  role: string
  created_at: string
}

interface UsersTabProps {
  profiles: Profile[]
}

const roleLabels: Record<string, string> = {
  restaurant: "Restaurant",
  super_admin: "Super Admin",
}

const roleColors: Record<string, "default" | "secondary"> = {
  restaurant: "default",
  super_admin: "secondary",
}

export function UsersTab({ profiles }: UsersTabProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredProfiles = profiles.filter((profile) => profile.email.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Gestion des Utilisateurs</CardTitle>
            <CardDescription>Consultez tous les utilisateurs de la plateforme</CardDescription>
          </div>
        </div>
        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Rechercher par email..."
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
              <TableHead>Email</TableHead>
              <TableHead>Rôle</TableHead>
              <TableHead>Date d'inscription</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProfiles.map((profile) => (
              <TableRow key={profile.id}>
                <TableCell className="font-medium">{profile.email}</TableCell>
                <TableCell>
                  <Badge variant={roleColors[profile.role] || "default"}>
                    {roleLabels[profile.role] || profile.role}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {new Date(profile.created_at).toLocaleDateString("fr-FR")}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {filteredProfiles.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">Aucun utilisateur trouvé</div>
        )}
      </CardContent>
    </Card>
  )
}
