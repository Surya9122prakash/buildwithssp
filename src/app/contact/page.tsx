import type { Metadata } from "next";
import PublicPage from "@/components/PublicPage";
import styles from "@/components/PublicPage.module.css";
import ContactForm from "@/components/ContactForm";
import { findService } from "@/lib/services";

export const metadata: Metadata = {
  title: "Contact | BuildWithSSP",
  description: "Describe your website, web app, automation or AI project. No account needed.",
};

type ContactPageProps = { searchParams: Promise<{ service?: string | string[] }> };

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { service } = await searchParams;
  return (
    <PublicPage>
      <div className={styles.contactGrid}>
        <div>
          <h1 className={styles.title}>Tell us what <em>you need.</em></h1>
          <p className={styles.lead}>A few sentences are enough. You don&apos;t need an account or a finished specification.</p>
          <ul className={styles.aside}>
            <li><strong>Prefer email?</strong><a href="mailto:sspsurya2002@gmail.com">sspsurya2002@gmail.com</a></li>
            <li><strong>Based in</strong>Coimbatore, India. Working remotely with clients worldwide.</li>
          </ul>
        </div>
        <ContactForm initialService={findService(service)?.id ?? ""} />
      </div>
    </PublicPage>
  );
}
