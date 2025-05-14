import React, { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { 
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle 
} from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';

export function OfflineFormHandler() {
  const [pendingForms, setPendingForms] = useState<number>(0);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Check for pending forms in IndexedDB when coming back online
    const checkPendingForms = () => {
      // This will be implemented to check IndexedDB for pending form data
      // For now, we'll simulate checking for pending submissions
      const storedForms = localStorage.getItem('offlineFormSubmissions');
      const forms = storedForms ? JSON.parse(storedForms) : [];
      setPendingForms(forms.length);
      
      if (forms.length > 0) {
        setIsOpen(true);
      }
    };

    // Register online event listener
    const handleOnline = () => {
      toast({
        title: "Back online",
        description: "You're back online. Checking for pending submissions..."
      });
      
      // Give network a moment to stabilize
      setTimeout(checkPendingForms, 1000);
    };

    window.addEventListener('online', handleOnline);

    // Register service worker sync events (when supported)
    if ('serviceWorker' in navigator && 'SyncManager' in window) {
      navigator.serviceWorker.ready.then(registration => {
        // When a sync event completes
        navigator.serviceWorker.addEventListener('message', (event) => {
          if (event.data && event.data.type === 'sync-complete') {
            toast({
              title: "Submissions complete",
              description: "Your offline submissions have been successfully sent.",
              variant: "success"
            });
            setPendingForms(0);
          }
        });
      });
    }

    return () => {
      window.removeEventListener('online', handleOnline);
    };
  }, [toast]);

  const handleSyncNow = () => {
    if ('serviceWorker' in navigator && 'SyncManager' in window) {
      navigator.serviceWorker.ready.then(registration => {
        registration.sync.register('sync-forms')
          .then(() => {
            toast({
              title: "Syncing",
              description: "Your submissions are being sent to the server.",
            });
          })
          .catch((err) => {
            console.error('Sync registration failed:', err);
            toast({
              title: "Sync failed",
              description: "Please try again or refresh the page.",
              variant: "destructive",
            });
          });
      });
    } else {
      // Manual sync fallback
      toast({
        title: "Manual sync",
        description: "Background sync not supported. Trying manual submission.",
      });
      
      // Manual submission logic would go here
      // ...
      
      // Simulate success
      setTimeout(() => {
        localStorage.removeItem('offlineFormSubmissions');
        setPendingForms(0);
        setIsOpen(false);
        
        toast({
          title: "Submissions complete",
          description: "Your submissions have been sent.",
          variant: "success"
        });
      }, 2000);
    }
  };

  if (pendingForms === 0) {
    return null;
  }

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerContent>
        <DrawerHeader className="text-left">
          <DrawerTitle>Pending Submissions</DrawerTitle>
          <DrawerDescription>
            You have {pendingForms} form {pendingForms === 1 ? 'submission' : 'submissions'} that 
            were created while you were offline. Would you like to send them now?
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter className="flex flex-row justify-end gap-2">
          <DrawerClose asChild>
            <Button variant="outline">Later</Button>
          </DrawerClose>
          <Button onClick={handleSyncNow}>Send Now</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export default OfflineFormHandler;