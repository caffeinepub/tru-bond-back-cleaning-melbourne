import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, Clock, Loader2, MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ServiceType } from "../backend";
import { useActor } from "../hooks/useActor";

function PageMeta() {
  useEffect(() => {
    document.title =
      "Contact Tru Bond Back Cleaning Melbourne | Get a Free Quote";
    const desc = document.querySelector('meta[name="description"]');
    if (desc)
      desc.setAttribute(
        "content",
        "Contact Tru Bond Back Cleaning Melbourne for a free bond cleaning quote. Call or WhatsApp 0488841883. We serve all Melbourne suburbs.",
      );
  }, []);
  return null;
}

const SERVICE_OPTIONS: { value: ServiceType; label: string }[] = [
  { value: ServiceType.endOfLeaseCleaning, label: "End of Lease Cleaning" },
  { value: ServiceType.bondCleaning, label: "Bond Back Cleaning" },
  { value: ServiceType.carpetCleaning, label: "Carpet Steam Cleaning" },
  { value: ServiceType.houseCleaning, label: "General House Cleaning" },
];

const SERVICE_LABELS: Record<ServiceType, string> = {
  [ServiceType.endOfLeaseCleaning]: "End of Lease Cleaning",
  [ServiceType.bondCleaning]: "Bond Back Cleaning",
  [ServiceType.carpetCleaning]: "Carpet Steam Cleaning",
  [ServiceType.houseCleaning]: "General House Cleaning",
};

interface FormState {
  name: string;
  email: string;
  phone: string;
  suburb: string;
  serviceType: ServiceType | "";
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  suburb: "",
  serviceType: "",
  message: "",
};

