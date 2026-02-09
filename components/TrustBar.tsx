
import React from 'react';
import { ShieldCheck, Lock, Mail, RefreshCw } from 'lucide-react';

const TrustBar: React.FC = () => {
  return (
    <div className="py-12 border-y border-white/5 bg-white/[0.02] relative z-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
              <ShieldCheck className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <p className="font-bold text-sm">Secure Payment</p>
              <p className="text-xs text-white/30 uppercase tracking-tighter">Verified SSL</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
              <Mail className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="font-bold text-sm">Instant Delivery</p>
              <p className="text-xs text-white/30 uppercase tracking-tighter">Direct to Email</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/20">
              <RefreshCw className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="font-bold text-sm">Lifetime Access</p>
              <p className="text-xs text-white/30 uppercase tracking-tighter">One-time Payment</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-12 h-12 rounded-full bg-sky-500/10 flex items-center justify-center border border-sky-500/20">
              <Lock className="w-6 h-6 text-sky-400" />
            </div>
            <div>
              <p className="font-bold text-sm">Commercial Use</p>
              <p className="text-xs text-white/30 uppercase tracking-tighter">Licensed Assets</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustBar;
