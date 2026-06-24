import { useForm } from "../lib/useForm";
import { useToast } from "./Toast";
import Card, { CardHeader } from "./Card";
import Input from "./Input";
import Button from "./Button";
import { Mail, Shield } from "./Icons";

const validators = {
  name: (v) => (!v.trim() ? "Please enter your name" : null),
  email: (v) =>
    !v ? "Email is required" : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "Enter a valid email" : null,
  password: (v) =>
    v.length < 8 ? "Use at least 8 characters" : !/\d/.test(v) ? "Include a number" : null,
};

export default function SignupForm() {
  const { toast } = useToast();
  const form = useForm({ name: "", email: "", password: "" }, validators);

  const onSubmit = (e) => {
    e.preventDefault();
    if (form.validateAll()) {
      toast({ title: "Account created 🎉", description: `Welcome aboard, ${form.values.name}!`, variant: "success" });
      form.reset();
    } else {
      toast({ title: "Check the form", description: "Some fields need attention.", variant: "error" });
    }
  };

  return (
    <Card hover={false}>
      <CardHeader title="Validated form" subtitle="Live validation on blur & submit" icon={<Shield width={20} height={20} />} />
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <Input
          label="Name"
          placeholder="Ada Lovelace"
          value={form.values.name}
          onChange={form.handleChange("name")}
          onBlur={form.handleBlur("name")}
          error={form.touched.name && form.errors.name}
        />
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          icon={<Mail width={16} height={16} />}
          value={form.values.email}
          onChange={form.handleChange("email")}
          onBlur={form.handleBlur("email")}
          error={form.touched.email && form.errors.email}
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          value={form.values.password}
          onChange={form.handleChange("password")}
          onBlur={form.handleBlur("password")}
          error={form.touched.password && form.errors.password}
          hint="Min 8 characters, including a number."
        />
        <div className="flex gap-3 pt-1">
          <Button type="submit" className="flex-1">Create account</Button>
          <Button type="button" variant="ghost" onClick={form.reset}>Reset</Button>
        </div>
      </form>
    </Card>
  );
}
