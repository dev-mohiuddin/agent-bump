"use client";

import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactSection() {
  const form = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(data) {
    console.log("Form submitted:", data);
    form.reset();
  }

  return (
    <div id="contact" className="bg-slate-50 dark:bg-inherit">
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col md:flex-row gap-16 items-start"
        >
          {/* Left side - Text & Contact Info */}
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="flex-1 max-w-lg"
          >
            <h2 className="text-5xl font-extrabold mb-6">Contact Us</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We’re here to help! Reach out for support, demos, or partnership
              opportunities.
            </p>
            <div className="space-y-4 text-base text-muted-foreground">
              <p className="flex items-center gap-3">
                <span className="text-primary text-xl">📧</span>{" "}
                support@ai-blogger.com
              </p>
              <p className="flex items-center gap-3">
                <span className="text-primary text-xl">📞</span> +880 1234 567
                890
              </p>
            </div>
          </motion.div>

          {/* Right side - Form */}
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="flex-1 max-w-md"
          >
            <Card className="rounded-xl shadow-xl border border-border lg:w-[600px]">
              <CardHeader className="pb-0">
                <CardTitle className="text-2xl font-semibold">
                  Send us a message
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  We’ll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent className="mt-5">
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-6"
                    noValidate
                  >
                    <FormField
                      control={form.control}
                      name="fullName"
                      rules={{ required: "Full Name is required" }}
                      render={({ field, fieldState }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              placeholder="Full Name"
                              {...field}
                              aria-invalid={fieldState.invalid}
                              className="rounded-md"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      rules={{
                        required: "Email is required",
                        pattern: {
                          value:
                            /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
                          message: "Invalid email address",
                        },
                      }}
                      render={({ field, fieldState }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="Email"
                              {...field}
                              aria-invalid={fieldState.invalid}
                              className="rounded-md"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      rules={{ required: "Message is required" }}
                      render={({ field, fieldState }) => (
                        <FormItem>
                          <FormControl>
                            <Textarea
                              placeholder="Message"
                              rows={5}
                              {...field}
                              aria-invalid={fieldState.invalid}
                              className="rounded-md resize-none"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button
                      type="submit"
                      className="w-full bg-custom-green-gradient text-black rounded-md"
                    >
                      Submit
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
