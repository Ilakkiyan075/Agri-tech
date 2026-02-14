import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { CropCategory, CATEGORY_LABELS } from "@/lib/data/cropCategories";
import { Filter } from "lucide-react";

interface CropCategoryFilterProps {
    selectedCategory: CropCategory;
    onCategoryChange: (category: CropCategory) => void;
}

export function CropCategoryFilter({ selectedCategory, onCategoryChange }: CropCategoryFilterProps) {
    return (
        <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <Label htmlFor="category-filter" className="text-sm font-medium">
                    Category:
                </Label>
            </div>
            <Select value={selectedCategory} onValueChange={(value) => onCategoryChange(value as CropCategory)}>
                <SelectTrigger id="category-filter" className="w-[200px]">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                        <SelectItem key={key} value={key}>
                            {label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}
