import { useState } from 'react';
import { FileText, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { personalInfo } from '../data';
import { motion } from 'framer-motion';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ResumeModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [status, setStatus] = useState('idle'); // idle, submitting, success, error
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      if (!formData.name || !formData.email) {
        throw new Error('Please fill out all fields.');
      }

      const { error } = await supabase
        .from('resume_downloads')
        .insert([{ 
          name: formData.name, 
          email: formData.email,
          downloaded_at: new Date().toISOString()
        }]);

      if (error && error.message !== 'FetchError: Failed to fetch') {
         console.warn('Supabase Error (Proceeding anyway for demo):', error);
      }

      setStatus('success');
      
      const link = document.createElement('a');
      link.href = personalInfo.resumeUrl;
      link.download = 'Ankit_Jangra_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => {
        onClose();
        setStatus('idle');
        setFormData({ name: '', email: '' });
      }, 3000);

    } catch (error) {
      setStatus('error');
      setErrorMessage(error.message || 'Something went wrong.');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md bg-background/80 backdrop-blur-xl border-border">
        {status === 'success' ? (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring' }}
              className="text-emerald-500 mb-4"
            >
              <CheckCircle size={64} />
            </motion.div>
            <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
            <p className="text-muted-foreground">Your download should start automatically.</p>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-2xl">
                <FileText className="text-primary" />
                Download Resume
              </DialogTitle>
              <DialogDescription>
                Please let me know who's downloading my resume before accessing it.
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-6 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  disabled={status === 'submitting'}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  disabled={status === 'submitting'}
                  required
                />
              </div>

              {status === 'error' && (
                <div className="text-sm text-destructive font-medium">
                  {errorMessage}
                </div>
              )}

              <Button type="submit" className="w-full" disabled={status === 'submitting'}>
                {status === 'submitting' ? 'Processing...' : 'Download PDF'}
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
