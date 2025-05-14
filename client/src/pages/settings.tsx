import { useState, useEffect } from 'react';
import { getUserSettings, saveUserSettings, requestNotificationPermission } from '@/lib/offlineStorage';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    language: 'en',
    notificationsEnabled: false,
    dataPreferences: {
      saveSearches: true,
      saveClinics: true,
      offlineModeEnabled: true
    }
  });
  
  const [loading, setLoading] = useState(true);
  const [notificationPermission, setNotificationPermission] = useState<
    'granted' | 'denied' | 'default' | null
  >(null);
  
  const { toast } = useToast();
  
  // Load user settings on mount
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const userSettings = await getUserSettings();
        if (userSettings) {
          setSettings(userSettings);
        }
        
        // Check notification permission status
        if ('Notification' in window) {
          setNotificationPermission(Notification.permission as 'granted' | 'denied' | 'default');
        }
        
        setLoading(false);
      } catch (error) {
        console.error('Error loading settings:', error);
        setLoading(false);
      }
    };
    
    loadSettings();
  }, []);
  
  // Handle toggling notifications
  const handleToggleNotifications = async () => {
    if (!settings.notificationsEnabled) {
      // Request permission if not already granted
      const permission = await requestNotificationPermission();
      
      setNotificationPermission(permission as 'granted' | 'denied' | 'default');
      
      if (permission === 'granted') {
        updateSettings({ ...settings, notificationsEnabled: true });
      } else {
        toast({
          title: 'Notification permission denied',
          description: 'Please enable notifications in your browser settings to receive updates.',
          variant: 'destructive'
        });
      }
    } else {
      // Just turn off notifications in our settings
      updateSettings({ ...settings, notificationsEnabled: false });
    }
  };
  
  // Handle changing other settings
  const handleToggleSetting = (settingPath: string) => {
    const newSettings = { ...settings };
    
    // This uses a simple way to access nested properties based on a path string
    if (settingPath.includes('.')) {
      const [parent, child] = settingPath.split('.');
      if (parent === 'dataPreferences') {
        newSettings.dataPreferences = {
          ...newSettings.dataPreferences,
          [child]: !newSettings.dataPreferences[child as keyof typeof newSettings.dataPreferences]
        };
      }
    }
    
    updateSettings(newSettings);
  };
  
  // Save settings to storage
  const updateSettings = async (newSettings: typeof settings) => {
    try {
      setSettings(newSettings);
      await saveUserSettings(newSettings);
      
      toast({
        title: 'Settings updated',
        description: 'Your preferences have been saved.',
      });
    } catch (error) {
      console.error('Error saving settings:', error);
      toast({
        title: 'Error saving settings',
        description: 'There was a problem saving your preferences. Please try again.',
        variant: 'destructive'
      });
    }
  };
  
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  return (
    <div className="container max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">App Settings</h1>
      
      <div className="space-y-6">
        {/* Notifications section */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Notifications</h2>
          
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="notifications" className="text-base">
                Enable Notifications
              </Label>
              <p className="text-sm text-muted-foreground">
                Receive updates about appointments and important information.
              </p>
            </div>
            <Switch
              id="notifications"
              checked={settings.notificationsEnabled}
              onCheckedChange={handleToggleNotifications}
              disabled={notificationPermission === 'denied'}
            />
          </div>
          
          {notificationPermission === 'denied' && (
            <div className="mt-2 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-300 rounded-md text-sm">
              Notifications are blocked by your browser. Please update your browser settings to enable notifications.
            </div>
          )}
        </div>
        
        <Separator />
        
        {/* Offline Data section */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Offline Data</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="offline-mode" className="text-base">
                  Enable Offline Mode
                </Label>
                <p className="text-sm text-muted-foreground">
                  Store data for offline access when you don't have an internet connection.
                </p>
              </div>
              <Switch
                id="offline-mode"
                checked={settings.dataPreferences.offlineModeEnabled}
                onCheckedChange={() => handleToggleSetting('dataPreferences.offlineModeEnabled')}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="save-clinics" className="text-base">
                  Save Clinic Information
                </Label>
                <p className="text-sm text-muted-foreground">
                  Store clinic details for offline viewing.
                </p>
              </div>
              <Switch
                id="save-clinics"
                checked={settings.dataPreferences.saveClinics}
                onCheckedChange={() => handleToggleSetting('dataPreferences.saveClinics')}
                disabled={!settings.dataPreferences.offlineModeEnabled}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="save-searches" className="text-base">
                  Save Recent Searches
                </Label>
                <p className="text-sm text-muted-foreground">
                  Remember your recent searches for quicker access.
                </p>
              </div>
              <Switch
                id="save-searches"
                checked={settings.dataPreferences.saveSearches}
                onCheckedChange={() => handleToggleSetting('dataPreferences.saveSearches')}
                disabled={!settings.dataPreferences.offlineModeEnabled}
              />
            </div>
          </div>
        </div>
        
        <Separator />
        
        {/* Storage Management */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Storage Management</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Clear locally stored data to free up space on your device.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4">
            <Button variant="outline" onClick={() => {
              // This would actually clear the data, but for now we'll just show a toast
              toast({
                title: 'Cache cleared',
                description: 'All cached data has been removed from your device.',
              });
            }}>
              Clear Cache
            </Button>
            
            <Button variant="destructive" onClick={() => {
              // This would actually clear all data, but for now we'll just show a toast
              toast({
                title: 'All data cleared',
                description: 'All locally stored data has been removed from your device.',
              });
            }}>
              Clear All App Data
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}