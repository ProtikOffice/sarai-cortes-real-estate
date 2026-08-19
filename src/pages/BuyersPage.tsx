import React from 'react';
import {
  KeyRound,
  Search,
  Calendar,
  FileCheck,
  ShieldCheck,
  HeartHandshake,
  CheckCircle2,
  DollarSign,
  ArrowRight,
  HelpCircle
} from 'lucide-react';
import { MortgageCalculator } from '../components/MortgageCalculator';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/business';

interface BuyersPageProps {
  onNavigate: (page: string) => void;
  onScheduleShowing: () => void;
}

export const BuyersPage: React.FC<BuyersPageProps> = ({
  onNavigate,
  onScheduleShowing,
}) => {
  const buyerSteps = [
    {
      step: '01',
      title: 'Determine Your Requirements & Budget',
      description:
        'Establish your homebuying criteria: desired bedrooms, lot size, school district, commute to Orlando or Lake Nona, and obtain pre-approval from a reputable lender.',
      tips: 'Get pre-approved early so sellers view your offer as credible and competitive.',
    },
    {
      step: '02',
      title: 'Search Properties with Local Insight',
      description:
        'Explore curated listings across St. Cloud, Harmony, Kissimmee, and Lake Nona. Access real-time MLS data and receive instant alerts on newly listed homes.',
      tips: 'Look beyond photos—evaluate neighborhood HOA guidelines, CDD fees, and property taxes.',
    },
    {
      step: '03',
      title: 'Schedule Private Showings',
      description:
        'Tour selected properties in-person or via high-definition video walkthroughs. Sarai coordinates access directly with listing agents to fit your schedule.',
      tips: 'Check the age of major systems like roof, HVAC, and pool equipment during tours.',
    },
    {
      step: '04',
      title: 'Make a Structured & Competitive Offer',
      description:
        'Analyze recent comparable sales in the neighborhood to prepare a strong, well-structured Florida FAR/BAR contract with appropriate contingency terms.',
      tips: 'Include clear financing terms and reasonable inspection timelines.',
    },
    {
      step: '05',
      title: 'Professional Home Inspection',
      description:
        'Hire a licensed Florida home inspector to review the roof, plumbing, electrical, foundation, and 4-point/wind mitigation elements.',
      tips: 'Wind mitigation reports can help reduce your Florida homeowner insurance premiums.',
    },
    {
      step: '06',
      title: 'Contract Negotiation & Due Diligence',
      description:
        'Review inspection findings and negotiate repair requests or seller credits with clear, firm representation from Sarai Cortes.',
      tips: 'Focus on structural, safety, and major mechanical items over minor cosmetic wear.',
    },
    {
      step: '07',
      title: 'Final Walkthrough & Closing Day',
      description:
        'Conduct a final walkthrough to ensure agreed repairs are completed, review the closing disclosure with the title company, sign documents, and receive your keys!',
      tips: 'Always wire closing funds strictly following verified instructions from your title company.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      {/* Header Banner */}
      <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 lg:p-16 border border-slate-800 shadow-2xl relative overflow-hidden">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <KeyRound className="w-3.5 h-3.5" />
            <span>Florida Homebuyer Guide</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Your Complete Guide to Buying a Home in St. Cloud, FL
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
            Navigating the Central Florida real estate market made simple. Follow our 7-step roadmap from initial exploration to receiving the keys to your new home.
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('properties')}
              className="px-7 py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all"
            >
              Find Your Home
            </button>
            <button
              onClick={onScheduleShowing}
              className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 font-semibold text-xs rounded-xl transition-colors"
            >
              Schedule a Showing
            </button>
          </div>
        </div>
      </div>

      {/* 7-Step Roadmap */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
            Proven Roadmap
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 mt-1">
            The 7 Stages of Home Buying
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            Every step is managed with care and transparency by Sarai Cortes.
          </p>
        </div>

        <div className="space-y-4">
          {buyerSteps.map((step) => (
            <div
              key={step.step}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:border-amber-400/80 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-4">
                <span className="font-display text-2xl sm:text-3xl font-bold text-amber-500 font-mono shrink-0">
                  {step.step}
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              <div className="w-full md:w-72 shrink-0 bg-slate-50 p-3.5 rounded-xl border border-slate-100 text-xs text-slate-700">
                <span className="font-bold text-amber-700 block mb-1">Sarai’s Pro Tip:</span>
                <p className="leading-snug text-slate-600">{step.tips}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Mortgage Calculator Section */}
      <div className="space-y-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
            Financial Planning Tool
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 mt-1">
            Estimate Your Monthly Investment
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Calculate your estimated monthly payment including principal, interest, taxes, and insurance.
          </p>
        </div>

        <MortgageCalculator initialPrice={520000} />
      </div>

      {/* Buyer FAQs */}
      <div className="bg-slate-50 rounded-3xl p-8 sm:p-12 border border-slate-200 space-y-6">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h3 className="font-display text-2xl font-bold text-slate-900">
            Frequently Asked Buyer Questions
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Common questions about purchasing real estate in Central Florida
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-slate-700">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <h4 className="font-bold text-slate-900 text-base">
              Do I pay agent commission fees as a buyer?
            </h4>
            <p className="text-slate-600 leading-relaxed">
              In most residential transactions, buyer agent fees and concessions are agreed upon in the purchase agreement between buyer and seller. Sarai explains all representation agreements clearly upfront.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <h4 className="font-bold text-slate-900 text-base">
              What is the difference between an HOA and a CDD fee in Florida?
            </h4>
            <p className="text-slate-600 leading-relaxed">
              An HOA (Homeowners Association) maintains shared community amenities and rules. A CDD (Community Development District) is a bond tax placed on newer subdivisions to finance infrastructure such as roads and utilities.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <h4 className="font-bold text-slate-900 text-base">
              How long does the closing process typically take?
            </h4>
            <p className="text-slate-600 leading-relaxed">
              Standard financed purchases in Florida usually close within 30 to 45 days from executed contract, while cash purchases can often close in 10 to 14 days.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <h4 className="font-bold text-slate-900 text-base">
              Can I tour homes virtually if I am relocating?
            </h4>
            <p className="text-slate-600 leading-relaxed">
              Yes! Sarai provides comprehensive live video walkthroughs, high-resolution photo packages, and detailed neighborhood analyses for out-of-state and international buyers.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 text-center space-y-5 border border-slate-800">
        <h3 className="font-display text-2xl sm:text-3xl font-bold">
          Ready to Start Your Home Search?
        </h3>
        <p className="text-slate-300 text-sm max-w-xl mx-auto">
          Explore available properties in St. Cloud or get in touch directly to set up tailored MLS alerts.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => onNavigate('properties')}
            className="px-7 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow"
          >
            Browse Properties Catalog
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className="px-7 py-3.5 bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 font-semibold text-xs rounded-xl transition-colors"
          >
            Contact Sarai Cortes
          </button>
        </div>
      </div>
    </div>
  );
};
