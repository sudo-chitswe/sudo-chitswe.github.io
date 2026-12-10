'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/themes/halloween/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/themes/halloween/ui/input';
import { Textarea } from '@/themes/halloween/ui/textarea';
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

export default function HalloweenContactForm() {
  const { toast } = useToast();
  const profile = getProfileData('halloween');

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
              <FormLabel className="font-mono text-xs font-semibold text-stone-300">
                Name
              </FormLabel>
              <FormControl>
                <Input placeholder="Your name" className="bg-[#1C1916] border-[#443D36] text-stone-100 placeholder:text-stone-500 rounded-xl focus:border-orange-500" {...field} />
              </FormControl>
              <FormMessage className="text-orange-500 text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-mono text-xs font-semibold text-stone-300">
                Email
              </FormLabel>
              <FormControl>
                <Input type="email" placeholder="you@example.com" className="bg-[#1C1916] border-[#443D36] text-stone-100 placeholder:text-stone-500 rounded-xl focus:border-orange-500" {...field} />
              </FormControl>
              <FormMessage className="text-orange-500 text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-mono text-xs font-semibold text-stone-300">
                Subject
              </FormLabel>
              <FormControl>
                <Input placeholder="Project inquiry" className="bg-[#1C1916] border-[#443D36] text-stone-100 placeholder:text-stone-500 rounded-xl focus:border-orange-500" {...field} />
              </FormControl>
              <FormMessage className="text-orange-500 text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-mono text-xs font-semibold text-stone-300">
                Message
              </FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Write your message"
                  rows={4}
                  className="bg-[#1C1916] border-[#443D36] text-stone-100 placeholder:text-stone-500 rounded-xl focus:border-orange-500"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-orange-500 text-xs" />
            </FormItem>
          )}
        />

        <Button type="submit" className="stone-btn-ember w-full text-sm font-semibold rounded-xl">
          <Send className="mr-2 h-4 w-4" /> Send Message
        </Button>
      </form>
    </Form>
  );
}
