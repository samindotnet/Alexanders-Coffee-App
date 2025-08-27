'use client';

import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, Timestamp } from 'firebase/firestore';
import type { Order, CartItem } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    const fetchOrders = async () => {
      if (user) {
        setLoading(true);
        // Query without ordering to avoid needing a composite index immediately.
        const q = query(
          collection(db, 'orders'),
          where('userId', '==', user.uid)
        );
        const querySnapshot = await getDocs(q);
        const fetchedOrders = querySnapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            ...data,
            createdAt: (data.createdAt as Timestamp).toDate(),
          } as Order;
        });

        // Sort on the client side
        fetchedOrders.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        
        setOrders(fetchedOrders);
        setLoading(false);
      }
    };

    if (user) {
      fetchOrders();
    }
  }, [user]);

  if (authLoading || loading) {
    return <OrdersSkeleton />;
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold font-headline text-primary">My Orders</h1>
      {orders.length > 0 ? (
        <div className="space-y-6">
          {orders.map((order) => (
            <Card key={order.id}>
              <CardHeader className="flex flex-row justify-between items-start">
                <div>
                  <CardTitle className="text-xl">Order #{order.id.substring(0, 7)}</CardTitle>
                  <CardDescription>
                    {order.createdAt.toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </CardDescription>
                </div>
                <Badge variant={order.status === 'completed' ? 'default' : 'secondary' } className="capitalize">
                    {order.status}
                </Badge>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {order.items.map((item: CartItem) => (
                    <li key={item.id} className="flex justify-between items-center text-sm">
                      <span>{item.name} <span className="text-muted-foreground">x {item.quantity}</span></span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="flex justify-end font-bold text-lg bg-muted/50 p-4">
                Total: ${order.total.toFixed(2)}
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <h2 className="text-xl font-semibold">No orders found</h2>
          <p className="text-muted-foreground mt-2">You haven't placed any orders yet.</p>
          <Button asChild className="mt-4">
            <Link href="/">Start Ordering</Link>
          </Button>
        </div>
      )}
    </div>
  );
}

function OrdersSkeleton() {
    return (
        <div className="space-y-8">
            <Skeleton className="h-10 w-1/3" />
            <div className="space-y-6">
                {[...Array(2)].map((_, i) => (
                    <Card key={i}>
                        <CardHeader className="flex flex-row justify-between items-start">
                            <div className="space-y-2">
                                <Skeleton className="h-6 w-48" />
                                <Skeleton className="h-4 w-32" />
                            </div>
                            <Skeleton className="h-6 w-20 rounded-full" />
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <Skeleton className="h-5 w-full" />
                            <Skeleton className="h-5 w-2/3" />
                        </CardContent>
                        <CardFooter className="flex justify-end bg-muted/50 p-4">
                            <Skeleton className="h-7 w-28" />
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    )
}
