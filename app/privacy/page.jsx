export const metadata = {
  title: 'Privacy Policy — Singair Mobile Zone',
  description: 'Privacy Policy for Singair Mobile Zone customers and visitors.',
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen py-10 md:py-14 px-4 bg-[#F2F4F8] text-[#111111]">
      <div className="max-w-4xl mx-auto rounded p-6 md:p-10 bg-white border border-gray-200 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-widest mb-1 text-[#EF4A23]">
          Privacy Policy
        </p>
        <h1 className="text-2xl md:text-3xl font-extrabold mb-2 text-[#081621]">
          Privacy Policy — Singair Mobile Zone
        </h1>
        <p className="text-xs text-gray-500 mb-8">
          Last updated: {new Date().toLocaleDateString('en-US')}
        </p>

        <div className="space-y-5 text-xs md:text-sm leading-relaxed">
          <section className="p-5 rounded bg-[#F9FAFB] border border-gray-200">
            <h2 className="text-base font-bold mb-2 text-[#081621]">1. Information We Collect</h2>
            <ul className="list-disc pl-5 space-y-1 text-gray-700">
              <li>Name, mobile number, and delivery address for order fulfillment</li>
              <li>Email address (and Google profile details when using Google Sign-In)</li>
              <li>Order history and cart session data</li>
            </ul>
          </section>

          <section className="p-5 rounded bg-[#F9FAFB] border border-gray-200">
            <h2 className="text-base font-bold mb-2 text-[#081621]">2. How We Use Your Data</h2>
            <p className="text-gray-700">
              Your information is used strictly to process orders, coordinate courier delivery, and provide customer support. We never sell or share customer data with unauthorized third parties.
            </p>
          </section>

          <section className="p-5 rounded bg-[#F9FAFB] border border-gray-200">
            <h2 className="text-base font-bold mb-2 text-[#081621]">3. Cookies &amp; Sessions</h2>
            <p className="text-gray-700">
              Essential cookies are used to keep your shopping cart and authenticated login session secure.
            </p>
          </section>

          <section className="p-5 rounded bg-[#F9FAFB] border border-gray-200">
            <h2 className="text-base font-bold mb-2 text-[#081621]">4. Contact &amp; Data Requests</h2>
            <p className="text-gray-700">
              You may request updates or deletion of your account data anytime by contacting{' '}
              <a href="mailto:support@singairmobilezone.com" className="font-bold underline text-[#3749BB]">
                support@singairmobilezone.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
