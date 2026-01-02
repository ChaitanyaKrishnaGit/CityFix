"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader, Mic, Search, Sparkles, X } from "lucide-react";
import { getAiSearchResponse } from "@/app/actions";
import { Card, CardContent } from "../ui/card";
import { useToast } from "@/hooks/use-toast";

export default function AiSearchBar() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSearch = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setAiResponse(null);
    const result = await getAiSearchResponse({ query });
    setIsLoading(false);

    if (result.success && result.data) {
      setAiResponse(result.data.response);
    } else {
      toast({
        variant: "destructive",
        title: "AI Search Failed",
        description: result.error,
      });
    }
  };

  const clearSearch = () => {
    setQuery("");
    setAiResponse(null);
  }

  return (
    <div>
      <form onSubmit={handleSearch} className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Ask AI anything about home repairs..."
          className="w-full rounded-full bg-card py-6 pl-10 pr-24 text-base"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <Button type="button" size="icon" variant="ghost" className="rounded-full">
                <Mic className="h-5 w-5" />
                <span className="sr-only">Voice Search</span>
            </Button>
            <Button type="submit" size="icon" className="rounded-full" disabled={isLoading}>
                {isLoading ? <Loader className="animate-spin" /> : <Sparkles />}
                <span className="sr-only">AI Search</span>
            </Button>
        </div>
      </form>

      {aiResponse && (
        <Card className="mt-4">
          <CardContent className="p-4">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-headline text-lg font-semibold flex items-center mb-2">
                    <Sparkles className="w-5 h-5 mr-2 text-primary" />
                    AI Response
                </h3>
                <p className="text-muted-foreground">{aiResponse}</p>
              </div>
               <Button variant="ghost" size="icon" onClick={clearSearch} className="ml-4">
                  <X className="w-5 h-5" />
                  <span className="sr-only">Close</span>
               </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
