import { ShieldAlert, Lock } from 'lucide-react';
import { BRAND } from '../config/brand';

export default function DemoEnquiry() {
  return (
    <div className="bg-white rounded-2xl border border-[#DCE2EC] p-5 sm:p-8 shadow-xs">
      <div className="flex items-start gap-3 p-4 rounded-xl bg-[#E3EAFC]/70 border border-[#2855F6]/25 mb-6">
        <ShieldAlert
          className="w-5 h-5 text-[#2855F6] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="text-xs sm:text-sm text-[#171C27]">
          <p className="font-semibold">{BRAND.notices.demoEnquiry}</p>
          <p className="text-[#687386] mt-0.5">
            Controls below are disabled static presentation fields for client and portfolio demonstration only.
          </p>
        </div>
      </div>

      <form
        onSubmit={(e) => e.preventDefault()}
        aria-label="Demonstration product enquiry interface"
        className="space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="demo-full-name"
              className="block text-xs font-semibold text-[#171C27] mb-1.5"
            >
              Full Name
            </label>
            <input
              id="demo-full-name"
              type="text"
              disabled
              placeholder="Demo visitor name (disabled)"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE2EC] bg-[#EDF1F7]/80 text-sm text-[#687386] placeholder:text-[#687386]/75 cursor-not-allowed"
            />
          </div>

          <div>
            <label
              htmlFor="demo-contact-number"
              className="block text-xs font-semibold text-[#171C27] mb-1.5"
            >
              Contact Number
            </label>
            <input
              id="demo-contact-number"
              type="tel"
              disabled
              placeholder="+91 XXXXX XXXXX (disabled)"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE2EC] bg-[#EDF1F7]/80 text-sm text-[#687386] placeholder:text-[#687386]/75 cursor-not-allowed"
            />
          </div>

          <div>
            <label
              htmlFor="demo-email"
              className="block text-xs font-semibold text-[#171C27] mb-1.5"
            >
              Email Address
            </label>
            <input
              id="demo-email"
              type="email"
              disabled
              placeholder="visitor@example.com (disabled)"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE2EC] bg-[#EDF1F7]/80 text-sm text-[#687386] placeholder:text-[#687386]/75 cursor-not-allowed"
            />
          </div>

          <div>
            <label
              htmlFor="demo-category"
              className="block text-xs font-semibold text-[#171C27] mb-1.5"
            >
              Electronics Category
            </label>
            <select
              id="demo-category"
              disabled
              defaultValue="Smartphones"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE2EC] bg-[#EDF1F7]/80 text-sm text-[#687386] cursor-not-allowed"
            >
              <option>Smartphones</option>
              <option>Laptops &amp; Computers</option>
              <option>Smart Televisions</option>
              <option>Home Appliances</option>
              <option>Audio &amp; Gaming</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="demo-product"
              className="block text-xs font-semibold text-[#171C27] mb-1.5"
            >
              Interested Product
            </label>
            <input
              id="demo-product"
              type="text"
              disabled
              placeholder="e.g. Pulse X1 / NovaBook Pro 14"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE2EC] bg-[#EDF1F7]/80 text-sm text-[#687386] placeholder:text-[#687386]/75 cursor-not-allowed"
            />
          </div>

          <div>
            <label
              htmlFor="demo-usage"
              className="block text-xs font-semibold text-[#171C27] mb-1.5"
            >
              Intended Usage
            </label>
            <select
              id="demo-usage"
              disabled
              defaultValue="Work & Productivity"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE2EC] bg-[#EDF1F7]/80 text-sm text-[#687386] cursor-not-allowed"
            >
              <option>Work &amp; Productivity</option>
              <option>Home Entertainment</option>
              <option>Family Appliances</option>
              <option>Study &amp; Gaming</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="demo-features"
              className="block text-xs font-semibold text-[#171C27] mb-1.5"
            >
              Preferred Product Features
            </label>
            <input
              id="demo-features"
              type="text"
              disabled
              placeholder="e.g. Display size, capacity, connectivity"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE2EC] bg-[#EDF1F7]/80 text-sm text-[#687386] placeholder:text-[#687386]/75 cursor-not-allowed"
            />
          </div>

          <div>
            <label
              htmlFor="demo-visit"
              className="block text-xs font-semibold text-[#171C27] mb-1.5"
            >
              Showroom Visit Preference
            </label>
            <select
              id="demo-visit"
              disabled
              defaultValue="Weekday Afternoon (Demo)"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE2EC] bg-[#EDF1F7]/80 text-sm text-[#687386] cursor-not-allowed"
            >
              <option>Weekday Afternoon (Demo)</option>
              <option>Weekend Walkthrough (Demo)</option>
              <option>General Information Only</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="demo-message"
            className="block text-xs font-semibold text-[#171C27] mb-1.5"
          >
            Additional Message
          </label>
          <textarea
            id="demo-message"
            rows={3}
            disabled
            placeholder="Demonstration enquiry notes — no text is captured or submitted."
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE2EC] bg-[#EDF1F7]/80 text-sm text-[#687386] placeholder:text-[#687386]/75 cursor-not-allowed resize-none"
          />
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#171B24]/60 text-white/90 text-sm font-semibold cursor-not-allowed"
          >
            <Lock className="w-4 h-4" aria-hidden="true" />
            <span>Request Product Enquiry — Demo</span>
          </button>
          <span className="font-mono-tech text-[11px] text-[#687386]">
            Static UI Preview • Zero Data Storage
          </span>
        </div>
      </form>
    </div>
  );
}
