import React, { useState } from "react";
import { Check, Star, ShieldCheck, Sparkles, X } from "lucide-react";
import { PassPlan, MemberProfile } from "../types";

interface PassTabProps {
  plans: PassPlan[];
  profile: MemberProfile;
  onUpgradeProfile: (eligible: boolean) => void;
}

export default function PassTab({ plans, profile, onUpgradeProfile }: PassTabProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");
  const [selectedPlanDetails, setSelectedPlanDetails] = useState<PassPlan | null>(null);
  const [checkoutStep, setCheckoutStep] = useState<"none" | "summary" | "processing" | "success">("none");
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const calculateDiscount = (price: number) => {
    return billingCycle === "annual" ? price : Math.round(price * 1.25);
  };

  const handleCheckoutInitiate = (plan: PassPlan) => {
    setSelectedPlanDetails(plan);
    setCheckoutStep("summary");
  };

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === "FIT2026") {
      setPromoApplied(true);
      alert("Promo Code FIT2026 applied successfully! Extra 10% off.");
    } else {
      alert("Invalid Code. Try using code: FIT2026 for a special discount!");
    }
  };

  const handleConfirmPurchase = () => {
    setCheckoutStep("processing");
    setTimeout(() => {
      setCheckoutStep("success");
      onUpgradeProfile(true);
    }, 2000);
  };

  return (
    <div className="relative pt-24 px-4 md:px-8 max-w-7xl mx-auto pb-12 select-none bg-black">
      {/* Background Energy Glows */}
      <div className="energy-glow bg-brand-pink w-[400px] h-[400px] top-[10%] left-[-150px] opacity-15 animate-pulse" />
      <div className="energy-glow bg-brand-yellow w-[300px] h-[300px] bottom-[10%] right-[-100px] opacity-10 animate-pulse" style={{ animationDelay: "1.5s" }} />

      {/* 6a. Section Header Reveal */}
      <div className="text-center mb-12 reveal">
        <h2 className="font-display text-5xl md:text-7xl lg:text-8xl text-white uppercase leading-none">
          CHOOSE YOUR CULT PASS
        </h2>
        <p className="font-sans text-neutral-400 text-sm md:text-base mt-2 max-w-lg mx-auto">
          Unlock limitless potential with ultimate access to elite facilities, boutique studios, and pro coaching worldwide.
        </p>

        {/* 6b. Toggle Switch */}
        <div className="flex items-center justify-center gap-3 mt-8">
          <button 
            onClick={() => setBillingCycle("monthly")}
            className={`text-xs font-sans font-bold uppercase transition-all px-3 py-1.5 rounded-full ${
              billingCycle === "monthly" ? "bg-white/10 text-brand-yellow" : "text-neutral-500 hover:text-neutral-400"
            }`}
          >
            MONTHLY BILLING
          </button>
          
          <button 
            onClick={() => setBillingCycle(billingCycle === "monthly" ? "annual" : "monthly")}
            className="w-12 h-6 rounded-full p-0.5 bg-neutral-900 border border-white/10 transition-colors focus:outline-none relative"
            aria-label="Toggle Billing Cycle"
          >
            <div className={`w-5 h-5 rounded-full bg-brand-yellow transition-transform duration-300 ${billingCycle === "annual" ? "translate-x-6" : "translate-x-0"}`} />
          </button>

          <button 
            onClick={() => setBillingCycle("annual")}
            className={`text-xs font-sans font-bold uppercase transition-all px-3 py-1.5 rounded-full flex items-center gap-1.5 ${
              billingCycle === "annual" ? "bg-white/10 text-brand-yellow" : "text-neutral-500 hover:text-neutral-400"
            }`}
          >
            <span>ANNUAL PASSPORT</span>
            <span className="bg-brand-green/20 text-brand-green text-[10px] uppercase font-extrabold py-0.5 px-2 rounded-full border border-brand-green/30">
              Save 25%
            </span>
          </button>
        </div>
      </div>

      {/* 6c. Pricing Grid (Scroll Reveal - Left/Right coming together) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12 stagger">
        
        {plans.map((plan) => {
          const isElite = plan.id === "elite";
          const finalPrice = calculateDiscount(isElite ? plan.priceAnnualMonthly : plan.priceAnnualMonthly);
          const animClass = isElite ? "reveal-right elite" : "reveal-left";
          
          return (
            <div 
              key={plan.id}
              className={`plan-card glass-card p-6 md:p-8 flex flex-col justify-between rounded-3xl relative overflow-hidden transition-all duration-300 ${animClass} ${
                isElite 
                  ? "lg:col-span-8 border-brand-yellow/30 lg:flex-row gap-8 items-start lg:items-center" 
                  : "lg:col-span-4 border-white/5"
              }`}
            >
              {/* Core Details Panel */}
              <div className="flex-1 w-full z-10">
                {isElite && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-yellow/15 border border-brand-yellow/30 text-brand-yellow text-[10px] font-bold uppercase tracking-wider rounded-full mb-4 animate-pulse">
                    <Star size={10} fill="currentColor" />
                    <span>Most Popular Unlimited Plan</span>
                  </div>
                )}

                <h3 className="font-display text-4xl text-white uppercase tracking-wider mb-2">
                  {plan.name}
                </h3>
                <p className="font-sans text-xs text-neutral-400 mb-6 max-w-sm">
                  {plan.tagline}
                </p>

                {/* 6f. Feature Specifications Checklist (Staggered bullets) */}
                <ul className="space-y-3.5 feature-list select-none">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-neutral-300 font-sans">
                      <div className="w-4 h-4 rounded-full bg-brand-green/20 border border-brand-green/30 flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={10} className="text-brand-green font-bold" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Checkout & Starting Pricing Column */}
              <div className="shrink-0 w-full lg:w-auto flex flex-col items-center lg:items-end justify-center z-10 border-t border-white/5 lg:border-t-0 pt-6 lg:pt-0 mt-6 lg:mt-0">
                
                {/* 6e. Price Display container is dynamically keyed by cycle to trigger fade crossfades */}
                <div key={billingCycle} className="text-center lg:text-right mb-6 animate-fade-in">
                  <span className="font-sans text-xs text-neutral-400 uppercase tracking-widest block mb-1">
                    {billingCycle === "annual" ? "Starting Annual Cost" : "Standard Monthly Plan"}
                  </span>
                  
                  <div className="font-display text-4xl md:text-5xl text-brand-yellow leading-none flex items-start justify-center lg:justify-end">
                    <span className="text-2xl mt-1.5 mr-0.5">₹</span>
                    <span>{finalPrice.toLocaleString()}</span>
                  </div>
                  
                  <span className="font-sans text-[10px] text-neutral-500 block mt-1">
                    / month (Billed as {billingCycle === "annual" ? "₹" + (finalPrice * 12).toLocaleString() + " annually" : "monthly cycle"})
                  </span>
                </div>

                <button 
                  onClick={() => handleCheckoutInitiate(plan)}
                  className={`w-full lg:w-auto px-8 py-3 rounded-full font-condensed font-bold text-sm uppercase tracking-widest hover:scale-95 duration-200 transition-all btn-primary ${
                    isElite 
                      ? "golden-gradient-bg text-black shadow-[0_4px_24px_rgba(255,220,24,0.25)]" 
                      : "bg-neutral-800 hover:bg-neutral-700 text-white border border-white/10"
                  }`}
                >
                  {isElite ? "Buy Elite Pass" : "Select Pro"}
                </button>
              </div>

            </div>
          );
        })}

      </div>

      {/* Security Assurance footer notes */}
      <div className="max-w-3xl mx-auto text-center bg-neutral-900/20 p-5 rounded-2xl border border-white/5 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs font-sans text-neutral-400 reveal">
        <ShieldCheck className="text-brand-green shrink-0 animate-pulse" size={24} />
         <p className="text-neutral-500 leading-normal sm:text-left">
          All memberships come with a <span className="text-neutral-300 font-medium">Free 3-Day Trial</span> cancellation policy. Cancel anytime in self-care settings without any credit lock-in period. Included sports fields booked via matching schedules.
        </p>
      </div>

      {/* INTERACTIVE BILLING CHECKOUT MODAL */}
      {checkoutStep !== "none" && selectedPlanDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000000]/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-brand-surface border border-white/10 rounded-2xl overflow-hidden p-6 relative animate-fade-up">
            
            <button 
              onClick={() => setCheckoutStep("none")}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white"
              title="Close Checkout"
            >
              <X size={20} />
            </button>

            {/* Step 1: Order Summary */}
            {checkoutStep === "summary" && (
              <div>
                <div className="flex items-center gap-1 text-brand-yellow font-condensed text-xs font-bold uppercase tracking-wider mb-2">
                  <Sparkles size={12} />
                  <span>Secure Order Checklist</span>
                </div>

                <h3 className="font-display text-2xl text-white uppercase tracking-wider mb-4 border-b border-white/5 pb-2">
                  ORDER SUMMARY
                </h3>

                <div className="space-y-3 font-sans text-xs mb-6">
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Selected Plan:</span>
                    <span className="text-white font-bold">{selectedPlanDetails.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Billing Period:</span>
                    <span className="text-white uppercase font-bold">{billingCycle} Premium</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Monthly breakdown:</span>
                    <span className="text-white font-bold">₹{calculateDiscount(selectedPlanDetails.priceAnnualMonthly).toLocaleString()}/mo</span>
                  </div>
                  <div className="flex justify-between border-t border-white/5 pt-3 text-sm">
                    <span className="text-neutral-300">Annual base total:</span>
                    <span className="text-brand-yellow font-bold">
                      ₹{(calculateDiscount(selectedPlanDetails.priceAnnualMonthly) * (billingCycle === "annual" ? 12 : 1)).toLocaleString()}
                    </span>
                  </div>

                  {promoApplied && (
                    <div className="flex justify-between text-brand-green font-bold text-xs bg-brand-green/10 p-2 rounded border border-brand-green/20">
                      <span>Promo Applied (FIT2026):</span>
                      <span>-10% Off</span>
                    </div>
                  )}
                </div>

                {/* Promo Code Fields */}
                <div className="flex gap-2 mb-6">
                  <input 
                    type="text" 
                    placeholder="ENTER PROMO CODE (e.g. FIT2026)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1 bg-neutral-900 text-white rounded px-3 py-1.5 text-xs font-sans tracking-wider border border-white/10 uppercase focus:border-brand-yellow focus:outline-none"
                  />
                  <button 
                    onClick={handleApplyPromo}
                    className="bg-neutral-800 text-white font-condensed text-xs font-bold uppercase py-1 px-4 rounded hover:bg-neutral-700"
                  >
                    Apply
                  </button>
                </div>

                {/* Security Badge and Terms confirmation */}
                <p className="text-[10px] text-neutral-500 font-sans mb-6 text-center">
                  By clicking buy now, you agree to premium safety terms. Verified secure 3D payment protocols inside.
                </p>

                <div className="flex gap-3">
                  <button 
                    onClick={() => setCheckoutStep("none")}
                    className="flex-1 bg-transparent border border-white/10 text-neutral-400 py-2.5 rounded-full font-condensed text-xs font-bold uppercase"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleConfirmPurchase}
                    className="flex-1 golden-gradient-bg text-black py-2.5 rounded-full font-condensed text-xs font-bold uppercase tracking-wider shadow-[0_4px_16px_rgba(255,220,24,0.3)]"
                  >
                    Buy Passport Now
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Processing state */}
            {checkoutStep === "processing" && (
              <div className="py-12 text-center flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full border-2 border-brand-yellow border-t-transparent animate-spin" />
                <p className="font-condensed text-lg font-bold uppercase tracking-widest text-white">
                  Verifying Secure Token...
                </p>
                <p className="font-sans text-xs text-neutral-400">
                  Please wait while we verify your purchase credentials with Cult Network. Do not exit...
                </p>
              </div>
            )}

            {/* Step 3: Success state */}
            {checkoutStep === "success" && (
              <div className="py-6 text-center flex flex-col items-center gap-4 animate-fade-up">
                <div className="w-16 h-16 rounded-full bg-brand-green/20 border border-brand-green/40 flex items-center justify-center text-brand-green mb-2">
                  <ShieldCheck size={36} />
                </div>
                <h3 className="font-display text-3xl text-brand-green uppercase tracking-wider">
                  SUCCESSFULLY UPGRADED
                </h3>
                <p className="font-sans text-xs text-neutral-300">
                  Congratulations, you are now an active member of <span className="font-bold text-white">{selectedPlanDetails.name}</span>!
                </p>
                <p className="font-sans text-[11px] text-neutral-500 leading-normal max-w-xs mt-2">
                  Your workout booking slot allocation is upgraded, streak meters initialized, and guest pass count updated to your digital wallet. See you in the studio!
                </p>
                
                <button 
                  onClick={() => {
                    setCheckoutStep("none");
                    setSelectedPlanDetails(null);
                  }}
                  className="mt-6 w-full py-2.5 rounded-full bg-brand-yellow text-black font-condensed text-xs font-bold uppercase tracking-widest"
                >
                  Start Booking classes
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
