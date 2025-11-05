'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  generateShoppingList,
} from '@/ai/flows/smart-shopping-list-from-meal';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ListChecks, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  meal: z.string().min(3, {
    message: 'Please enter a meal name with at least 3 characters.',
  }),
});

export default function ShoppingListPage() {
  const [ingredients, setIngredients] = useState<string[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      meal: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setIngredients(null);
    try {
      const result = await generateShoppingList(values.meal);
      if (result.ingredients && result.ingredients.length > 0) {
        setIngredients(result.ingredients);
      } else {
        toast({
            variant: "destructive",
            title: "No ingredients found",
            description: "The AI couldn't generate a list for that meal. Please try another.",
        });
      }
    } catch (error) {
      console.error('Error generating shopping list:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to generate shopping list. Please check your API key and try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Smart Shopping List</h1>
        <p className="mt-2 text-muted-foreground">
          Enter a meal you want to cook, and let AI generate your shopping list.
        </p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="meal"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      What meal are you preparing?
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., 'Spaghetti Carbonara' or 'Chicken Tikka Masala'"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                <Wand2 className="mr-2 h-4 w-4" />
                {isLoading ? 'Generating...' : 'Generate List'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {(isLoading || ingredients) && (
        <Card>
            <CardContent className="pt-6">
                <div className="space-y-4">
                <h2 className="flex items-center text-2xl font-semibold tracking-tight">
                    <ListChecks className="mr-2 h-6 w-6" />
                    Your Shopping List
                </h2>
                <div className="space-y-3">
                    {isLoading
                    ? Array.from({ length: 8 }).map((_, index) => (
                        <div key={index} className="flex items-center space-x-3">
                            <Skeleton className="h-5 w-5 rounded" />
                            <Skeleton className="h-5 w-48" />
                        </div>
                        ))
                    : ingredients?.map((item, index) => (
                        <div key={index} className="flex items-center space-x-3 rounded-md p-2 transition-colors hover:bg-accent/50">
                            <Checkbox id={`item-${index}`} />
                            <Label htmlFor={`item-${index}`} className="flex-1 cursor-pointer text-base">
                                {item}
                            </Label>
                        </div>
                    ))}
                </div>
                </div>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
