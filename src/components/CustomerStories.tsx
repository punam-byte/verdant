import React from 'react';
import { ShieldCheck, Leaf, MessageSquareHeart, Star, ArrowUpRight, Truck } from 'lucide-react';

interface CustomerStoriesProps {
  onExplorePlants: () => void;
  onApplyWelcomeCode: () => void;
}

const TESTIMONIALS = [
  {
    name: 'Ananya Deshmukh',
    role: 'Terrace Gardener · Vesu, Surat',
    quote:
      'Before ordering from The Paradise Garden Service, my nursery saplings wilted within a week of repotting. Their Krishna Tulsi and Mogra arrived in breathable peat-free terracotta with instant SMS and email care steps—six months later my balcony blooms every evening.',
    rating: '5.0',
    plantsOrdered: 'Royal Mogra & Krishna Tulsi',
  },
  {
    name: 'Rohan Patel',
    role: 'Home Chef & Architect · Adajan, Surat',
    quote:
      'Punam personally guided my raised-bed kitchen layout over the helpline before courier transit. The Artisan Potager Trio and Curry Leaf arrived root-strong, and we received our order reply confirmation within seconds.',
    rating: '4.9',
    plantsOrdered: 'Kitchen Potager Trio & Kadi Patta',
  },
  {
    name: 'Meera Jariwala',
    role: 'Interior Collector · Piplod, Surat',
    quote:
      'Rare Monsteras usually arrive bruised online, but their climate-box packaging kept every variegated leaf spotless. Having direct Gmail receipts and follow-up check-ins gives genuine peace of mind.',
    rating: '5.0',
    plantsOrdered: 'Variegated Monstera Albo',
  },
];

export const CustomerStories: React.FC<CustomerStoriesProps> = ({
  onExplorePlants,
  onApplyWelcomeCode,
}) => {
  return (
    <section className="py-16 md:py-24 bg-white border-b border-[#E7ECE4]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Split Sanctuary Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-16">
          {/* Left Image */}
          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden border border-[#DCE4DA] min-h-[340px] bg-[#F2F5F0]">
            <img
              src="/src/assets/images/plant_terrace_sanctuary_1797577106851.jpg"
              alt="Thriving sunlit Indian terrace sanctuary with marigold pots, curry leaf, and jasmine climbers"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1E14]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="text-xs font-mono uppercase tracking-wider text-[#B5D8C3] mb-1">
                2026 Surat Home Garden Transformations
              </div>
              <p className="font-serif text-xl sm:text-2xl font-normal leading-snug">
                Turn any balcony or courtyard into a thriving botanical retreat.
              </p>
            </div>
          </div>

          {/* Right Customer Benefits & Welcome Privilege */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6 py-2">
            <div>
              <div className="text-xs uppercase tracking-wider text-[#465A4F] font-semibold mb-2">
                Why 1,200+ Gardeners Trust Our Nursery
              </div>
              <h2
                className="font-serif text-3xl sm:text-4xl font-normal text-[#13241B] leading-tight mb-4"
                style={{ textWrap: 'balance' }}
              >
                Nursery-acclimated living specimens backed by instant personal care.
              </h2>
              <p className="text-sm text-[#55695C] leading-relaxed">
                Every plant leaves our Pandesara conservatory root-established, inspected by Punam, and paired with instant SMS & Gmail order confirmation replies.
              </p>
            </div>

            {/* 3 Craft Guarantees */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7ECE4] space-y-1.5">
                <ShieldCheck className="w-5 h-5 text-[#2D5A3F]" />
                <div className="text-xs font-bold text-[#13241B]">14-Day Root Guarantee</div>
                <p className="text-[11px] text-[#5D7065] leading-relaxed">
                  Free replacement if any plant arrives stressed in transit.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7ECE4] space-y-1.5">
                <Truck className="w-5 h-5 text-[#2D5A3F]" />
                <div className="text-xs font-bold text-[#13241B]">Free Courier at ₹999+</div>
                <p className="text-[11px] text-[#5D7065] leading-relaxed">
                  Complimentary climate-safe delivery & organic neem booster.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7ECE4] space-y-1.5">
                <MessageSquareHeart className="w-5 h-5 text-[#2D5A3F]" />
                <div className="text-xs font-bold text-[#13241B]">Instant Order Reply</div>
                <p className="text-[11px] text-[#5D7065] leading-relaxed">
                  Verified SMS, email, and Gmail replies right when you order.
                </p>
              </div>
            </div>

            {/* Customer Privilege Strip */}
            <div className="p-5 rounded-2xl bg-[#1A3828] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-mono text-[#A8D6B9] uppercase tracking-wider">
                  2026 Welcome Offer · Code: PARADISE2026
                </div>
                <div className="font-serif text-lg font-medium mt-0.5">
                  Enjoy 10% instant savings on your specimen bag
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onApplyWelcomeCode}
                  className="px-4 py-2.5 bg-[#FAF9F6] hover:bg-white text-[#13241B] text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  Apply 10% Code
                </button>
                <button
                  type="button"
                  onClick={onExplorePlants}
                  className="px-3.5 py-2.5 bg-[#254F39] hover:bg-[#2F6348] text-white text-xs font-medium rounded-xl transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                >
                  <span>Shop</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Attributable Customer Testimonials */}
        <div className="border-t border-[#EEF2EB] pt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-mono text-[#5D7065] uppercase tracking-wider mb-1">
                Verified Surat & Gujarat Gardeners
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#13241B]">
                Stories from living sanctuaries we helped grow
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#2D5A3F] font-semibold">
              <Star className="w-4 h-4 fill-[#D97706] text-[#D97706]" />
              <span className="tabular-nums">4.9 / 5.0 average across 1,240+ orders in 2026</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="p-6 rounded-2xl bg-[#FAF9F6] border border-[#E7ECE4] flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-[#5D7065]">
                    <span className="inline-flex items-center gap-1 text-[#13241B] font-semibold tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
                      {item.rating}
                    </span>
                    <span>{item.plantsOrdered}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#33463B] leading-relaxed font-light">
                    "{item.quote}"
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EAEFE8]">
                  <div className="text-xs font-bold text-[#13241B]">{item.name}</div>
                  <div className="text-[11px] text-[#788E81]">{item.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
