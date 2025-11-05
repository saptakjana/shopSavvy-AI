'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { KeyRound, Check } from 'lucide-react';

export function ApiKeyDialog() {
  const [apiKey, setApiKey] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const storedKey = localStorage.getItem('genai_api_key');
    if (storedKey) {
      setApiKey(storedKey);
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('genai_api_key', apiKey);
    toast({
      title: 'API Key Saved',
      description: 'Your GenAI API key has been saved locally.',
      action: <ToastAction altText="OK">OK</ToastAction>,
    });
    setIsOpen(false);
  };
  
  const ToastAction = ({ altText, children }: { altText: string, children: React.ReactNode }) => (
    <Button variant="ghost" size="sm" asChild>
      <a href="#" onClick={(e) => e.preventDefault()}>{children}</a>
    </Button>
  );


  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <KeyRound className="h-4 w-4" />
          <span className="hidden sm:inline sm:ml-2">API Key</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>GenAI API Key</DialogTitle>
          <DialogDescription>
            Enter your API key to use the AI features. The key is stored
            securely in your browser's local storage and is not sent to our
            servers.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="api-key" className="text-right">
              API Key
            </Label>
            <Input
              id="api-key"
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
              className="col-span-3"
              type="password"
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleSave}>
            <Check className="mr-2 h-4 w-4" />
            Save Key
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
