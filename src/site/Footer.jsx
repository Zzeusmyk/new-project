import { Link } from "react-router-dom";
import { useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";
import { useToast } from "../components/Toast";
import { Sparkle, Mail, Github, Arrow } from "../components/Icons";

const COLS = [
  { title: "Studio", links: [["Services", "/services"], ["Work", "/work"], ["About", "/about"], ["Contact", "/contact"]] },
  { title: "Resources", links: [["Component library", "/showcase"], ["Blog", "/"], ["Careers", "/about"], ["Privacy", "/"]] },
];

export default function Footer() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");

  const subscribe = (e) => {
    e.preventDefault();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({ title: "Subscribed 🎉", description: "We'll be in touch.", variant: "success" });
      setEmail("");
    } else {
      toast({ title: "Invalid email", description: "Please enter a valid address.", variant: "error" });
    }
  };

  return (
    <footer className="border-t border-edge/8">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1.5fr]">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-2xl bg-gradient-to-br from-aurora-500 via-teal-500 to-sky-400 shadow-lg shadow-aurora-600/40">
                <Sparkle className="text-white" width={20} height={20} />
              </div>
              <p className="font-semibold tracking-tight text-content">Aurora Studio</p>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-content/50">
              We design and build digital products that feel effortless — from first sketch to launch.
            </p>
          </div>

          {/* Link columns */}
          {COLS.map((col) => (
            <div key={col.title}>
              <p className="mb-4 text-sm font-semibold text-content">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className="text-sm text-content/55 transition-colors hover:text-content">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <p className="mb-4 text-sm font-semibold text-content">Stay in the loop</p>
            <form onSubmit={subscribe} className="flex flex-col gap-2.5 sm:flex-row">
              <Input
                placeholder="you@example.com"
                icon={<Mail width={16} height={16} />}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Button type="submit" icon={<Arrow width={16} height={16} />}>Join</Button>
            </form>
            <p className="mt-3 text-xs text-content/40">No spam. Unsubscribe anytime.</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-edge/8 pt-6 text-sm text-content/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Aurora Studio. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" aria-label="GitHub" className="transition-colors hover:text-content"><Github width={18} height={18} /></a>
            <Link to="/showcase" className="transition-colors hover:text-content">Built with Aurora UI</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
