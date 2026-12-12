import { useState } from 'react';
import { X } from 'lucide-react';
import { NavView } from '../types/navigation';

type PolicyModalType = 'privacy' | 'terms' | null;

interface FooterProps {
  onNavigate: (view: NavView, submenuId?: string | null) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [policyModal, setPolicyModal] = useState<PolicyModalType>(null);

  return (
    <footer className="bg-[#5B1626] border-t border-[#47101D] text-white/85">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          <div className="lg:col-span-4 space-y-3">
            <div className="text-lg font-bold tracking-tight whitespace-nowrap">
              <span className="text-white">We</span>
              <span className="text-[#E2B75B]">Dream</span>{' '}
              <span className="text-white">Consultancy</span>
            </div>
            <p className="text-sm text-white/80 max-w-sm leading-relaxed">
              Corporate human capital consultancy and retained executive search firm partnering with
              growth-stage and listed enterprises.
            </p>
            <div className="text-xs text-[#E2B75B] font-medium pt-1 font-mono tabular-nums">
              <a href="tel:+251954353624" className="hover:underline">
                +251954353624
              </a>{' '}
              <span aria-hidden="true">·</span>{' '}
              <a href="mailto:info@wedreameth.com" className="hover:underline">
                info@wedreameth.com
              </a>
            </div>
            <div className="pt-2 space-y-1 text-sm text-white/85">
              <div>
                <span className="font-medium text-white">Addis Ababa:</span> Arat Killo
              </div>
              <div className="font-mono tabular-nums text-xs text-white/80">
                <span className="font-sans font-medium text-white">Mobile:</span> +251954353624{' '}
                <span aria-hidden="true" className="text-[#E2B75B]">
                  ·
                </span>{' '}
                <span className="font-sans font-medium text-white">Email:</span>{' '}
                <a
                  href="mailto:info@wedreameth.com"
                  className="hover:text-[#E2B75B] transition-colors"
                >
                  info@wedreameth.com
                </a>
              </div>
            </div>
          </div>

          <div id="site-map" className="scroll-mt-24 lg:col-span-8">
            <div className="text-xs font-semibold text-[#E2B75B] mb-4">Site Map</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm text-white/85">
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-white">Firm</div>
                <ul className="space-y-2">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('home', null)}
                      className="text-left hover:text-[#E2B75B] transition-colors cursor-pointer"
                    >
                      Home
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('about-us', null)}
                      className="text-left hover:text-[#E2B75B] transition-colors cursor-pointer"
                    >
                      About Us
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('volunteering-internships', null)}
                      className="text-left hover:text-[#E2B75B] transition-colors cursor-pointer"
                    >
                      Volunteering &amp; Internships
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('volunteering-internships', 'apply-now')}
                      className="text-left hover:text-[#E2B75B] transition-colors cursor-pointer"
                    >
                      Apply Now
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('looking-for-employer', null)}
                      className="text-left hover:text-[#E2B75B] transition-colors cursor-pointer"
                    >
                      Looking for Employer
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('sign-up', null)}
                      className="text-left hover:text-[#E2B75B] transition-colors cursor-pointer"
                    >
                      Sign Up
                    </button>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-white">Services</div>
                <ul className="space-y-2">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('services', 'hr-consultancy')}
                      className="text-left hover:text-[#E2B75B] transition-colors cursor-pointer"
                    >
                      HR &amp; Consultancy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('services', 'event-management')}
                      className="text-left hover:text-[#E2B75B] transition-colors cursor-pointer"
                    >
                      Event Management
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('services', 'wedream-youth-schools')}
                      className="text-left hover:text-[#E2B75B] transition-colors cursor-pointer"
                    >
                      WeDream Youth &amp; Schools
                    </button>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-white">News &amp; Events</div>
                <ul className="space-y-2">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('news-events', 'current-affairs')}
                      className="text-left hover:text-[#E2B75B] transition-colors cursor-pointer"
                    >
                      Current Affairs
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('news-events', 'business-relations')}
                      className="text-left hover:text-[#E2B75B] transition-colors cursor-pointer"
                    >
                      Business Relations
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('news-events', 'conference')}
                      className="text-left hover:text-[#E2B75B] transition-colors cursor-pointer"
                    >
                      Conference
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('news-events', 'training')}
                      className="text-left hover:text-[#E2B75B] transition-colors cursor-pointer"
                    >
                      Training
                    </button>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-white">Contact Us</div>
                <ul className="space-y-2">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('contact-us', 'contact-us')}
                      className="text-left hover:text-[#E2B75B] transition-colors cursor-pointer"
                    >
                      Contact Us
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('site-map', 'site-map')}
                      className="text-left hover:text-[#E2B75B] transition-colors cursor-pointer"
                    >
                      Site Map
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/75">
          <div>&copy; 2026 WeDream Consultancy. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setPolicyModal('privacy')}
              className="hover:text-[#E2B75B] transition-colors cursor-pointer"
            >
              Confidentiality &amp; Privacy
            </button>
            <button
              type="button"
              onClick={() => setPolicyModal('terms')}
              className="hover:text-[#E2B75B] transition-colors cursor-pointer"
            >
              Engagement Terms
            </button>
          </div>
        </div>
      </div>

      {policyModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1A36]/60 p-4"
        >
          <div className="bg-white border border-slate-200 rounded-lg max-w-lg w-full p-6 sm:p-8 shadow-lg">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <h3 id="policy-modal-title" className="text-lg font-semibold text-[#10254D]">
                {policyModal === 'privacy'
                  ? 'Client & Candidate Confidentiality'
                  : 'Retained Engagement Standards'}
              </h3>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={() => setPolicyModal(null)}
                className="p-1 text-slate-500 hover:text-[#6B1D2F] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm text-slate-600 leading-relaxed">
              {policyModal === 'privacy' ? (
                <>
                  <p>
                    WeDream Consultancy processes client workforce diagnostics and
                    executive search briefs under strict mutual non-disclosure protocols compliant
                    with UK GDPR, Swiss FADP, and US corporate privacy standards.
                  </p>
                  <p>
                    Diagnostic parameters submitted through our intake form are reviewed solely by
                    the assigned managing partners to prepare your consultation agenda.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All executive search mandates carry a 12-month candidate retention guarantee
                    and clear off-limits commitments protecting existing client organizations from
                    reciprocal solicitation.
                  </p>
                  <p>
                    Internal talent architecture engagements operate on fixed-phase advisory scopes
                    with defined board deliverables at weeks 4, 8, and 12.
                  </p>
                </>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="px-4 py-2 text-sm font-medium text-white bg-[#10254D] hover:bg-[#173366] rounded-md transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
