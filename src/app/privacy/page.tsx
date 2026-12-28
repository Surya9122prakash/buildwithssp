import type { Metadata } from "next";
import PublicPage from "@/components/PublicPage";
import styles from "@/components/PublicPage.module.css";

export const metadata: Metadata = {
  title: "Privacy notice | BuildWithSSP",
  description: "What BuildWithSSP collects, why, and how to have it corrected or deleted.",
};

export default function PrivacyPage() {
  const email = <a href="mailto:sspsurya2002@gmail.com">sspsurya2002@gmail.com</a>;
  return (
    <PublicPage>
      <article className={styles.prose}>
        <h1 className={styles.title}>Privacy <em>notice.</em></h1>
        <p>
          BuildWithSSP is run by Surya Prakash S, a software developer in Coimbatore, India. This page explains what
          personal data this website collects and what happens to it. Last updated 28 December 2026.
        </p>

        <h2>What is collected and why</h2>
        <ul>
          <li><strong>Contact form:</strong> your name, email, company, service, budget and message, used to answer your enquiry. It is sent to us by email and is not saved in this website&apos;s database.</li>
          <li><strong>Client accounts, if you have one:</strong> your name, email, password and any profile details you add, used to run your client workspace. Passwords are stored only in scrambled form.</li>
          <li><strong>Client projects:</strong> briefs, messages, files, meetings and invoices, used to deliver the work.</li>
          <li><strong>Abuse protection:</strong> a scrambled version of your network address, kept for one hour after you use the contact form.</li>
        </ul>

        <h2>Cookies</h2>
        <p>This website sets no cookies.</p>

        <h2>Who else handles it</h2>
        <p>
          Hosting, database and file storage companies process this data to run the website, including Vercel and
          Cloudflare. Contact form messages travel through Resend, an email service, to a Gmail inbox. These companies
          may store data outside your country. Fonts load from Google, which receives your network address when a page
          opens. Your data is not sold.
        </p>

        <h2>How long it is kept</h2>
        <p>
          Enquiries are kept while they are being discussed and for any work that follows. Client records are kept while
          the account is open, and longer only where the law requires it, such as for invoices.
        </p>

        <h2>Your choices</h2>
        <p>
          Email {email} to see, correct or delete your data, or to stop receiving messages. If you were contacted
          first by BuildWithSSP, you can also ask where your details came from.
        </p>
      </article>
    </PublicPage>
  );
}
