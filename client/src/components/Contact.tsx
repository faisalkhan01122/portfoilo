import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function Contact() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Message Sent",
      description: "Thanks for reaching out! I'll get back to you soon.",
    });
    form.reset();
  }

  return (
    <section id="contact" className="py-24 bg-foreground text-background">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display font-bold text-5xl md:text-7xl mb-6">Let's Work<br/>Together.</h2>
            <p className="text-gray-400 text-xl max-w-md mb-12">
              Have a project in mind? Looking for a partner who cares about the details? Drop me a line.
            </p>
            
            <div className="space-y-4 text-lg">
              <p>San Francisco, CA</p>
              <a href="mailto:hello@example.com" className="block hover:text-primary transition-colors">hello@example.com</a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-background text-foreground p-8 md:p-12"
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base font-bold uppercase tracking-wide">Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" className="rounded-none border-t-0 border-x-0 border-b-2 border-input focus-visible:ring-0 focus-visible:border-primary bg-transparent px-0 text-lg shadow-none" {...field} />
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
                      <FormLabel className="text-base font-bold uppercase tracking-wide">Email</FormLabel>
                      <FormControl>
                        <Input placeholder="john@example.com" className="rounded-none border-t-0 border-x-0 border-b-2 border-input focus-visible:ring-0 focus-visible:border-primary bg-transparent px-0 text-lg shadow-none" {...field} />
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
                      <FormLabel className="text-base font-bold uppercase tracking-wide">Message</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Tell me about your project..." className="rounded-none border-t-0 border-x-0 border-b-2 border-input focus-visible:ring-0 focus-visible:border-primary bg-transparent px-0 text-lg min-h-[100px] resize-none shadow-none" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full rounded-none h-14 text-lg font-bold bg-foreground hover:bg-primary transition-colors mt-4">
                  SEND MESSAGE
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
