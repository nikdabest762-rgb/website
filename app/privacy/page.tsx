import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata = pageMeta({
  title: "Privacy Policy | Upper Edgee",
  description: "How Upper Edgee collects and uses information submitted through upperedgee.com.",
  path: "/privacy",
});

export default function Privacy() {
  return (
    <section className="container-x max-w-3xl pb-24 pt-[120px]">
      <Breadcrumbs items={[{ name: "Privacy Policy", href: "/privacy" }]} />
      <h1 className="h-display mt-8 text-5xl">Privacy policy</h1>
      <div className="mt-10 space-y-6 leading-relaxed text-stone-light [&_h2]:mt-10 [&_h2]:font-display [&_h2]:font-bold [&_h2]:text-2xl [&_h2]:text-cream">
        <p>This policy explains how {site.name} (&ldquo;we&rdquo;) handles information submitted through {site.url}.</p>
        <h2>What we collect</h2>
        <p>When you submit a form, we collect the details you provide — such as your name, phone number, email address, city or ZIP, and information about your project. We don&apos;t ask for payment information through this website.</p>
        <h2>Obbie, our website helper</h2>
        <p>Obbie is an automated helper, not a person. Questions you type to him may be sent to our AI provider so it can write an answer. Please don&apos;t type private details into the chat. If you want us to contact you, use the request form or call us.</p>
        <h2>How we use it</h2>
        <p>We use your information to respond to your request, prepare estimates, schedule work.</p>
        <h2>Sharing</h2>
        <p>We don&apos;t sell your information. We may use service providers (for example, email delivery) to process form submissions on our behalf.</p>
        <h2>Spam protection</h2>
        <p>Our forms use anti-spam measures that may process technical information such as your IP address.</p>
        <h2>Contact</h2>
        <p>Questions about this policy? Reach us through our <a className="text-copper-light underline" href="/contact">contact page</a>.</p>
        <p className="text-xs text-stone">This policy is a starting template and should be reviewed by the business owner before launch.</p>
      </div>
    </section>
  );
}
