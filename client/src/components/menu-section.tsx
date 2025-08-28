import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus } from "lucide-react";
import type { MenuItem } from "@shared/schema";

const categories = [
  { id: 'burgers', name: 'Gourmet Burgers', icon: '🍔' },
  { id: 'sides', name: 'Sides & Appetizers', icon: '🍟' },
  { id: 'beverages', name: 'Beverages', icon: '🥤' }
];

export default function MenuSection() {
  const { data: allItems, isLoading } = useQuery<MenuItem[]>({
    queryKey: ['/api/menu'],
  });

  const getItemsByCategory = (category: string) => {
    return allItems?.filter(item => item.category === category && item.featured === 0) || [];
  };

  if (isLoading) {
    return (
      <section id="menu" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Skeleton className="h-12 w-80 mx-auto mb-4" />
            <Skeleton className="h-6 w-2/3 mx-auto" />
          </div>
          {categories.map((category) => (
            <div key={category.id} className="mb-16 max-w-6xl mx-auto">
              <Skeleton className="h-8 w-64 mx-auto mb-8" />
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="overflow-hidden">
                    <Skeleton className="w-full h-48" />
                    <CardContent className="p-4">
                      <Skeleton className="h-5 w-3/4 mb-2" />
                      <Skeleton className="h-4 w-full mb-3" />
                      <div className="flex justify-between items-center">
                        <Skeleton className="h-5 w-16" />
                        <Skeleton className="h-6 w-6" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="menu" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Complete Menu</h2>
          <p className="text-xl text-muted-foreground">
            From classic burgers to gourmet creations and perfect sides
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {categories.map((category) => {
            const items = getItemsByCategory(category.id);
            
            return (
              <div key={category.id} className="mb-16">
                <h3 className="text-3xl font-bold mb-8 text-center">
                  {category.icon} {category.name}
                </h3>
                
                {category.id === 'beverages' ? (
                  <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {items.map((item) => (
                      <Card key={item.id} className="bg-card rounded-lg shadow-md p-4 text-center menu-item">
                        <div className="text-3xl text-accent mb-2">🥤</div>
                        <h4 className="font-semibold mb-2">{item.name}</h4>
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-primary">${item.price}</span>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            className="text-primary hover:text-red-700"
                            data-testid={`button-add-${item.id}`}
                          >
                            <Plus className="h-5 w-5" />
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((item) => (
                      <Card key={item.id} className="bg-card rounded-lg shadow-md overflow-hidden menu-item">
                        <img 
                          src={item.imageUrl} 
                          alt={item.name} 
                          className="w-full h-48 object-cover"
                        />
                        <CardContent className="p-4">
                          <h4 className="text-lg font-semibold mb-2">{item.name}</h4>
                          <p className="text-sm text-muted-foreground mb-3">
                            {item.description}
                          </p>
                          <div className="flex justify-between items-center">
                            <span className="text-lg font-bold text-primary">${item.price}</span>
                            <Button 
                              variant="ghost" 
                              size="icon"
                              className="text-primary hover:text-red-700"
                              data-testid={`button-add-${item.id}`}
                            >
                              <Plus className="h-5 w-5" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
