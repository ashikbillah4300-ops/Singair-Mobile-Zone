export const metadata = {
  title: 'Terms & Conditions — Singair Mobile Zone',
  description: 'Terms and conditions for shopping at Singair Mobile Zone online mobile phone store.',
};

export default function TermsOfService() {
  return (
    <div className="min-h-screen py-10 md:py-14 px-4 bg-[#F2F4F8] text-[#111111]">
      <div className="max-w-4xl mx-auto rounded p-6 md:p-10 bg-white border border-gray-200 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-widest mb-1 text-[#EF4A23]">
          Terms &amp; Conditions
        </p>
        <h1 className="text-2xl md:text-3xl font-extrabold mb-2 text-[#081621]">
          Terms of Service — Singair Mobile Zone
        </h1>
        <p className="text-xs text-gray-500 mb-8">
          Last updated: {new Date().toLocaleDateString('en-US')}
        </p>

        <div className="space-y-5 text-xs md:text-sm leading-relaxed">
          <section className="p-5 rounded bg-[#F9FAFB] border border-gray-200">
            <h2 className="text-base font-bold mb-2 text-[#081621]">1. Overview</h2>
            <p className="text-gray-700">
              Singair Mobile Zone is an online smartphone and mobile accessories retail platform in Bangladesh. By placing an order on our website, you agree to these terms and conditions.
            </p>
          </section>

          <section className="p-5 rounded bg-[#F9FAFB] border border-gray-200">
            <h2 className="text-base font-bold mb-2 text-[#081621]">2. Orders &amp; Delivery</h2>
            <p className="text-gray-700">
              Customers must provide an accurate name, active phone number, and delivery address. Orders inside Singair and Dhaka City are delivered within 24–48 hours, and nationwide orders within 2–3 business days.
            </p>
          </section>

          <section className="p-5 rounded bg-[#F9FAFB] border border-gray-200">
            <h2 className="text-base font-bold mb-2 text-[#081621]">3. Warranty &amp; Replacement Policy</h2>
            <p className="text-gray-700">
              If a device or accessory has a factory manufacturing defect, customers may request a replacement within 7 days of delivery with original box, accessories, and invoice intact.
            </p>
          </section>

          <section className="p-5 rounded bg-[#F9FAFB] border border-gray-200">
            <h2 className="text-base font-bold mb-2 text-[#081621]">4. Pricing &amp; Payment</h2>
            <p className="text-gray-700">
              We support Cash on Delivery (COD) and authorized digital payment channels with transparent pricing and no hidden charges.
            </p>
          </section>

          <section className="p-5 rounded bg-[#F9FAFB] border border-gray-200">
            <h2 className="text-base font-bold mb-2 text-[#081621]">5. Customer Support</h2>
            <p className="text-gray-700">
              For any questions or support, email us at{' '}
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
