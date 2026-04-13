import { AppLayout } from "@/components/layout/app-layout";
<<<<<<< HEAD
import {
  useGetCategories,
  getGetCategoriesQueryKey,
} from "@workspace/api-client-react";
import { Package, Stethoscope, FlaskConical, Scissors, Utensils, SprayCan } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const iconMap: Record<number, any> = {
  2: Package,
  3: Stethoscope,
  4: FlaskConical,
  5: Scissors,
  6: Utensils,
  7: SprayCan,
};

export default function Categories() {
  const { data: categories, isLoading } = useGetCategories({
    query: { queryKey: getGetCategoriesQueryKey() },
  });

  const navigate = (id: number) => {
    window.history.pushState({}, "", `/products?categoryId=${id}`);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-6">All Categories</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {isLoading ? (
            Array(8).fill(0).map((_, i) => (
              <Skeleton key={i} className="h-32 w-full" />
            ))
          ) : (
            categories?.map((category) => {
              const Icon = iconMap[category.id] || Package;

              return (
                <div
                  key={category.id}
                  onClick={() => navigate(category.id)}
                  className="cursor-pointer p-5 border rounded-xl text-center hover:shadow-lg transition group"
                >
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center group-hover:scale-110 transition">
                    {category.imageUrl ? (
                     <img
  src={category.imageUrl ?? ""}
  alt={category.name}
  className="w-full h-full object-cover rounded-full"
/>
                    ) : (
                      <Icon className="w-10 h-10 text-green-600" />
                    )}
                  </div>

                  <h3 className="font-semibold text-lg group-hover:text-green-600">
                    {category.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {category.productCount} products
                  </p>
                </div>
              );
            })
=======
import { useGetCategories, getGetCategoriesQueryKey } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Package } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Categories() {
  const { data: categories, isLoading } = useGetCategories({
    query: { queryKey: getGetCategoriesQueryKey() }
  });

  return (
    <AppLayout>
      <div className="bg-muted/30 py-8 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">All Categories</h1>
          <p className="text-muted-foreground mt-2">Browse our complete institutional supply catalog</p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {isLoading ? (
            Array(8).fill(0).map((_, i) => (
              <div key={i} className="flex flex-col gap-4">
                <Skeleton className="aspect-square rounded-xl" />
                <Skeleton className="h-5 w-3/4 mx-auto" />
                <Skeleton className="h-4 w-1/2 mx-auto" />
              </div>
            ))
          ) : (
            categories?.map((category) => (
              <Link key={category.id} href={`/categories/${category.id}`} className="group block">
                <div className="bg-card rounded-xl p-6 text-center border border-border group-hover:border-primary/30 group-hover:shadow-md transition-all h-full flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform overflow-hidden relative">
                    {category.imageUrl ? (
                      <img src={category.imageUrl} alt={category.name} className="w-full h-full object-cover" />
                    ) : (
                      <Package className="w-10 h-10 text-primary/60" />
                    )}
                  </div>
                  <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                    {category.description || `${category.productCount} products`}
                  </p>
                </div>
              </Link>
            ))
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
          )}
        </div>
      </div>
    </AppLayout>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
