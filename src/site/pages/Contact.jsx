import Section from "../Section";
import Card, { CardHeader } from "../../components/Card";
import Input from "../../components/Input";
import Button from "../../components/Button";
import Badge from "../../components/Badge";
import { useForm } from "../../lib/useForm";
import { useToast } from "../../components/Toast";
import { Mail, Bolt, Shield, Sparkle } from "../../components/Icons";

const validators = {
  name: (v) => (!v.trim() ? "Please enter your name" : null),
  email: (v) => (!v ? "Email is required" : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "Enter a valid email" : null),
  company: () => null,
  message: (v) => (v.trim().length < 10 ? "Tell us a bit more (10+ characters)" : null),
};

const INFO = [
  { icon: <Mail width={18} height={18} />, label: "Email", value: "hello@aurorastudio.com" },
  { icon: <Bolt width={18} height={18} />, label: "Response time", value: "Within 1 business day" },
  { icon: <Shield width={18} height={18} />, label: "Location", value: "Remote · worldwide" },
];

export default function Contact() {
  const { toast } = useToast();
  const form = useForm({ name: "", email: "", company: "", message: "" }, validators);

  const onSubmit = (e) => {
    e.preventDefault();
    if (form.validateAll()) {
      toast({ title: "Message sent 🎉", description: "Thanks! We'll be in touch shortly.", variant: "success" });
      form.reset();
    } else {
      toast({ title: "Please check the form", description: "Some fields need attention.", variant: "error" });
    }
  };

  return (
    <>
      <Section eyebrow="Contact" title="Let's start a conversation" subtitle="Tell us about your project and we'll get back to you within one business day." center />

      <section className="pb-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
          {/* Form */}
          <Card hover={false}>
            <CardHeader title="Project enquiry" subtitle="No commitment — just a chat to start." icon={<Sparkle width={20} height={20} />} />
            <form onSubmit={onSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Name" placeholder="Ada Lovelace" value={form.values.name} onChange={form.handleChange("name")} onBlur={form.handleBlur("name")} error={form.touched.name && form.errors.name} />
                <Input label="Email" type="email" placeholder="you@example.com" icon={<Mail width={16} height={16} />} value={form.values.email} onChange={form.handleChange("email")} onBlur={form.handleBlur("email")} error={form.touched.email && form.errors.email} />
              </div>
              <Input label="Company (optional)" placeholder="Acme Inc." value={form.values.company} onChange={form.handleChange("company")} />
              <div className="w-full">
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-content/75">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell us about your project, timeline and goals…"
                  value={form.values.message}
                  onChange={form.handleChange("message")}
                  onBlur={form.handleBlur("message")}
                  className="w-full resize-y rounded-xl border border-edge/10 bg-surface/[0.04] px-4 py-2.5 text-sm text-content placeholder:text-content/35 transition-all focus:border-aurora-400/60 focus:bg-surface/[0.06] focus:outline-none focus:ring-4 focus:ring-aurora-500/15"
                />
                {form.touched.message && form.errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{form.errors.message}</p>
                )}
              </div>
              <div className="flex items-center gap-3 pt-1">
                <Button type="submit" size="lg">Send message</Button>
                <Button type="button" size="lg" variant="ghost" onClick={form.reset}>Clear</Button>
              </div>
            </form>
          </Card>

          {/* Info */}
          <div className="space-y-5">
            <Card hover={false}>
              <h3 className="font-semibold text-content">Get in touch</h3>
              <div className="mt-4 space-y-4">
                {INFO.map((i) => (
                  <div key={i.label} className="flex items-start gap-3">
                    <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-surface/5 border border-edge/10 text-aurora-300">{i.icon}</div>
                    <div>
                      <p className="text-xs uppercase tracking-wide text-content/40">{i.label}</p>
                      <p className="text-sm font-medium text-content">{i.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
            <Card hover={false}>
              <div className="flex items-center gap-2">
                <Badge tone="teal" dot>Available</Badge>
                <p className="text-sm text-content/55">Booking Q3 2026 projects</p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-content/55">
                Prefer email? Reach us directly at{" "}
                <a href="mailto:hello@aurorastudio.com" className="text-aurora-300 hover:text-aurora-200">hello@aurorastudio.com</a>.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
