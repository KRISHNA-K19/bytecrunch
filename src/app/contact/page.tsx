import ContactForm from "../../components/ContactForm";

export const metadata = { title: 'Contact — ByteCrunch' }

export default function Contact(){
  return (
    <section className="py-20">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="text-3xl font-extrabold">Get in touch</h1>
        <p className="mt-2 text-slate-600">Fill in the form and we’ll respond shortly.</p>

        <div className="mt-6">
          <ContactForm />
        </div>

        <div className="mt-6 text-sm text-slate-500">
          Or email us at <a href="mailto:hello@bytecrunch.com">hello@bytecrunch.com</a>
        </div>
      </div>
    </section>
  )
}
