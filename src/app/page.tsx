'use client';

import { menu } from '@/lib/menu-data';
import { MenuCategory } from '@/components/MenuCategory';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Home() {
  const categories = Object.keys(menu) as (keyof typeof menu)[];

  return (
    <div className="flex flex-col items-center">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Our Menu
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Handcrafted with tradition and the finest ingredients.
        </p>
      </header>

      <Tabs defaultValue={categories[0]} className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-6 h-auto mb-8">
          {categories.map((category) => (
            <TabsTrigger key={category} value={category} className="capitalize py-2">
              {category.replace(/_/g, ' ')}
            </TabsTrigger>
          ))}
        </TabsList>
        {categories.map((category) => (
          <TabsContent key={category} value={category}>
            <MenuCategory
              title={menu[category].title}
              description={menu[category].description}
              icon={menu[category].icon}
              items={menu[category].items}
            />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
