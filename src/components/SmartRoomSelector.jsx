import { useState } from 'react';
import { Home, Cpu, Info } from 'lucide-react';
import { SMART_ROOMS } from '../data/smartRooms';

export default function SmartRoomSelector() {
  const [activeRoomId, setActiveRoomId] = useState(SMART_ROOMS[0].id);

  const activeRoom =
    SMART_ROOMS.find((room) => room.id === activeRoomId) || SMART_ROOMS[0];

  return (
    <div className="space-y-6">
      {/* Room Selector Tabs */}
      <div
        role="tablist"
        aria-label="Smart living residential zones"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {SMART_ROOMS.map((room) => {
          const active = room.id === activeRoom.id;
          return (
            <button
              key={room.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveRoomId(room.id)}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer leo-focus ${
                active
                  ? 'bg-[#2855F6] border-[#2855F6] text-white shadow-md'
                  : 'bg-white border-[#DCE2EC] text-[#171C27] hover:border-[#2855F6]/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <Home
                  className={`w-4 h-4 ${
                    active ? 'text-[#C9F36B]' : 'text-[#2855F6]'
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`font-mono-tech text-[10px] uppercase tracking-wider ${
                    active ? 'text-white/80' : 'text-[#687386]'
                  }`}
                >
                  Zone
                </span>
              </div>
              <p className="mt-2 font-heading font-bold text-sm sm:text-base">
                {room.name}
              </p>
              <p
                className={`mt-0.5 text-xs ${
                  active ? 'text-white/85' : 'text-[#687386]'
                }`}
              >
                {room.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Main Lifestyle Environment Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-white rounded-2xl border border-[#DCE2EC] overflow-hidden shadow-xs">
        <div
          className="lg:col-span-7 relative min-h-[280px] sm:min-h-[380px] bg-[#0D1118]"
          data-aos="fade-in"
        >
          <img
            key={activeRoom.id}
            src={activeRoom.image}
            alt={activeRoom.alt}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0D1118]/80 via-transparent to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="inline-block px-2.5 py-1 rounded-md bg-[#0D1118]/85 border border-white/15 font-mono-tech text-[11px] uppercase tracking-wider text-[#C9F36B]">
                {activeRoom.subtitle}
              </span>
              <h3 className="mt-2 font-heading text-xl sm:text-2xl font-bold text-white">
                {activeRoom.name}
              </h3>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between gap-5">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-wider text-[#2855F6] font-medium">
              Connected Environment Concepts
            </p>
            <p className="mt-2 text-sm sm:text-[15px] text-[#687386] leading-relaxed">
              {activeRoom.description}
            </p>

            <div className="mt-5 space-y-3">
              {activeRoom.devices.map((device) => (
                <div
                  key={device.name}
                  className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-[#F8F9FC] border border-[#DCE2EC]"
                >
                  <div className="flex items-start gap-2.5">
                    <Cpu
                      className="w-4 h-4 text-[#2855F6] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-heading font-semibold text-sm text-[#171C27]">
                        {device.name}
                      </h4>
                      <p className="text-xs text-[#687386] mt-0.5">
                        {device.role}
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#E3EAFC] text-[#2855F6] font-mono-tech text-[10px] uppercase tracking-wider shrink-0">
                    {device.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-2 text-xs text-[#687386] pt-3 border-t border-[#DCE2EC]">
            <Info className="w-4 h-4 text-[#2855F6] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              Static demonstration showcase only. No live device pairing, network scanning or active home automation control is performed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
