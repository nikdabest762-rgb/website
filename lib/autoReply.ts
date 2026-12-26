import "server-only";

/**
 * The automatic email a customer gets after asking for a quote. Edit the words here.
 * It never repeats what was typed in the form, so nobody can use the form to send
 * their own text to strangers. Customer replies go to both Upper Edgee inboxes.
 */
export function autoReply(projectType: string): { subject: string; text: string } {
  return {
    subject: "We got your request | Upper Edgee",
    text: `Hi there,

Thanks for reaching out to Upper Edgee. We got your quote request (${projectType}) and we'll get back to you to talk it through.

Want to add something, like a photo or the brand and model? Just reply to this email. Need us sooner? Call or text (928) 463-1826, 7 days a week, 6 AM to 6 PM.

If you smell gas, leave the house and call your gas company or 911 from outside.

Upper Edgee
Chino Valley, AZ
AZ ROC 348790 · Licensed, bonded & insured
https://upperedgee.com

Didn't ask for a quote? You can ignore this email.`,
  };
}
