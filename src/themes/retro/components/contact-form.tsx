'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Button } from '@/themes/retro/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/themes/retro/ui/input';
import { Textarea } from '@/themes/retro/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { getProfileData } from '@/lib/data';
import { openContactEmail } from '@/lib/utils';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters',
  }),
  email: z.string().email({
    message: 'Please enter a valid email address',
  }),
  subject: z.string().min(5, {
    message: 'Subject must be at least 5 characters',
  }),
  message: z.string().min(10, {
    message: 'Message must be at least 10 characters',
  }),
});

export default function ContactForm() {
  const { toast } = useToast();
  const profile = getProfileData('retro');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const channel = openContactEmail({
      toEmail: profile.contact.email,
      recipientName: profile.name,
      senderName: values.name,
      senderEmail: values.email,
      subject: values.subject,
      message: values.message,
    });

    if (channel === 'gmail') {
      toast({
        title: 'Opening Gmail',
        description: 'Redirecting to Gmail compose with your message.',
      });
    }
    form.reset();
  }

  return (
    <div className="mx-auto w-full max-w-screen-md retro-panel !bg-[#c0c0c0] p-6 text-black">
      <div className="mb-6 border-b-2 border-[#808080] pb-2">
        <h3 className="font-headline text-2xl font-bold tracking-tight uppercase">
          Compose Message
        </h3>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-bold text-black uppercase">Name:</FormLabel>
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
                  <FormLabel className="font-bold text-black uppercase">Email:</FormLabel>
                  <FormControl>
                    <Input placeholder="you@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-bold text-black uppercase">Subject:</FormLabel>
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
                <FormLabel className="font-bold text-black uppercase">Message:</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Write your message"
                    className="min-h-[140px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="text-right border-t-2 border-white pt-4">
            <Button type="submit" size="lg" className="w-full sm:w-auto">
              [ SEND DATA ]
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
