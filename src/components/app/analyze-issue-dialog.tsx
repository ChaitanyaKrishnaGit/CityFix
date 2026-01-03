'use client';

import { useState, useRef, type ReactNode } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { analyzeRepairIssueAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { IndianRupee, Loader, Sparkles, Wand, Wrench } from 'lucide-react';
import { Card, CardContent } from '../ui/card';

interface AnalyzeIssueDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  children?: ReactNode;
}

export default function AnalyzeIssueDialog({
  isOpen,
  onOpenChange,
  children,
}: AnalyzeIssueDialogProps) {
  const [photo, setPhoto] = useState<File | null>(null);
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{
    costEstimate: string;
    spareParts: string[];
  } | null>(null);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setPhoto(event.target.files[0]);
    }
  };

  const fileToDataUri = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async () => {
    if (!photo && !description) {
      toast({
        variant: 'destructive',
        title: 'Input Required',
        description: 'Please provide a photo or a description of the issue.',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    let photoDataUri: string | undefined;
    if (photo) {
      photoDataUri = await fileToDataUri(photo);
    }

    const response = await analyzeRepairIssueAction({
      photoDataUri,
      voiceDescription: description, // Using description as voice description for now
    });

    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: response.error,
      });
    }
  };

  const resetState = () => {
    setPhoto(null);
    setDescription('');
    setResult(null);
    setIsLoading(false);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };
  
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      resetState();
    }
    onOpenChange(open);
  }

  if (children) {
    return (
       <Dialog open={isOpen} onOpenChange={onOpenChange}>
        <DialogContent>
           <DialogHeader>
          <DialogTitle className="font-headline flex items-center gap-2">
            <Wand className="w-6 h-6 text-primary" />
            Live Video Consultation
          </DialogTitle>
          <DialogDescription>
            Show the technician the issue live.
          </DialogDescription>
        </DialogHeader>
          {children}
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-headline flex items-center gap-2">
            <Wand className="w-6 h-6 text-primary" />
            Analyze Repair Issue
          </DialogTitle>
          <DialogDescription>
            Upload a photo or describe the problem to get an AI-powered cost
            estimate and spare parts list.
          </DialogDescription>
        </DialogHeader>

        {!result && (
          <div className="py-4 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="photo">Photo of the Issue</Label>
              <Input
                id="photo"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                ref={fileInputRef}
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Or Describe the Issue</Label>
              <Textarea
                id="description"
                placeholder="e.g., 'My kitchen faucet is dripping constantly and there is rust around the base.'"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>
        )}

        {isLoading && (
            <div className="flex items-center justify-center py-10">
                <Loader className="w-8 h-8 animate-spin text-primary" />
                <p className="ml-4 text-muted-foreground">AI is analyzing the issue...</p>
            </div>
        )}

        {result && (
            <div className="py-4">
                <h3 className="font-headline text-lg font-semibold flex items-center mb-2">
                    <Sparkles className="w-5 h-5 mr-2 text-primary" />
                    AI Analysis Result
                </h3>
                <Card>
                    <CardContent className="p-4 space-y-4">
                         <div>
                            <h4 className="font-semibold flex items-center text-sm mb-1">
                                <IndianRupee className="w-4 h-4 mr-1" />
                                Estimated Cost
                            </h4>
                            <p className="text-2xl font-bold text-primary">{result.costEstimate}</p>
                         </div>
                         <div>
                            <h4 className="font-semibold flex items-center text-sm mb-2">
                                <Wrench className="w-4 h-4 mr-1" />
                                Required Spare Parts
                            </h4>
                            {result.spareParts.length > 0 ? (
                                <ul className="list-disc list-inside bg-secondary text-secondary-foreground rounded-md p-3 text-sm">
                                    {result.spareParts.map((part, index) => (
                                        <li key={index}>{part}</li>
                                    ))}
                                </ul>
                            ): (
                                <p className="text-sm text-muted-foreground">No specific spare parts identified.</p>
                            )}
                         </div>
                    </CardContent>
                </Card>
            </div>
        )}


        <DialogFooter>
          {result ? (
             <Button onClick={resetState}>Analyze Another Issue</Button>
          ): (
            <>
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Get AI Estimate
                </>
              )}
            </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
