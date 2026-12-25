import React from 'react';
import { RotateCcw, X } from 'lucide-react';
import {
  ALL_AIRCRAFT,
  ALL_CABINS,
  ALL_REGIONS,
  ALL_YEARS,
  CabinClass,
  FilterState,
  RouteType,
} from '../data/airlineData';

export type NavPage =
  | 'Executive Overview'
  | 'Revenue & Traffic'
  | 'Routes & Fleet'
  | 'Delays & OTP'
  | 'Customer Experience'
  | 'Python Project';

export const NAV_PAGES: NavPage[] = [
  'Executive Overview',
  'Revenue & Traffic',
  'Routes & Fleet',
  'Delays & OTP',
  'Customer Experience',
  'Python Project',
];

interface SidebarProps {
  activePage: NavPage;
  onSelectPage: (page: NavPage) => void;
  filters: FilterState;
  onChangeFilters: (next: FilterState) => void;
  onResetFilters: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function toggleItem<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
}

export const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  onSelectPage,
  filters,
  onChangeFilters,
  onResetFilters,
  mobileOpen,
  onCloseMobile,
}) => {
  const isPythonView = activePage === 'Python Project';

  const content = (
    <div className="flex flex-col h-full px-5 py-5 overflow-y-auto">
      <div className="flex items-start justify-between pb-4 border-b border-[#64152B]/10">
        <div>
          <p className="font-display text-[25px] font-bold tracking-[0.12em] text-[#D71920] leading-none">
            AIR INDIA
          </p>
          <p className="text-[11px] text-[#78716C] mt-1">
            Analytics · Simulated Data
          </p>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden p-1.5 rounded-lg text-[#64152B] hover:bg-[#64152B]/8 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav aria-label="Dashboard pages" className="mt-4 space-y-0.5">
        <p className="text-[11px] font-semibold text-[#78716C] px-2.5 mb-1.5 tracking-[0.02em]">
          Navigation
        </p>
        {NAV_PAGES.map((page) => {
          const active = activePage === page;
          return (
            <button
              key={page}
              type="button"
              onClick={() => {
                onSelectPage(page);
                onCloseMobile();
              }}
              aria-current={active ? 'page' : undefined}
              className={`w-full text-left px-3 py-2 rounded-xl text-[13px] font-medium whitespace-nowrap transition-all cursor-pointer ${
                active
                  ? 'btn-brand font-semibold'
                  : 'text-[#64152B] hover:bg-[#A30D2D]/8'
              }`}
            >
              {page}
            </button>
          );
        })}
      </nav>

      {!isPythonView && (
        <div className="mt-4 pt-4 border-t border-[#64152B]/10 space-y-3.5 flex-1">
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-bold text-[#64152B]">Global Filters</p>
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#A30D2D] hover:text-[#D71920] cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>

          {/* Year filter */}
          <div>
            <p className="text-[11px] font-semibold text-[#78716C] mb-1.5">Year</p>
            <div className="flex flex-wrap gap-1.5">
              {ALL_YEARS.map((yr) => {
                const selected = filters.years.includes(yr);
                return (
                  <button
                    key={yr}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      onChangeFilters({
                        ...filters,
                        years: toggleItem(filters.years, yr),
                      })
                    }
                    className={`font-num px-2.5 py-1 rounded-lg text-[11.5px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-[#A30D2D]/12 text-[#64152B] border-[#A30D2D]/45 font-semibold'
                        : 'bg-white/60 text-[#78716C] border-[#64152B]/10 hover:border-[#A30D2D]/30'
                    }`}
                  >
                    {yr}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Route type filter */}
          <div>
            <label htmlFor="route-type-select" className="block text-[11px] font-semibold text-[#78716C] mb-1.5">
              Route Type
            </label>
            <select
              id="route-type-select"
              value={filters.routeType}
              onChange={(e) =>
                onChangeFilters({
                  ...filters,
                  routeType: e.target.value as 'All' | RouteType,
                })
              }
              className="w-full rounded-xl bg-white/90 border border-[#64152B]/15 px-3 py-1.5 text-[12.5px] font-medium text-[#64152B] focus:border-[#D71920] cursor-pointer"
            >
              <option value="All">All Routes</option>
              <option value="Domestic">Domestic</option>
              <option value="International">International</option>
            </select>
          </div>

          {/* Region filter */}
          <div>
            <p className="text-[11px] font-semibold text-[#78716C] mb-1.5">Region</p>
            <div className="flex flex-wrap gap-1.5">
              {ALL_REGIONS.map((reg) => {
                const selected = filters.regions.includes(reg);
                return (
                  <button
                    key={reg}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      onChangeFilters({
                        ...filters,
                        regions: toggleItem(filters.regions, reg),
                      })
                    }
                    className={`px-2 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-[#A30D2D]/12 text-[#64152B] border-[#A30D2D]/45 font-semibold'
                        : 'bg-white/60 text-[#78716C] border-[#64152B]/10 hover:border-[#A30D2D]/30'
                    }`}
                  >
                    {reg}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cabin class filter */}
          <div>
            <p className="text-[11px] font-semibold text-[#78716C] mb-1.5">Cabin Class</p>
            <div className="flex flex-wrap gap-1.5">
              {ALL_CABINS.map((cabin: CabinClass) => {
                const selected = filters.cabins.includes(cabin);
                return (
                  <button
                    key={cabin}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      onChangeFilters({
                        ...filters,
                        cabins: toggleItem(filters.cabins, cabin),
                      })
                    }
                    className={`px-2 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-[#A30D2D]/12 text-[#64152B] border-[#A30D2D]/45 font-semibold'
                        : 'bg-white/60 text-[#78716C] border-[#64152B]/10 hover:border-[#A30D2D]/30'
                    }`}
                  >
                    {cabin}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Aircraft filter */}
          <div>
            <p className="text-[11px] font-semibold text-[#78716C] mb-1.5">Aircraft Type</p>
            <div className="flex flex-wrap gap-1.5">
              {ALL_AIRCRAFT.map((ac) => {
                const selected = filters.aircraftTypes.includes(ac);
                return (
                  <button
                    key={ac}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      onChangeFilters({
                        ...filters,
                        aircraftTypes: toggleItem(filters.aircraftTypes, ac),
                      })
                    }
                    className={`font-num px-2 py-1 rounded-lg text-[10.5px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-[#D71920]/10 text-[#64152B] border-[#D71920]/45 font-semibold'
                        : 'bg-white/60 text-[#78716C] border-[#64152B]/10 hover:border-[#D71920]/30'
                    }`}
                  >
                    {ac}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {isPythonView && (
        <div className="mt-6 pt-5 border-t border-[#64152B]/10 text-[12px] text-[#78716C] leading-relaxed">
          <p className="font-semibold text-[#64152B] mb-1.5">Pure Python Project</p>
          <p>
            Every chart, KPI, CSS rule, and filter in this dashboard is available as beginner-friendly Streamlit code ready to run in VS Code.
          </p>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop persistent frosted sidebar */}
      <aside className="hidden lg:block w-[272px] shrink-0 glass-sidebar sticky top-0 h-screen">
        {content}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            aria-hidden="true"
            onClick={onCloseMobile}
            className="absolute inset-0 bg-[#64152B]/35 backdrop-blur-[2px]"
          />
          <aside className="relative z-10 w-[290px] max-w-[85vw] h-full glass-sidebar shadow-2xl">
            {content}
          </aside>
        </div>
      )}
    </>
  );
};
