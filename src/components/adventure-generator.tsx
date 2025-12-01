'use client';

import {zodResolver} from '@hookform/resolvers/zod';
import {Dices, ScrollText} from 'lucide-react';
import {useRouter} from 'next/navigation';
import {useEffect, useState} from 'react';
import {useForm} from 'react-hook-form';
import {toast} from 'react-toastify';
import {z} from 'zod';

import {handleSuggestAdventures} from '@/app/actions';
import {Button} from '@/components/button';
import {Card, CardContent} from '@/components/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/form';
import {Textarea} from '@/components/textarea';

import {AdventureLoading} from './adventure-loading';
import {Skeleton} from './skeleton';

const adventureFormSchema = z.object({
  prompt: z.string().min(10, {
    message: 'Please describe the adventure in at least 10 characters.',
  }),
});

type AdventureFormValues = z.infer<typeof adventureFormSchema>;

/**
 * The main component for generating adventures.
 * It includes a form for user input, handles the API request,
 * and displays loading states and suggestions.
 */
export function AdventureGenerator() {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(true);
  const router = useRouter();

  const form = useForm<AdventureFormValues>({
    resolver: zodResolver(adventureFormSchema),
    defaultValues: {
      prompt: '',
    },
  });

  useEffect(() => {
    const fetchSuggestions = async () => {
      setLoadingSuggestions(true);
      const response = await handleSuggestAdventures();
      if (response.data?.suggestions) {
        setSuggestions(response.data.suggestions);
      } else if (response.error) {
        toast.error(`Could not load suggestions: ${response.error}`);
      }
      setLoadingSuggestions(false);
    };

    void fetchSuggestions();
  }, []);

  const onSubmit = async (values: AdventureFormValues) => {
    setLoading(true);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({prompt: values.prompt}),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'An unknown error occurred.');
      }

      const {taskId} = await response.json();

      if (taskId) {
        router.push(`/adventure/${taskId}`);
      } else {
        throw new Error('Missing taskId in result');
      }
    } catch (e) {
      const errorMessage =
        e instanceof Error ? e.message : 'An unexpected error occurred.';
      toast.error(`Error Weaving Adventure: ${errorMessage}`);
      setLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    form.setValue('prompt', suggestion);
  };

  if (loading) {
    return <AdventureLoading message="Dispatching the research agent..." />;
  }

  return (
    <div className="space-y-8">
      <Card className="border-none bg-transparent shadow-none">
        <CardContent className="p-0">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="prompt"
                render={({field}) => (
                  <FormItem>
                    <FormControl>
                      <Textarea
                        placeholder="Describe the adventure you seek..."
                        className="min-h-[150px] border-accent/60 bg-card font-body text-base focus-visible:ring-primary"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-center pt-4">
                <Button
                  type="submit"
                  size="lg"
                  className="bg-primary font-bold text-primary-foreground shadow-md shadow-primary/30 transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/50 hover:brightness-110"
                >
                  <ScrollText className="mr-2" />
                  <span>Generate Adventure</span>
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h3 className="flex items-center justify-center gap-2 text-center font-headline text-lg text-muted-foreground">
          <Dices className="text-secondary" />
          Need inspiration? Try one of these:
        </h3>
        {loadingSuggestions ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {suggestions.map((suggestion, index) => (
              <Button
                key={index}
                variant="outline"
                className="h-auto whitespace-normal border-accent/60 py-3 text-left font-body text-muted-foreground hover:border-accent hover:bg-accent/10 hover:text-foreground"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                {suggestion}
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
