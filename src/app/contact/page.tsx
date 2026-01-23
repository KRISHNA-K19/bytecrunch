import ContactForm from "../../components/ContactForm";

export const metadata = { title: 'Contact — ByteCrunch' }

export default function Contact(){
  const contactMethods = [
    {
      icon: '📧',
      title: 'Email',
      description: 'Get in touch via email',
      value: 'hello@bytecrunch.com',
      href: 'mailto:hello@bytecrunch.com',
      response: '24 hours'
    },
    {
      icon: '💬',
      title: 'Live Chat',
      description: 'Chat with our team',
      value: 'Available 9 AM - 6 PM IST',
      href: '#',
      response: 'Instant'
    },
    {
      icon: '📞',
      title: 'Phone',
      description: 'Call our support line',
      value: '+91 XXXXXXXXXX',
      href: '#',
      response: '5 mins'
    }
  ];

  const faqs = [
    {
      q: 'What is your typical response time?',
      a: 'We aim to respond to all inquiries within 24 hours during business days. For urgent matters, use our live chat.'
    },
    {
      q: 'Do you offer consulting services?',
      a: 'Yes! We provide comprehensive data engineering consulting. Reach out to discuss your specific needs.'
    },
    {
      q: 'What is your service region?',
      a: 'We serve clients globally. Our team works with companies across different time zones.'
    },
    {
      q: 'How do I get a quote?',
      a: 'Fill out the contact form with details about your project, and our team will provide a custom quote.'
    }
  ];

  return (
    <section className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 min-h-screen overflow-hidden py-20">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Hero Section */}
        <div className="mb-20 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/50 rounded-full px-4 py-2 mb-6 hover:bg-blue-500/30 transition-all duration-300">
            <span className="text-lg">💬</span>
            <span className="text-sm font-medium text-blue-200">Get in Touch</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent mb-4">
            Let's Build Together
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Have questions about our services? Want to discuss your data engineering needs? We're here to help. Reach out and let's start a conversation.
          </p>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {contactMethods.map((method, i) => (
            <a 
              key={i} 
              href={method.href}
              className="group relative block"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition duration-500 -z-10"></div>
              <div className="bg-gradient-to-br from-white/5 to-slate-800/40 backdrop-blur-xl border border-white/10 hover:border-blue-400/50 rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:scale-105 transform">
                <div className="text-4xl mb-3">{method.icon}</div>
                <h3 className="font-bold text-white text-lg mb-2">{method.title}</h3>
                <p className="text-slate-400 text-sm mb-3">{method.description}</p>
                <p className="font-medium text-blue-300 text-sm mb-4">{method.value}</p>
                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <span className="text-xs text-slate-500">Response: {method.response}</span>
                  <span className="text-blue-400">→</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Contact Form */}
          <div className="md:col-span-2">
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-white mb-2">Send us a Message</h2>
              <p className="text-slate-300">We'll get back to you as soon as possible</p>
            </div>
            <ContactForm />
          </div>

          {/* Side Info */}
          <div className="space-y-6">
            {/* Business Hours */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition duration-500 -z-10"></div>
              <div className="bg-gradient-to-br from-white/5 to-slate-800/40 backdrop-blur-xl border border-white/10 hover:border-green-400/50 rounded-2xl p-6 transition-all duration-300">
                <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-xl">🕐</span>
                  Business Hours
                </h3>
                <div className="space-y-3 text-sm text-slate-300">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="text-green-400 font-medium">9 AM - 6 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span className="text-yellow-400 font-medium">10 AM - 2 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="text-red-400 font-medium">Closed</span>
                  </div>
                  <div className="pt-3 border-t border-white/10 text-xs text-slate-500">
                    All times IST
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition duration-500 -z-10"></div>
              <div className="bg-gradient-to-br from-white/5 to-slate-800/40 backdrop-blur-xl border border-white/10 hover:border-purple-400/50 rounded-2xl p-6 transition-all duration-300">
                <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-xl">⚡</span>
                  Why Choose Us
                </h3>
                <ul className="space-y-3 text-sm text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-green-400 mt-1">✓</span>
                    <span>Expert data engineers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-400 mt-1">✓</span>
                    <span>24-hour support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-400 mt-1">✓</span>
                    <span>Production-grade solutions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-400 mt-1">✓</span>
                    <span>Flexible engagement models</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-16">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Frequently Asked Questions</h2>
            <p className="text-slate-300">Find quick answers to common questions</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {faqs.map((faq, i) => (
              <div key={i} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl opacity-0 group-hover:opacity-20 blur transition duration-500 -z-10"></div>
                <div className="bg-gradient-to-br from-white/5 to-slate-800/40 backdrop-blur-xl border border-white/10 hover:border-blue-400/50 rounded-xl p-6 transition-all duration-300 hover:scale-105 transform">
                  <h3 className="font-bold text-white mb-3 flex items-start gap-2">
                    <span className="text-lg">❓</span>
                    <span>{faq.q}</span>
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur transition duration-500"></div>
          <div className="relative bg-gradient-to-br from-white/10 to-slate-800/50 backdrop-blur-xl border border-white/20 hover:border-blue-400/50 rounded-3xl p-12 text-center transition-all duration-300">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Discuss Your Project?</h2>
            <p className="text-slate-300 mb-8 max-w-2xl mx-auto">Our team of experienced data engineers is ready to help you build scalable, reliable data solutions.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact-form" className="group px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95 inline-flex items-center justify-center gap-2">
                <span>Send Message</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a href="mailto:hello@bytecrunch.com" className="group px-8 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg transition-all duration-300 border border-white/30 hover:border-white/50 transform hover:scale-105 active:scale-95 inline-flex items-center justify-center gap-2">
                <span>📧 Email us</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
