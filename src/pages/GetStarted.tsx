import { useState } from "react";
import { Link } from "react-router-dom";
import { useSeoMeta } from "@unhead/react";
import { useForm, type ControllerRenderProps } from "react-hook-form";
import { PartyPopper, ArrowRight, Home, Building2 } from "lucide-react";

import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/useToast";

interface LeadForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  interest: string;
  squareFootage: string;
  comments: string;
}

const GetStarted = () => {
  useSeoMeta({
    title: "Get Started — BitcoinHeats",
    description:
      "Ready to experience the future of heating? Get a free estimate for a carbon-neutral, Bitcoin-powered heating system for your home or business.",
  });

  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<LeadForm>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      country: "",
      interest: "",
      squareFootage: "",
      comments: "",
    },
  });

  const onSubmit = (values: LeadForm) => {
    setSubmitted(true);
    toast({
      title: "Request received",
      description: `Thanks${values.firstName ? `, ${values.firstName}` : ""}! We'll be in touch with your free estimate shortly.`,
    });
    form.reset();
  };

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Get Started"
        title="Ready to experience the future of heating?"
        description="BitcoinHeats makes it simple to join the decentralized energy revolution. From your first consultation, we'll help you unlock carbon-neutral heating and Bitcoin."
      />

      <section className="py-16 sm:py-24">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            {/* Form */}
            <div className="rounded-3xl border border-border bg-card p-7 shadow-sm sm:p-9">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center gap-5 rounded-2xl border border-primary/30 bg-primary/5 p-8 text-center">
                  <div className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <PartyPopper className="size-8" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">
                      You're on your way!
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground">
                      We've received your request. Our team will reach out
                      shortly with your free estimate and next steps.
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => setSubmitted(false)}
                  >
                    Submit another request
                  </Button>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
                    Request information
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Fill out the form below and we'll design a tailored,
                    carbon-neutral solution for your space.
                  </p>

                  <Form {...form}>
                    <form
                      onSubmit={form.handleSubmit(onSubmit)}
                      className="mt-6 space-y-5"
                      noValidate
                    >
                      <div className="grid gap-5 sm:grid-cols-2">
                        <FormField
                          control={form.control}
                          name="firstName"
                          rules={{ required: "First name is required" }}
                          render={({ field }: { field: ControllerRenderProps<LeadForm, "firstName"> }) => (
                            <FormItem>
                              <FormLabel>First name *</FormLabel>
                              <FormControl>
                                <Input placeholder="Jane" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="lastName"
                          rules={{ required: "Last name is required" }}
                          render={({ field }: { field: ControllerRenderProps<LeadForm, "lastName"> }) => (
                            <FormItem>
                              <FormLabel>Last name *</FormLabel>
                              <FormControl>
                                <Input placeholder="Doe" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <FormField
                          control={form.control}
                          name="email"
                          rules={{
                            required: "Email is required",
                            pattern: {
                              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                              message: "Enter a valid email address",
                            },
                          }}
                          render={({ field }: { field: ControllerRenderProps<LeadForm, "email"> }) => (
                            <FormItem>
                              <FormLabel>Email *</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="jane@example.com" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }: { field: ControllerRenderProps<LeadForm, "phone"> }) => (
                            <FormItem>
                              <FormLabel>Phone</FormLabel>
                              <FormControl>
                                <Input type="tel" placeholder="(555) 123-4567" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <FormField
                          control={form.control}
                          name="country"
                          rules={{ required: "Please select a location" }}
                          render={({ field }: { field: ControllerRenderProps<LeadForm, "country"> }) => (
                            <FormItem>
                              <FormLabel>Where are you located? *</FormLabel>
                              <Select value={field.value} onValueChange={field.onChange}>
                                <FormControl>
                                  <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select country" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="United States">United States</SelectItem>
                                  <SelectItem value="Canada">Canada</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="interest"
                          rules={{ required: "Please select an option" }}
                          render={({ field }: { field: ControllerRenderProps<LeadForm, "interest"> }) => (
                            <FormItem>
                              <FormLabel>I am interested in Bitcoin heating for my: *</FormLabel>
                              <Select value={field.value} onValueChange={field.onChange}>
                                <FormControl>
                                  <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select one" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="Residential Home">Residential Home</SelectItem>
                                  <SelectItem value="Commercial Business">Commercial Business</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="squareFootage"
                        render={({ field }: { field: ControllerRenderProps<LeadForm, "squareFootage"> }) => (
                          <FormItem>
                            <FormLabel>Approximate square footage</FormLabel>
                            <FormControl>
                              <Input
                                inputMode="numeric"
                                placeholder="e.g. 2,400"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="comments"
                        render={({ field }: { field: ControllerRenderProps<LeadForm, "comments"> }) => (
                          <FormItem>
                            <FormLabel>Comments or Questions</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Tell us about your heating needs…"
                                className="min-h-28"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
                        {form.formState.isSubmitting ? "Submitting…" : "Request Information"}
                      </Button>
                      <p className="text-center text-xs text-muted-foreground">
                        By submitting, you agree to be contacted by the
                        BitcoinHeats team about your free estimate.
                      </p>
                    </form>
                  </Form>
                </>
              )}
            </div>

            {/* Side info */}
            <div className="flex flex-col gap-6">
              <div className="rounded-3xl border border-border bg-secondary/40 p-7">
                <h3 className="font-display text-lg font-semibold text-foreground">
                  What happens next?
                </h3>
                <ol className="mt-4 space-y-4">
                  {[
                    "We review your square footage and location.",
                    "Our team designs a custom carbon-neutral system.",
                    "We coordinate installation of your Bitcoin heating unit.",
                    "You stay warm while earning Bitcoin every day.",
                  ].map((step, i) => (
                    <li key={step} className="flex gap-3 text-sm">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                        {i + 1}
                      </span>
                      <span className="text-foreground/90">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Home className="size-5" />
                  </div>
                  <h4 className="mt-4 text-sm font-semibold text-foreground">
                    Residential
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    Retrofit your home starting at $1,200.
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Building2 className="size-5" />
                  </div>
                  <h4 className="mt-4 text-sm font-semibold text-foreground">
                    Commercial
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    Scalable systems starting at $2,000.
                  </p>
                </div>
              </div>

              <Link
                to="/how-it-works"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-primary"
              >
                Learn more about how it works
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default GetStarted;
