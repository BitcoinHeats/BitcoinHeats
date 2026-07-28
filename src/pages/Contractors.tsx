import { useState } from "react";
import { useSeoMeta } from "@unhead/react";
import { useForm, type ControllerRenderProps } from "react-hook-form";
import {
  Hammer,
  LifeBuoy,
  BadgeDollarSign,
  Bitcoin,
  PartyPopper,
} from "lucide-react";

import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { GetStartedCTA } from "@/components/site/GetStartedCTA";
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

interface PartnerForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  businessName: string;
  country: string;
  businessLocation: string;
  comments: string;
}

const BENEFITS = [
  {
    icon: Hammer,
    title: "Familiar Materials & Easy Installation",
    description:
      "Most components are standard and easy to work with. In some cases, adding a heat exchanger to an existing water heater is all that's needed.",
  },
  {
    icon: LifeBuoy,
    title: "Full Support",
    description:
      "We serve as your hands-on contact, providing all the resources, guidance, and training you need to succeed.",
  },
  {
    icon: BadgeDollarSign,
    title: "Design Service Credit",
    description:
      "For our first contractors, we'll credit the full cost of the system design back to you—a strong incentive to get started.",
  },
  {
    icon: Bitcoin,
    title: "Paid in Bitcoin",
    description:
      "We can set up a customized payment system to receive Bitcoin for payments from customers—a built-in savings technology that protects your earnings from inflation.",
  },
];

const Contractors = () => {
  useSeoMeta({
    title: "For Contractors — BitcoinHeats",
    description:
      "Partner with BitcoinHeats to deliver smart, sustainable heating solutions. Enjoy easy installation, full support, design credits, and get paid in Bitcoin.",
  });

  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<PartnerForm>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      businessName: "",
      country: "",
      businessLocation: "",
      comments: "",
    },
  });

  const onSubmit = (values: PartnerForm) => {
    // Static site: no backend wired. We surface a success state + toast.
    setSubmitted(true);
    toast({
      title: "Request received",
      description: `Thanks${values.firstName ? `, ${values.firstName}` : ""}! Our team will reach out about partnering soon.`,
    });
    form.reset();
  };

  return (
    <SiteLayout>
      <PageHero
        eyebrow="For Contractors"
        title="Contractor Partners"
        description="Partner with us and offer clients a smart, sustainable heating solution while earning extra rewards for your expertise."
      />

      {/* Benefits */}
      <section className="py-16 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Why Partner With Us?"
            title="Simple, straightforward, and profitable"
            description="Working with us is simple. We provide the resources you need to deliver smart heating solutions with confidence."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {BENEFITS.map((benefit) => (
              <div
                key={benefit.title}
                className="group flex gap-5 rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:border-primary/40 hover:shadow-md"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-110">
                  <benefit.icon className="size-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner form */}
      <section className="pb-16 sm:pb-24">
        <div className="container">
          <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-card p-7 shadow-sm sm:p-10">
            <SectionHeading
              align="left"
              eyebrow="Partner Inquiry"
              title="Request more information about partnering with us"
            />

            {submitted ? (
              <div className="mt-8 flex flex-col items-center gap-4 rounded-2xl border border-primary/30 bg-primary/5 p-8 text-center">
                <div className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <PartyPopper className="size-7" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Thanks for reaching out!
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    We've received your partner request. Our team will contact
                    you shortly with next steps.
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setSubmitted(false)}
                  className="mt-2"
                >
                  Submit another request
                </Button>
              </div>
            ) : (
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="mt-8 space-y-5"
                  noValidate
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="firstName"
                      rules={{ required: "First name is required" }}
                      render={({ field }: { field: ControllerRenderProps<PartnerForm, "firstName"> }) => (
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
                      render={({ field }: { field: ControllerRenderProps<PartnerForm, "lastName"> }) => (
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
                      render={({ field }: { field: ControllerRenderProps<PartnerForm, "email"> }) => (
                        <FormItem>
                          <FormLabel>Email *</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="jane@business.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }: { field: ControllerRenderProps<PartnerForm, "phone"> }) => (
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

                  <FormField
                    control={form.control}
                    name="businessName"
                    rules={{ required: "Business name is required" }}
                    render={({ field }: { field: ControllerRenderProps<PartnerForm, "businessName"> }) => (
                      <FormItem>
                        <FormLabel>Business Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="Acme Heating Co." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="country"
                      rules={{ required: "Please select a location" }}
                      render={({ field }: { field: ControllerRenderProps<PartnerForm, "country"> }) => (
                        <FormItem>
                          <FormLabel>Where is your business located? *</FormLabel>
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
                      name="businessLocation"
                      render={({ field }: { field: ControllerRenderProps<PartnerForm, "businessLocation"> }) => (
                        <FormItem>
                          <FormLabel>Business Location</FormLabel>
                          <FormControl>
                            <Input placeholder="City and State" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="comments"
                    render={({ field }: { field: ControllerRenderProps<PartnerForm, "comments"> }) => (
                      <FormItem>
                        <FormLabel>Comments or Questions</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell us about your business and interest in partnering…"
                            className="min-h-28"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? "Submitting…" : "Submit"}
                  </Button>
                  <p className="text-center text-xs text-muted-foreground">
                    By submitting, you agree to be contacted by the BitcoinHeats
                    team about partnership opportunities.
                  </p>
                </form>
              </Form>
            )}
          </div>
        </div>
      </section>

      <GetStartedCTA />
    </SiteLayout>
  );
};

export default Contractors;