export default function ContactPage() {
  const { actor } = useActor();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});

  const validate = (): boolean => {
    const errs: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) errs.name = "Name is required.";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      errs.email = "A valid email is required.";
    if (!form.phone.trim()) errs.phone = "Phone number is required.";
    if (!form.suburb.trim()) errs.suburb = "Suburb is required.";
    if (!form.serviceType) errs.serviceType = "Please select a service.";
    if (!form.message.trim()) errs.message = "Message is required.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (!form.serviceType) return;

    setSubmitting(true);
    try {
      // Submit to backend if actor available
      if (actor) {
        await actor.submit({
          name: form.name,
          email: form.email,
          phone: form.phone,
          suburb: form.suburb,
          serviceType: form.serviceType as ServiceType,
          message: form.message,
        });
      }

      // Open mailto so message comes from the customer's own email account
      const serviceLabel =
        SERVICE_LABELS[form.serviceType as ServiceType] ?? form.serviceType;
      const mailBody = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nSuburb: ${form.suburb}\nService: ${serviceLabel}\n\nMessage:\n${form.message}`,
      );
      const mailSubject = encodeURIComponent(
        `Bond Cleaning Enquiry from ${form.name} — ${form.suburb}`,
      );
      window.location.href = `mailto:humptydumptybondcleaning@gmail.com?subject=${mailSubject}&body=${mailBody}`;

      toast.success(
        "Your enquiry has been submitted! We'll be in touch shortly via WhatsApp or email.",
      );
      setSubmitted(true);
      setForm(INITIAL_FORM);
    } catch {
      toast.error(
        "Something went wrong. Please try again or WhatsApp us directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <>
      <PageMeta />

      {/* ── Hero ── */}
      <section
        className="bg-gradient-to-br from-teal-900 to-teal-700 py-20 px-4"
        aria-labelledby="contact-hero-heading"
      >
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-4 bg-teal-600 text-teal-100 border-teal-500">
            Get in Touch
          </Badge>
          <h1
            id="contact-hero-heading"
            className="font-display text-4xl sm:text-5xl font-bold text-white mb-5 text-balance"
          >
            Get Your Free Bond Cleaning Quote
          </h1>
          <p className="text-teal-100 text-lg leading-relaxed max-w-2xl mx-auto">
            Fill in the form below and we'll get back to you within a few hours
            with a clear, itemised quote. Or WhatsApp us right now for an
            instant response.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* ── Contact Info ── */}
            <aside className="lg:col-span-1">
              <div className="bg-teal-50 rounded-2xl border border-teal-100 p-8 sticky top-24">
                <h2 className="font-display font-bold text-xl text-gray-900 mb-6">
                  Contact Information
                </h2>

                <div className="space-y-5">
                  <div className="flex gap-3 items-start">
                    <div className="bg-teal-100 rounded-lg p-2 shrink-0">
                      <Phone className="h-5 w-5 text-teal-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm mb-0.5">
                        WhatsApp & Phone
                      </p>
                      <a
                        href="https://wa.me/61488841883"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-600 hover:text-teal-700 font-semibold text-sm"
                      >
                        0488 841 883
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-3 items-start">
                    <div className="bg-teal-100 rounded-lg p-2 shrink-0">
                      <MapPin className="h-5 w-5 text-teal-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm mb-0.5">
                        Service Area
                      </p>
                      <p className="text-gray-600 text-sm">
                        Melbourne CBD and all inner suburbs
                      </p>
                      <p className="text-gray-500 text-xs mt-1">
                        Richmond, St Kilda, Carlton, South Yarra, Fitzroy,
                        Prahran, Toorak, Brunswick, and surrounding areas
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3 items-start">
                    <div className="bg-teal-100 rounded-lg p-2 shrink-0">
                      <Clock className="h-5 w-5 text-teal-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm mb-0.5">
                        Operating Hours
                      </p>
                      <p className="text-gray-600 text-sm">
                        Monday–Sunday: 7am – 7pm
                      </p>
                      <p className="text-gray-500 text-xs mt-1">
                        Same-day bookings available (subject to availability)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href="https://wa.me/61488841883"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-xl transition-colors"
                    data-ocid="contact.whatsapp.primary_button"
                  >
                    <svg
                      role="img"
                      aria-label="WhatsApp"
                      viewBox="0 0 24 24"
                      className="h-5 w-5 fill-current"
                    >
                      <title>WhatsApp</title>
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Chat on WhatsApp
                  </a>
                </div>

                {/* Trust badges */}
                <div className="mt-6 space-y-2">
                  {[
                    "100% Bond Back Guarantee",
                    "Fully Insured & Police-Checked",
                    "REIV Checklist Compliant",
                    "Free Re-Clean if Needed",
                  ].map((t) => (
                    <div
                      key={t}
                      className="flex items-center gap-2 text-xs text-gray-700"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-teal-500 shrink-0" />
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            {/* ── Contact Form ── */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div
                  className="text-center py-16"
                  data-ocid="contact.form.success_state"
                >
                  <div className="bg-teal-50 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="h-10 w-10 text-teal-500" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-gray-900 mb-3">
                    Enquiry Received!
                  </h2>
                  <p className="text-gray-600 mb-6 max-w-md mx-auto">
                    Thanks for getting in touch! We'll review your details and
                    get back to you shortly. For fastest response, WhatsApp us
                    at 0488 841 883.
                  </p>
                  <Button
                    onClick={() => setSubmitted(false)}
                    className="bg-teal-600 hover:bg-teal-700 text-white"
                    data-ocid="contact.form.reset.secondary_button"
                  >
                    Send Another Enquiry
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label="Bond cleaning enquiry form"
                >
                  <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">
                    Send Us an Enquiry
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                    {/* Name */}
                    <div>
                      <Label
                        htmlFor="contact-name"
                        className="text-sm font-semibold text-gray-700 mb-1.5 block"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="contact-name"
                        type="text"
                        placeholder="Jane Smith"
                        value={form.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        autoComplete="name"
                        data-ocid="contact.name.input"
                        className={
                          errors.name
                            ? "border-red-400"
                            : "border-teal-200 focus:border-teal-500"
                        }
                      />
                      {errors.name && (
                        <p
                          className="text-red-500 text-xs mt-1"
                          data-ocid="contact.name.error_state"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <Label
                        htmlFor="contact-email"
                        className="text-sm font-semibold text-gray-700 mb-1.5 block"
                      >
                        Email Address <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="contact-email"
                        type="email"
                        placeholder="jane@email.com"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        autoComplete="email"
                        data-ocid="contact.email.input"
                        className={
                          errors.email
                            ? "border-red-400"
                            : "border-teal-200 focus:border-teal-500"
                        }
                      />
                      {errors.email && (
                        <p
                          className="text-red-500 text-xs mt-1"
                          data-ocid="contact.email.error_state"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <Label
                        htmlFor="contact-phone"
                        className="text-sm font-semibold text-gray-700 mb-1.5 block"
                      >
                        Phone Number <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="contact-phone"
                        type="tel"
                        placeholder="04XX XXX XXX"
                        value={form.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        autoComplete="tel"
                        data-ocid="contact.phone.input"
                        className={
                          errors.phone
                            ? "border-red-400"
                            : "border-teal-200 focus:border-teal-500"
                        }
                      />
                      {errors.phone && (
                        <p
                          className="text-red-500 text-xs mt-1"
                          data-ocid="contact.phone.error_state"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Suburb */}
                    <div>
                      <Label
                        htmlFor="contact-suburb"
                        className="text-sm font-semibold text-gray-700 mb-1.5 block"
                      >
                        Suburb <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="contact-suburb"
                        type="text"
                        placeholder="e.g. Richmond"
                        value={form.suburb}
                        onChange={(e) => handleChange("suburb", e.target.value)}
                        autoComplete="address-level2"
                        data-ocid="contact.suburb.input"
                        className={
                          errors.suburb
                            ? "border-red-400"
                            : "border-teal-200 focus:border-teal-500"
                        }
                      />
                      {errors.suburb && (
                        <p
                          className="text-red-500 text-xs mt-1"
                          data-ocid="contact.suburb.error_state"
                        >
                          {errors.suburb}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Service Type */}
                  <div className="mb-5">
                    <Label
                      htmlFor="contact-service"
                      className="text-sm font-semibold text-gray-700 mb-1.5 block"
                    >
                      Service Type <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={form.serviceType}
                      onValueChange={(v) => handleChange("serviceType", v)}
                    >
                      <SelectTrigger
                        id="contact-service"
                        data-ocid="contact.service.select"
                        className={
                          errors.serviceType
                            ? "border-red-400"
                            : "border-teal-200"
                        }
                      >
                        <SelectValue placeholder="Select a service…" />
                      </SelectTrigger>
                      <SelectContent>
                        {SERVICE_OPTIONS.map(({ value, label }) => (
                          <SelectItem key={value} value={value}>
                            {label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.serviceType && (
                      <p
                        className="text-red-500 text-xs mt-1"
                        data-ocid="contact.service.error_state"
                      >
                        {errors.serviceType}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="mb-6">
                    <Label
                      htmlFor="contact-message"
                      className="text-sm font-semibold text-gray-700 mb-1.5 block"
                    >
                      Message / Property Details{" "}
                      <span className="text-red-500">*</span>
                    </Label>
                    <Textarea
                      id="contact-message"
                      placeholder="Tell us about your property: number of bedrooms, bathrooms, any special requirements, and your move-out date."
                      rows={5}
                      value={form.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      data-ocid="contact.message.textarea"
                      className={
                        errors.message
                          ? "border-red-400"
                          : "border-teal-200 focus:border-teal-500"
                      }
                    />
                    {errors.message && (
                      <p
                        className="text-red-500 text-xs mt-1"
                        data-ocid="contact.message.error_state"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white font-bold px-10 py-3 text-base"
                    data-ocid="contact.form.submit_button"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending Enquiry…
                      </>
                    ) : (
                      "Send Enquiry"
                    )}
                  </Button>

                  <p className="mt-4 text-xs text-gray-500">
                    By submitting this form, your email client will open to send
                    your enquiry directly. Your details are handled securely and
                    never shared with third parties.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Alternative contact prompt ── */}
      <section className="py-12 bg-teal-50 border-t border-teal-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-700 font-medium mb-4">
            Prefer to chat first? We're available 7 days a week via WhatsApp.
          </p>
          <a
            href="https://wa.me/61488841883"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-3 rounded-xl transition-colors shadow-lg"
          >
            <Phone className="h-4 w-4" />
            WhatsApp 0488 841 883 Now
          </a>
          <p className="mt-4 text-sm text-gray-500">
            Have more questions?{" "}
            <Link
              to="/faq"
              className="text-teal-600 hover:text-teal-700 font-medium underline"
            >
              Check our FAQ page
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
