'use client';
import Image from "next/image";
import { notFound } from "next/navigation";
import { services, technicians as allTechnicians } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileUp, Star, Video } from "lucide-react";
import { TechnicianCard } from "@/components/app/technician-card";
import { useState, useRef, useEffect, use } from 'react';
import AnalyzeIssueDialog from "@/components/app/analyze-issue-dialog";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const [isAnalyzeDialogOpen, setIsAnalyzeDialogOpen] = useState(false);
  const resolvedParams = use(Promise.resolve(params));
  const service = services.find((s) => s.id === resolvedParams.slug);

  if (!service) {
    notFound();
  }

  const image = PlaceHolderImages.find((img) => img.id === service.id);
  const technicians = allTechnicians.filter(
    (t) => t.specialty === service.name
  );
  
  const [isLiveStreamDialogOpen, setIsLiveStreamDialogOpen] = useState(false);

  return (
    <>
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card className="overflow-hidden mb-8">
              {image && (
                <div className="relative h-64 w-full">
                  <Image
                    src={image.imageUrl}
                    alt={service.name}
                    fill
                    className="object-cover"
                    data-ai-hint={image.imageHint}
                  />
                </div>
              )}
              <div className="p-6">
                <h1 className="font-headline text-4xl font-bold tracking-tight mb-2">
                  {service.name}
                </h1>
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <span>{service.rating} average rating</span>
                </div>
                <p className="text-lg text-muted-foreground">
                  {service.description}
                </p>
              </div>
            </Card>

            <div>
              <h2 className="font-headline text-2xl font-semibold mb-4">
                Available Technicians
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {technicians.length > 0 ? (
                  technicians.map((tech) => (
                    <TechnicianCard key={tech.id} technician={tech} />
                  ))
                ) : (
                  <p className="text-muted-foreground col-span-full">
                    No technicians found for this service.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-headline text-xl font-semibold mb-2">
                    Get an Instant Quote
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Have an issue? Upload a photo or describe it for an
                    AI-powered instant cost estimate.
                  </p>
                  <Button
                    className="w-full"
                    size="lg"
                    onClick={() => setIsAnalyzeDialogOpen(true)}
                  >
                    <FileUp className="mr-2 h-4 w-4" />
                    Analyze Repair Issue
                  </Button>
                </div>
                <div>
                  <h3 className="font-headline text-xl font-semibold mb-2">
                    Live Video Consultation
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Get expert help instantly through a live video call with a
                    technician.
                  </p>
                  <Button
                    className="w-full"
                    size="lg"
                    variant="outline"
                    onClick={() => setIsLiveStreamDialogOpen(true)}
                  >
                    <Video className="mr-2 h-4 w-4" />
                    Start Video Call
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
      <AnalyzeIssueDialog
        isOpen={isAnalyzeDialogOpen}
        onOpenChange={setIsAnalyzeDialogOpen}
      />
      <LiveStreamDialog 
        isOpen={isLiveStreamDialogOpen}
        onOpenChange={setIsLiveStreamDialogOpen}
      />
    </>
  );
}

function LiveStreamDialog({ isOpen, onOpenChange }: { isOpen: boolean, onOpenChange: (isOpen: boolean) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      const getCameraPermission = async () => {
        try {
          if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
             setHasCameraPermission(false);
             toast({
                variant: 'destructive',
                title: 'Camera Not Supported',
                description: 'Your browser does not support camera access.',
             });
             return;
          }
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          setHasCameraPermission(true);

          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (error) {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
          toast({
            variant: 'destructive',
            title: 'Camera Access Denied',
            description:
              'Please enable camera permissions in your browser settings to use this app.',
          });
        }
      };

      getCameraPermission();
      
      return () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
      }
    }
  }, [isOpen, toast]);

  return (
    <AnalyzeIssueDialog isOpen={isOpen} onOpenChange={onOpenChange}>
        <div className='flex flex-col items-center justify-center p-6'>
            <video ref={videoRef} className="w-full aspect-video rounded-md bg-muted" autoPlay muted />
            {!hasCameraPermission && (
                 <Alert variant="destructive" className="mt-4">
                    <AlertTitle>Camera Access Required</AlertTitle>
                    <AlertDescription>
                        Please allow camera access to use this feature.
                    </AlertDescription>
                </Alert>
            )}
        </div>
    </AnalyzeIssueDialog>
  );
}
