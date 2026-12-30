// Public privacy policy at /privacy. Google sign-in needs a link to it.
// Keep it true: update it whenever what the app stores or shares changes.
// Never name the storage provider here: it's always "a third-party storage provider".

import { useEffect, type ReactNode } from "react";
import Logo from "../components/Logo";
import ThemeToggle from "../components/ThemeToggle";

const UPDATED = "31 December 2026";
const CONTACT_EMAIL = "myhp1107@gmail.com";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-bold tracking-tight text-ink">{title}</h2>
      {children}
    </section>
  );
}

function List({ items }: { items: [string, string][] }) {
  return (
    <ul className="list-disc space-y-2 pl-5">
      {items.map(([name, text]) => (
        <li key={name}>
          <strong className="font-semibold text-ink">{name}:</strong> {text}
        </li>
      ))}
    </ul>
  );
}

export default function Privacy() {
  useEffect(() => {
    document.title = "Privacy policy · Chunky Drive";
  }, []);

  const contact = (
    <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-accent hover:underline">
      {CONTACT_EMAIL}
    </a>
  );

  return (
    <div className="min-h-dvh bg-bg text-ink">
      <header className="flex items-center justify-between p-4 md:px-6">
        <a href="/" className="flex items-center gap-2">
          <Logo className="size-7 text-accent" />
          <span className="text-lg font-extrabold tracking-tight">
            chunky<span className="text-accent">drive</span>
          </span>
        </a>
        <div className="flex items-center gap-4">
          <a href="/about" className="text-sm font-medium text-muted transition hover:text-ink">
            How it works
          </a>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto max-w-2xl space-y-10 px-4 pb-24 pt-10 leading-relaxed text-ink/80">
        <div className="space-y-3">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Privacy policy</h1>
          <p className="text-sm text-muted">Last updated: {UPDATED}</p>
          <p>
            Chunky Drive is a file storage app built and run by Satwik Mishra. This page explains what it stores about
            you, why, and who else handles it.
          </p>
        </div>

        <Section title="What we store">
          <List
            items={[
              ["Your account", "your name and email address, and your profile photo if you use Google."],
              ["Your password", "only in a scrambled (hashed) form, if you sign up with email. We never receive the password you type."],
              ["Your files", "their contents, names, sizes, types and folders, plus small previews of pictures."],
              ["Your sign-ins", "session records, which can include your IP address and browser type."],
            ]}
          />
        </Section>

        <Section title="Google sign-in">
          <p>
            If you continue with Google, we receive your name, email address and profile photo, along with the sign-in
            tokens Google issues. We use them only to create your account, sign you in and show your profile. We don't
            ask for access to your Gmail, Google Drive or other Google data.
          </p>
        </Section>

        <Section title="How we use it">
          <p>
            Only to run Chunky Drive: signing you in, storing your files and giving them back to you, sending
            confirmation and password reset codes, and keeping the service working. We don't sell your data, show ads or
            use your files or Google data for advertising.
          </p>
        </Section>

        <Section title="Who else handles it">
          <List
            items={[
              ["Cloudflare", "hosts the site and the database, and carries files between you and storage."],
              ["A third-party storage provider", "stores file contents, split into pieces. File names and your account details aren't sent with them."],
              ["An email delivery provider", "receives your email address and the code when we email you one."],
              ["Google", "handles Google sign-in and supplies the fonts on this site, so it receives your IP address when pages load."],
            ]}
          />
          <p>We may also share data if the law requires it.</p>
        </Section>

        <Section title="How files are protected">
          <p>
            Connections to the site are encrypted, and the app only shows files to the account that owns them. Files are{" "}
            <strong className="font-semibold text-ink">not end-to-end encrypted</strong>, so it is technically possible
            for the operator or the storage provider to access stored contents. Please don't upload anything highly
            sensitive without encrypting it yourself first.
          </p>
        </Section>

        <Section title="Deleting your data">
          <p>
            Deleting a file removes it from your drive straight away, along with its name, preview and the record of
            where its pieces are. The pieces themselves are{" "}
            <strong className="font-semibold text-ink">not erased from the storage provider</strong> and may remain
            there, no longer linked to your account.
          </p>
          <p>
            We keep your account and files until you delete them. To have your account deleted, or to ask for a copy or
            correction of your data, email {contact}.
          </p>
        </Section>

        <Section title="Cookies and browser storage">
          <p>
            We use cookies only for signing in. Your browser also keeps your display preferences and the pieces of
            unfinished downloads on your device. There are no advertising or analytics cookies.
          </p>
        </Section>

        <Section title="Changes and contact">
          <p>
            If this policy changes, we'll update this page and the date at the top. Questions? Email {contact}.
          </p>
        </Section>
      </main>
    </div>
  );
}
