
"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { personalizeDemoResponse } from "@/ai/flows/personalize-demo-request-responses";
import { Loader2, Sparkles } from "lucide-react";

const formSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  industry: z.string().min(2, "Industry is required"),
  requestDetails: z.string().min(10, "Please provide more details"),
});

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [personalizedMsg, setPersonalizedMsg] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyName: "",
      industry: "",
      requestDetails: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      const response = await personalizeDemoResponse({
        companyName: values.companyName,
        industry: values.industry,
        requestDetails: values.requestDetails,
      });
      setPersonalizedMsg(response.personalizedResponse);
    } catch (error) {
      console.error("Error generating response", error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Request a Demo</h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Experience the power of Poutreach. Our AI system will tailor a presentation specifically for your industry.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="bg-secondary/30 p-8 rounded-[2rem] border border-white/5">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="companyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Acme Corp" {...field} className="bg-background/50 border-white/10 rounded-xl" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="industry"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Industry</FormLabel>
                      <FormControl>
                        <Input placeholder="Manufacturing, AgriTech, etc." {...field} className="bg-background/50 border-white/10 rounded-xl" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="requestDetails"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>What problem are you solving?</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell us about your automation needs..." 
                          className="bg-background/50 border-white/10 rounded-xl min-h-[120px]" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full rounded-full py-6 text-lg bg-primary" disabled={isSubmitting}>
                  {isSubmitting ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2" size={18} />}
                  Generate My Custom Demo Path
                </Button>
              </form>
            </Form>
          </div>

          <div className="space-y-6 h-full flex flex-col">
            <div className="flex-1 rounded-[2rem] border border-white/10 p-8 relative overflow-hidden bg-gradient-to-br from-primary/5 to-transparent min-h-[300px]">
              {personalizedMsg ? (
                <div className="animate-in fade-in slide-in-from-bottom-4 space-y-4">
                  <div className="flex items-center gap-2 text-primary font-bold">
                    <Sparkles size={20} />
                    <span>AI Tailored Response</span>
                  </div>
                  <div className="text-foreground/90 leading-relaxed whitespace-pre-wrap">
                    {personalizedMsg}
                  </div>
                  <Button variant="link" className="p-0 h-auto text-primary" onClick={() => setPersonalizedMsg(null)}>
                    Edit my request
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-40">
                  <Sparkles size={48} />
                  <p>Fill out the form to see how our AI <br />personalizes your experience.</p>
                </div>
              )}
            </div>
            
            <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
              <p className="text-sm text-foreground/60 italic">
                "Poutreach transformed our warehouse logistics. The custom AI integration was seamless." <br />
                <span className="text-foreground/90 font-bold not-italic mt-2 block">— CTO, Global Mobility Partners</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
