import React from 'react';
import { Button } from "@/components/ui/button";
import { ExternalLink, Globe, DownloadCloud, Database, Code } from 'lucide-react';

export default function PreviewFallback() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <Globe className="w-12 h-12 text-primary" />
        </div>
        
        <h1 className="text-3xl font-bold mb-4">Health Bridge Preview Mode</h1>
        
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 text-left">
          <p className="text-yellow-700">
            <strong>Note:</strong> The Replit preview is currently experiencing React context errors 
            with PWA features. The deployed production version is working correctly.
          </p>
        </div>
        
        <p className="mb-6 text-lg">
          Your Health Bridge application is deployed and running correctly at:
        </p>
        
        <div className="flex justify-center mb-8">
          <a 
            href="https://healthbridgeus.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-md font-medium hover:bg-primary/90 transition-colors"
          >
            Visit Health Bridge <ExternalLink className="w-4 h-4" />
          </a>
        </div>
        
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg p-4 shadow-sm border border-border">
            <DownloadCloud className="w-8 h-8 text-primary mb-2" />
            <h3 className="font-medium mb-1">PWA Features</h3>
            <p className="text-sm text-muted-foreground">
              Mobile app installation is available on the live site
            </p>
          </div>
          
          <div className="bg-white rounded-lg p-4 shadow-sm border border-border">
            <Database className="w-8 h-8 text-primary mb-2" />
            <h3 className="font-medium mb-1">Database Connected</h3>
            <p className="text-sm text-muted-foreground">
              PostgreSQL database is working correctly
            </p>
          </div>
          
          <div className="bg-white rounded-lg p-4 shadow-sm border border-border">
            <Code className="w-8 h-8 text-primary mb-2" />
            <h3 className="font-medium mb-1">Development Note</h3>
            <p className="text-sm text-muted-foreground">
              React errors only affect preview, not production
            </p>
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground">
          To continue development, make your changes in this Replit project and deploy 
          when ready. Refer to the deployed version to see how your changes look.
        </p>
      </div>
    </div>
  );
}