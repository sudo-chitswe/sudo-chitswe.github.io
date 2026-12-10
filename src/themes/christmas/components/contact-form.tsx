'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/themes/christmas/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/themes/christmas/ui/input';
import { Textarea } from '@/themes/christmas/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { getProfileData } from '@/lib/data';
import { openContactEmail } from '@/lib/utils';
import { Send } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
  email: z.string().email({ message: 'Valid email address is required' }),
  subject: z.string().min(5, { message: 'Subject must be at least 5 characters' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters' }),
});

type FormValues = z.infer<typeof formSchema>;

export default function ChristmasContactForm() {
  const { toast } = useToast();
  const profile = getProfileData('christmas');

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = (data: FormValues) => {
    const channel = openContactEmail({
      toEmail: profile.contact.email,
      recipientName: profile.name,
      senderName: data.name,
      senderEmail: data.email,
      subject: data.subject,
      message: data.message,
    });

    if (channel === 'gmail') {
      toast({
        title: 'Opening Gmail',
        description: 'Redirecting to Gmail compose with your message.',
      });
    }
    form.reset();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-mono text-xs font-semibold text-emerald-200">
                Name
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="Your name"
                  className="bg-[#061A0E]/90 border-emerald-500/40 text-emerald-100 placeholder:text-emerald-500/50 rounded-xl focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400/40"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-red-400 text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-mono text-xs font-semibold text-emerald-200">
                Email
              </FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  className="bg-[#061A0E]/90 border-emerald-500/40 text-emerald-100 placeholder:text-emerald-500/50 rounded-xl focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400/40"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-red-400 text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-mono text-xs font-semibold text-emerald-200">
                Subject
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="Project inquiry"
                  className="bg-[#061A0E]/90 border-emerald-500/40 text-emerald-100 placeholder:text-emerald-500/50 rounded-xl focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400/40"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-red-400 text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-mono text-xs font-semibold text-emerald-200">
                Message
              </FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Write your message"
                  rows={4}
                  className="bg-[#061A0E]/90 border-emerald-500/40 text-emerald-100 placeholder:text-emerald-500/50 rounded-xl focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400/40"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-red-400 text-xs" />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-600 hover:from-red-500 hover:to-rose-500 text-white font-bold border border-yellow-400/50 shadow-[0_0_20px_rgba(212,36,38,0.4)] w-full text-sm py-3 transition-colors"
        >
          <Send className="mr-2 h-4 w-4" /> Send Message
        </Button>
      </form>
    </Form>
  );
}
