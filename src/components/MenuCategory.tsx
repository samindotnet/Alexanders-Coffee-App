import type { MenuItem } from '@/types';
import { MenuItemCard } from './MenuItemCard';
import type { LucideIcon } from 'lucide-react';

interface MenuCategoryProps {
  title: string;
  description: string;
  icon: LucideIcon;
  items: MenuItem[];
}

export function MenuCategory({ title, description, icon: Icon, items }: MenuCategoryProps) {
  return (
    <section>
      <div className="flex items-center gap-4 mb-4">
        <Icon className="w-8 h-8 text-primary" />
        <div>
          <h2 className="text-3xl font-bold font-headline text-primary">{title}</h2>
          <p className="text-muted-foreground">{description}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
