import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Landmark, Scale, AlertCircle, Loader2, RefreshCw } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { fetchPolicies, getPolicyCategories, type Policy } from "@/lib/api/policyService";

export function PoliciesSection() {
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const loadPolicies = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchPolicies();
      setPolicies(data);
    } catch (err) {
      console.error('Failed to load policies:', err);
      setError('Failed to load policies. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPolicies();
  }, []);

  const categories = getPolicyCategories(policies);
  const filteredPolicies = selectedCategory
    ? policies.filter(policy => policy.category === selectedCategory)
    : policies;

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          {error}
          <Button 
            variant="outline" 
            size="sm" 
            className="mt-2"
            onClick={loadPolicies}
            disabled={loading}
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Retry'}
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Landmark className="h-5 w-5 text-green-600" />
            <CardTitle>Government Schemes</CardTitle>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={loadPolicies} 
            disabled={loading}
            className="h-8 w-8 p-0" 
            title="Refresh policies"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
          </Button>
        </div>
        
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            <Badge
              variant={!selectedCategory ? 'default' : 'outline'}
              className="cursor-pointer hover:bg-primary/10"
              onClick={() => setSelectedCategory(null)}
            >
              All
            </Badge>
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                className="cursor-pointer hover:bg-primary/10"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        )}
      </CardHeader>
      <CardContent className="flex-1">
        {loading ? (
          <div className="h-full flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : filteredPolicies.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-4">
            <Landmark className="h-10 w-10 text-muted-foreground mb-2" />
            <p className="text-muted-foreground">
              {selectedCategory 
                ? `No ${selectedCategory.toLowerCase()} policies found` 
                : 'No policies available'}
            </p>
            {selectedCategory && (
              <Button 
                variant="ghost" 
                size="sm" 
                className="mt-2"
                onClick={() => setSelectedCategory(null)}
              >
                Clear filters
              </Button>
            )}
          </div>
        ) : (
          <ScrollArea className="h-[300px] pr-4">
            <div className="space-y-4">
              {filteredPolicies.map((policy) => (
                <div key={policy.id} className="border-b pb-4 last:border-b-0 last:pb-0">
                  <div className="flex items-start justify-between">
                    <h4 className="font-medium">{policy.title}</h4>
                    {policy.category && (
                      <Badge variant="secondary" className="text-xs">
                        {policy.category}
                      </Badge>
                    )}
                  </div>
                  
                  <p className="text-sm text-muted-foreground mt-1">{policy.description}</p>
                  
                  <div className="mt-2">
                    <div className="flex items-start gap-2 text-sm">
                      <Scale className="h-4 w-4 mt-0.5 text-green-600 flex-shrink-0" />
                      <div>
                        <span className="font-medium">Eligibility: </span>
                        <span>{policy.eligibility}</span>
                      </div>
                    </div>
                  </div>

                  {policy.benefits && policy.benefits.length > 0 && (
                    <div className="mt-2">
                      <h5 className="text-sm font-medium">Benefits:</h5>
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 mt-1">
                        {policy.benefits.map((benefit, i) => (
                          <li key={i} className="leading-tight">{benefit}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <Button 
                    variant="link" 
                    size="sm" 
                    className="h-auto p-0 mt-2 text-green-600 hover:no-underline"
                    asChild
                  >
                    <a 
                      href={policy.applyLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1"
                    >
                      Learn more and apply
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="12" 
                        height="12" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        className="ml-0.5"
                      >
                        <path d="M7 7h10v10M7 17 17 7"/>
                      </svg>
                    </a>
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
