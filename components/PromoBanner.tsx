import { Gift } from 'lucide-react';

export default function PromoBanner() {
  return (
    <section className="bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 py-4">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <Gift className="w-6 h-6 text-white" />
            <div>
              <h3 className="font-bold text-white text-lg">Welcome Bonus: 100% up to $500</h3>
              <p className="text-primary-100 text-sm">Plus 100 Free Spins on selected slots</p>
            </div>
          </div>
          <button className="px-6 py-2 bg-white text-primary-600 hover:bg-primary-50 rounded-lg font-bold transition-colors whitespace-nowrap">
            Claim Now
          </button>
        </div>
      </div>
    </section>
  );
}
