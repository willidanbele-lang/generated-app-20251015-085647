import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { useFilterStore } from "@/hooks/use-filter-store";
import { BRANDS, CATEGORIES, COLORS, PRODUCTS } from "@shared/mock-data";
import { Label } from "@/components/ui/label";
const MAX_PRICE = Math.ceil(Math.max(...PRODUCTS.map(p => p.price)));
export function FilterSidebar() {
  const {
    categories, setCategories,
    brands, setBrands,
    colors, setColors,
    priceRange, setPriceRange,
    resetFilters
  } = useFilterStore();
  const handleCheckedChange = (setter: (items: string[]) => void, currentItems: string[], item: string) => {
    const newItems = currentItems.includes(item)
      ? currentItems.filter(i => i !== item)
      : [...currentItems, item];
    setter(newItems);
  };
  return (
    <aside className="w-full lg:w-64 xl:w-72 space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Filters</h2>
        <Button variant="ghost" size="sm" onClick={resetFilters}>Reset</Button>
      </div>
      <Accordion type="multiple" defaultValue={['category', 'price', 'brand']} className="w-full">
        <AccordionItem value="category">
          <AccordionTrigger className="text-lg font-semibold">Category</AccordionTrigger>
          <AccordionContent className="space-y-3 pt-2">
            {CATEGORIES.map(category => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox
                  id={`cat-${category}`}
                  checked={categories.includes(category)}
                  onCheckedChange={() => handleCheckedChange(setCategories, categories, category)}
                />
                <label htmlFor={`cat-${category}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  {category}
                </label>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="price">
          <AccordionTrigger className="text-lg font-semibold">Price</AccordionTrigger>
          <AccordionContent className="pt-4">
            <Slider
              defaultValue={[0, MAX_PRICE]}
              max={MAX_PRICE}
              step={10}
              value={priceRange}
              onValueChange={(value) => setPriceRange(value as [number, number])}
            />
            <div className="flex justify-between text-sm text-muted-foreground mt-2">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="brand">
          <AccordionTrigger className="text-lg font-semibold">Brand</AccordionTrigger>
          <AccordionContent className="space-y-3 pt-2">
            {BRANDS.map(brand => (
              <div key={brand} className="flex items-center space-x-2">
                <Checkbox
                  id={`brand-${brand}`}
                  checked={brands.includes(brand)}
                  onCheckedChange={() => handleCheckedChange(setBrands, brands, brand)}
                />
                <label htmlFor={`brand-${brand}`} className="text-sm font-medium">
                  {brand}
                </label>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="color">
          <AccordionTrigger className="text-lg font-semibold">Color</AccordionTrigger>
          <AccordionContent className="flex flex-wrap gap-3 pt-4">
            {COLORS.map(color => (
              <button
                key={color.hex}
                onClick={() => handleCheckedChange(setColors, colors, color.hex)}
                className={`h-8 w-8 rounded-full border-2 transition-transform transform hover:scale-110 ${colors.includes(color.hex) ? 'ring-2 ring-offset-2 ring-blue-500' : 'border-muted'}`}
                style={{ backgroundColor: color.hex }}
                aria-label={color.name}
              />
            ))}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </aside>
  );
}