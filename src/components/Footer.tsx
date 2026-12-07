import { useState } from 'react';
import { X } from 'lucide-react';
import { NewsEventSubmenu } from './Navbar';

type PolicyModalType = 'privacy' | 'terms' | null;

interface FooterProps {
  onSelectNewsCategory?: (category: NewsEventSubmenu) => void;
}

export function Footer({ onSelectNewsCategory }: FooterProps) {
  const [policyModal, setPolicyModal] = useState<PolicyModalType>(null);

  return (
    <footer className="bg-[#5B1626] border-t border-[#47101D] text-white/85">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          <div className="lg:col-span-4 space-y-3">
            <div className="text-lg font-bold tracking-tight whitespace-nowrap">
              <span className="text-white">We</span>
              <span className="text-[#E2B75B]">Dream Consultancy</span>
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
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 text-sm text-white/85">
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-white">Firm</div>
                <ul className="space-y-2">
                  <li>
                    <a href="#top" className="hover:text-[#E2B75B] transition-colors">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="#about-us" className="hover:text-[#E2B75B] transition-colors">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a href="#leadership" className="hover:text-[#E2B75B] transition-colors">
                      Leadership
                    </a>
                  </li>
                  <li>
                    <a href="#news-events" className="hover:text-[#E2B75B] transition-colors">
                      News &amp; Events
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-white">Core Values</div>
                <ul className="space-y-2">
                  <li>
                    <a href="#core-values" className="hover:text-[#E2B75B] transition-colors">
                      Core Values
                    </a>
                  </li>
                  <li>
                    <a href="#mission" className="hover:text-[#E2B75B] transition-colors">
                      Mission
                    </a>
                  </li>
                  <li>
                    <a href="#vision" className="hover:text-[#E2B75B] transition-colors">
                      Vision
                    </a>
                  </li>
                  <li>
                    <a href="#goals" className="hover:text-[#E2B75B] transition-colors">
                      Goals
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-white">Services</div>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="#human-resource-consultancy"
                      className="hover:text-[#E2B75B] transition-colors"
                    >
                      Human Resource &amp; Consultancy
                    </a>
                  </li>
                  <li>
                    <a href="#hr-consultancy" className="hover:text-[#E2B75B] transition-colors">
                      HR &amp; Consultancy
                    </a>
                  </li>
                  <li>
                    <a href="#event-management" className="hover:text-[#E2B75B] transition-colors">
                      Event Management
                    </a>
                  </li>
                  <li>
                    <a href="#capabilities" className="hover:text-[#E2B75B] transition-colors">
                      Capabilities
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-white">News &amp; Events</div>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="#news-events"
                      onClick={() => onSelectNewsCategory?.('current-affairs')}
                      className="hover:text-[#E2B75B] transition-colors"
                    >
                      Current Affairs
                    </a>
                  </li>
                  <li>
                    <a
                      href="#news-events"
                      onClick={() => onSelectNewsCategory?.('business-relations')}
                      className="hover:text-[#E2B75B] transition-colors"
                    >
                      Business Relations
                    </a>
                  </li>
                  <li>
                    <a
                      href="#news-events"
                      onClick={() => onSelectNewsCategory?.('conference')}
                      className="hover:text-[#E2B75B] transition-colors"
                    >
                      Conference
                    </a>
                  </li>
                  <li>
                    <a
                      href="#news-events"
                      onClick={() => onSelectNewsCategory?.('training')}
                      className="hover:text-[#E2B75B] transition-colors"
                    >
                      Training
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-white">Contact Us</div>
                <ul className="space-y-2">
                  <li>
                    <a href="#contact-us" className="hover:text-[#E2B75B] transition-colors">
                      Contact Us
                    </a>
                  </li>
                  <li>
                    <a href="#consultation" className="hover:text-[#E2B75B] transition-colors">
                      Book Consultation
                    </a>
                  </li>
                  <li>
                    <a href="#site-map" className="hover:text-[#E2B75B] transition-colors">
                      Site Map
                    </a>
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
