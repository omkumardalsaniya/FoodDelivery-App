import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Category } from "@shared/schema";

interface CategoryFilterProps {
  onCategorySelect: (slug: string) => void;
  selectedCategory: string | null;
}

export default function CategoryFilter({ onCategorySelect, selectedCategory }: CategoryFilterProps) {
  const { data: categories, isLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  if (isLoading) {
    return (
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-food-dark mb-8">Available items....</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="p-4 text-center">
                <Skeleton className="w-16 h-16 mx-auto rounded-lg mb-2" />
                <Skeleton className="h-4 w-12 mx-auto" />
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="categories" className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-2xl font-bold text-food-dark mb-8">Browse by Category</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories?.map((category) => (
            <Card 
              key={category.id}
              className={`category-card p-4 text-center cursor-pointer transition-all duration-300 hover:shadow-lg ${
                selectedCategory === category.slug 
                  ? 'ring-2 ring-primary bg-primary/5' 
                  : 'hover:bg-food-light'
              }`}
              onClick={() => onCategorySelect(category.slug)}
            >
              <img 
                src={category.image} 
                alt={`${category.name} category`}
                className="w-16 h-16 mx-auto rounded-lg mb-2 object-cover"
              />
              <span className="text-sm font-medium text-food-dark">
                {category.name}
              </span>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
