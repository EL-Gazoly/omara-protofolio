"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Hash, Mail, Smartphone } from "lucide-react";

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { contact, earlierProjects, projects } from "@/data/portfolio";

const sections = [
  { id: "about", label: "About" },
  { id: "impact", label: "Impact" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "playground", label: "Playground" },
  { id: "education", label: "Education & training" },
  { id: "contact", label: "Contact" },
];

/** ⌘K palette: jump to sections and projects, open links, copy the email. Loaded on first open. */
export default function CommandMenu({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [copied, setCopied] = useState(false);

  const go = (id: string) => {
    onOpenChange(false);
    // wait for the dialog to close and release scroll lock before scrolling
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
  };
  const openUrl = (href: string) => {
    onOpenChange(false);
    if (href.startsWith("mailto:")) window.location.href = href;
    else window.open(href, "_blank", "noopener,noreferrer");
  };
  const copyEmail = async () => {
    await navigator.clipboard.writeText(contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Command menu"
      description="Jump to a section or project, or open a contact link"
    >
      <Command>
        <CommandInput placeholder="Search sections, projects, links…" />
        <CommandList>
          <CommandEmpty>No results.</CommandEmpty>
          <CommandGroup heading="Contact">
            <CommandItem value="copy email address" onSelect={copyEmail}>
              {copied ? <Check className="text-burnt-orange" /> : <Copy />}
              {copied ? "Copied!" : "Copy email address"}
              <CommandShortcut>{contact.email}</CommandShortcut>
            </CommandItem>
            <CommandItem value="send email" onSelect={() => openUrl(`mailto:${contact.email}`)}>
              <Mail /> Send an email
            </CommandItem>
            <CommandItem value="download cv resume" onSelect={() => openUrl(contact.cvUrl)}>
              <Download /> Download CV
            </CommandItem>
            {contact.links.map((l) => (
              <CommandItem key={l.href} value={l.label} onSelect={() => openUrl(l.href)}>
                <ArrowUpRight /> {l.label}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Sections">
            {sections.map((s) => (
              <CommandItem key={s.id} value={s.label} onSelect={() => go(s.id)}>
                <Hash /> {s.label}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Projects">
            {projects.map((p) => (
              <CommandItem key={p.slug} value={`${p.name} ${p.tagline}`} onSelect={() => go(`${p.slug}-title`)}>
                <Smartphone /> {p.name}
                <CommandShortcut>{p.tagline}</CommandShortcut>
              </CommandItem>
            ))}
            {earlierProjects.map((p) => (
              <CommandItem key={p.name} value={`${p.name} ${p.context}`} onSelect={() => openUrl(p.link.href)}>
                <ArrowUpRight /> {p.name}
                <CommandShortcut>GitHub</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  );
}
