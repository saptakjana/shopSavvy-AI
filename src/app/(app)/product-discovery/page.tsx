'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  personalizedProductRecommendations,
  PersonalizedProductRecommendationsInput,
} from '@/ai/flows/personalized-product-recommendations';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Wand2 } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  description: z.string().min(10, {
    message: 'Please describe your desired item in at least 10 characters.',
  }),
});

export default function ProductDiscoveryPage() {
  const [recommendations, setRecommendations] = useState<string[] | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: '',
    },
  });

  async function onSubmit(values: PersonalizedProductRecommendationsInput) {
    setIsLoading(true);
    setRecommendations(null);
    try {
      const result = await personalizedProductRecommendations(values);
      if (result.recommendations && result.recommendations.length > 0) {
        setRecommendations(result.recommendations);
      } else {
        toast({
            variant: "destructive",
            title: "No recommendations found",
            description: "The AI couldn't find any recommendations for your query. Try being more specific.",
        });
      }
    } catch (error) {
      console.error('Error getting recommendations:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description:
          'Failed to get recommendations. Please check your API key and try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          AI Product Discovery
        </h1>
        <p className="mt-2 text-muted-foreground">
          Describe what you're looking for, and let our AI find the perfect
          items for you.
        </p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      What are you looking for?
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'summer outfits for a beach vacation' or 'gifts for new parents'"
                        className="min-h-[100px] resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                <Wand2 className="mr-2 h-4 w-4" />
                {isLoading ? 'Searching...' : 'Find Products'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {(isLoading || recommendations) && (
        <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">Recommendations</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {isLoading
                ? Array.from({ length: 6 }).map((_, index) => (
                    <Card key={index}>
                        <CardHeader>
                            <Skeleton className="h-40 w-full rounded-md" />
                        </CardHeader>
                        <CardContent>
                            <Skeleton className="h-6 w-3/4" />
                        </CardContent>
                    </Card>
                ))
                : recommendations?.map((item, index) => {
                    const placeholder = PlaceHolderImages[index % PlaceHolderImages.length];
                    return (
                        <Card key={index} className="overflow-hidden transition-all hover:shadow-lg">
                            <CardHeader className="p-0">
                                <div className="aspect-square w-full overflow-hidden">
                                    <Image
                                        src={placeholder.imageUrl}
                                        alt={item}
                                        width={600}
                                        height={600}
                                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                                        data-ai-hint={placeholder.imageHint}
                                    />
                                </div>
                            </CardHeader>
                            <CardContent className="p-4">
                               <p className="font-medium">{item}</p>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </div>
      )}
    </div>
  );
}
