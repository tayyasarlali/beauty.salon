import ContactForm from "../components/contactForm";


export default function Contact() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <h2 className="text-3xl font-bold">Contact</h2>
        <p className="mt-2 text-sm text-gray-600">We would love to hear from you.</p>
        <div className="mt-6"><ContactForm /></div>
      </div>

      <div className="p-4 bg-white rounded">
        <h4 className="font-semibold">Location</h4>
        <p className="mt-2 text-sm text-gray-600">Put your salon address here.</p>
        <div className="mt-4 h-48 bg-gray-100">Map placeholder</div>
      </div>
    </div>
  );
}
