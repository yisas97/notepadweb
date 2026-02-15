import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Grid3x3, List, X } from "lucide-react"
import { cn } from "@/lib/utils"

export function FilterPanel({ 
  allTags,
  selectedTags,
  onToggleTag,
  onClearFilters,
  sortBy,
  onSortByChange,
  viewMode,
  onViewModeChange
}) {
  return (
    <div className="space-y-4 p-4 border-b">
      {/* View Mode Toggle */}
      <div className="flex items-center justify-between">
        <Tabs value={viewMode} onValueChange={onViewModeChange}>
          <TabsList>
            <TabsTrigger value="grid">
              <Grid3x3 className="h-4 w-4" />
            </TabsTrigger>
            <TabsTrigger value="list">
              <List className="h-4 w-4" />
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Sort Select */}
        <Select value={sortBy} onValueChange={onSortByChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Ordenar por" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="updatedAt">Última modificación</SelectItem>
            <SelectItem value="createdAt">Fecha de creación</SelectItem>
            <SelectItem value="title">Título</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tags Filter */}
      {allTags.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Filtrar por etiquetas:</span>
            {selectedTags.length > 0 && (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={onClearFilters}
                className="h-6 text-xs"
              >
                <X className="h-3 w-3 mr-1" />
                Limpiar
              </Button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => {
              const isSelected = selectedTags.includes(tag)
              return (
                <Badge
                  key={tag}
                  variant={isSelected ? "default" : "outline"}
                  className={cn(
                    "cursor-pointer transition-colors",
                    isSelected && "bg-primary text-primary-foreground"
                  )}
                  onClick={() => onToggleTag(tag)}
                >
                  {tag}
                </Badge>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
