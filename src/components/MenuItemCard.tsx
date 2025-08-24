'use client';

import Image from 'next/image';
import type { MenuItem } from '@/types';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { useOrder } from '@/hooks/useOrder';
import { PlusCircle } from 'lucide-react';

interface MenuItemCardProps {
  item: MenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const { addToCart } = useOrder();

  return (
    <Card className="flex flex-col overflow-hidden h-full transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative aspect-[4/3] w-full">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint={item.dataAiHint}
          />
        </div>
      </CardHeader>
      <div className="p-4 flex flex-col flex-grow">
        <CardTitle className="font-headline text-xl mb-2">{item.name}</CardTitle>
        <CardDescription className="text-base text-muted-foreground flex-grow">{item.description}</CardDescription>
      </div>
      <CardFooter className="flex justify-between items-center pt-4">
        <p className="text-lg font-bold text-primary">${item.price.toFixed(2)}</p>
        <Button onClick={() => addToCart(item)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add to Order
        </Button>
      </CardFooter>
    </Card>
  );
}
