import { Truck, ShieldCheck, HeartHandshake, Headphones } from 'lucide-react';

const features = [
  {
    icon: Truck,
    title: 'Nationwide Delivery',
    subtitle: 'Cash on Delivery across Bangladesh',
  },
  {
    icon: ShieldCheck,
    title: '100% Official Products',
    subtitle: 'Genuine brand warranty & guarantee',
  },
  {
    icon: HeartHandshake,
    title: '7-Day Easy Replacement',
    subtitle: 'Hassle-free return & exchange policy',
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    subtitle: 'Available daily from 9 AM to 10 PM',
  },
];

export default function Features() {
  return (
    <section className="py-3 bg-[#F2F4F8]">
      <div className="max-w-[1320px] mx-auto px-3 md:px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {features.map((f, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-3.5 md:p-4 rounded bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 rounded-full bg-[#EF4A23] text-white flex items-center justify-center flex-shrink-0">
                <f.icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-xs md:text-sm text-[#111111] truncate">
                  {f.title}
                </h3>
                <p className="text-[11px] text-[#666666] hidden sm:block truncate mt-0.5">
                  {f.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
