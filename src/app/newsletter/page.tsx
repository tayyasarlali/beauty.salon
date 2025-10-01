import NewsletterForm from "../components/newsletterForm";


export default function Newsletter() {
  return (
    <div>
      <h2 className="text-3xl font-bold">Newsletter Signup</h2>
      <p className="mt-2 text-sm text-gray-600">Get special offers and updates.</p>
      <div className="mt-4"><NewsletterForm /></div>
    </div>
  );
}
