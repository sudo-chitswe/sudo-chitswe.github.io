'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/themes/soviet/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/themes/soviet/ui/input';
import { Textarea } from '@/themes/soviet/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { getProfileData } from '@/lib/data';
import { openContactEmail } from '@/lib/utils';
import { Send } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Cadre name must be at least 2 characters' }),
  email: z.string().email({ message: 'Valid dispatch address is required' }),
  subject: z.string().min(5, { message: 'Subject directive must be at least 5 characters' }),
  message: z.string().min(10, { message: 'Dispatch text must be at least 10 characters' }),
});

type FormValues = z.infer<typeof formSchema>;

export default function SovietContactForm() {
  const { toast } = useToast();
  const profile = getProfileData('soviet');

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
        title: 'TELEGRAM READY',
        description: `Opening Gmail compose for ${profile.name}.`,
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
              <FormLabel className="font-headline font-bold text-xs uppercase tracking-wider text-[#B81414] dark:text-[#FFC82C]">
                CADRE / SENDER NAME
              </FormLabel>
              <FormControl>
                <Input placeholder="Your name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-headline font-bold text-xs uppercase tracking-wider text-[#B81414] dark:text-[#FFC82C]">
                RETURN TELEGRAPHIC ADDRESS
              </FormLabel>
              <FormControl>
                <Input type="email" placeholder="you@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-headline font-bold text-xs uppercase tracking-wider text-[#B81414] dark:text-[#FFC82C]">
                DISPATCH SUBJECT
              </FormLabel>
              <FormControl>
                <Input placeholder="Project inquiry" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-headline font-bold text-xs uppercase tracking-wider text-[#B81414] dark:text-[#FFC82C]">
                DIRECTIVE CONTENT
              </FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Write your message"
                  className="min-h-[120px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" size="lg" className="w-full">
          <Send className="mr-2 h-4 w-4" />
          TRANSMIT DISPATCH
        </Button>
      </form>
    </Form>
  );
}
