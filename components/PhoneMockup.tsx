"use client";

interface PhoneMockupProps {
  className?: string;
  scale?: number;
}

const messages = [
  { from: "teacher", name: "Ms. Rivera",  text: "Great job on today's quiz, Alex!",      time: "2:14 PM" },
  { from: "parent",  name: "You",         text: "Thank you! He worked so hard.",           time: "2:16 PM" },
  { from: "teacher", name: "Ms. Rivera",  text: "Field trip permission slip due Friday.", time: "2:17 PM" },
  { from: "school",  name: "Bloomz",      text: "Alex earned 15 PBIS points today!",      time: "2:20 PM" },
];

const notifications = [
  { label: "Message from Teacher",      color: "#7ceeff" },
  { label: "Newsletter: Oct Edition",   color: "#ff6b6b" },
  { label: "Event: Fall Festival Fri",  color: "#4be39a" },
];

export default function PhoneMockup({ className = "", scale = 1 }: PhoneMockupProps) {
  return (
    <div
      className={`relative ${className}`}
      style={{ transform: `scale(${scale})`, transformOrigin: "top center" }}
    >
      {/* Outer phone shell */}
      <div
        className="relative mx-auto rounded-[48px] overflow-hidden"
        style={{
          width: 260,
          height: 520,
          background: "linear-gradient(160deg, #0f1e30 0%, #06101f 100%)",
          border: "8px solid #1a2d40",
          boxShadow:
            "0 0 0 1px rgba(124,238,255,0.14), 0 40px 80px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.06)",
        }}
      >
        {/* Screen gradient */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(160deg, #0d1e30 0%, #06101f 100%)" }}
        />

        {/* Scanline effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute left-0 right-0 h-24 animate-scanline"
            style={{
              background: "linear-gradient(to bottom, transparent, rgba(124,238,255,0.04), transparent)",
              opacity: 1,
            }}
          />
        </div>

        {/* Top glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-16 blur-2xl pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(75,227,154,0.15), transparent)" }}
        />

        {/* Status bar */}
        <div className="relative z-10 flex items-center justify-between px-6 pt-4 pb-2">
          <span className="text-white/55 text-[10px] font-semibold">9:41</span>
          <div className="w-20 h-5 bg-black rounded-full" />
          <div className="flex items-center gap-1">
            <div className="flex gap-0.5 items-end h-3">
              {[2, 3, 4, 3.5].map((h, i) => (
                <div key={i} className="w-0.5 bg-white/55 rounded-full" style={{ height: `${h * 3}px` }} />
              ))}
            </div>
            <svg className="w-3 h-3 text-white/55 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 0 1 7.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 0 1 1.06 0Z" />
            </svg>
            <div className="relative w-5 h-2.5 rounded-sm border border-white/55 ml-0.5">
              <div className="absolute inset-0.5 left-0.5 right-1 bg-white/55 rounded-sm" />
              <div className="absolute right-[-3px] top-[3px] w-1 h-1.5 bg-white/55 rounded-r-sm" />
            </div>
          </div>
        </div>

        {/* App header */}
        <div className="relative z-10 px-5 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: "#44bee1" }}
            >
              <span className="font-quicksand font-black text-sm leading-none" style={{ color: "#ffffff" }}>b</span>
            </div>
            <span className="text-white font-quicksand font-semibold text-sm">bloomz</span>
          </div>
          <div className="relative">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{ background: "rgba(124,238,255,0.07)", border: "1px solid rgba(124,238,255,0.12)" }}
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="#7ceeff" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
              </svg>
            </div>
            <div
              className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full"
              style={{ background: "#ff6b6b", border: "1px solid #06101f", boxShadow: "0 0 6px rgba(255,107,107,0.6)" }}
            />
          </div>
        </div>

        {/* Notifications strip */}
        <div className="relative z-10 px-3 pb-2 space-y-1">
          {notifications.map((n) => (
            <div
              key={n.label}
              className="flex items-center gap-2 rounded-xl px-3 py-2"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <div
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: n.color, boxShadow: `0 0 6px ${n.color}88` }}
              />
              <span className="text-white/65 text-[9px] font-medium truncate">{n.label}</span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="relative z-10 mx-4 my-1 h-px" style={{ background: "rgba(124,238,255,0.06)" }} />

        {/* Messages */}
        <div className="relative z-10 px-3 pt-1 space-y-2 overflow-hidden">
          {messages.map((m) => (
            <div key={m.text} className={`flex ${m.from === "parent" ? "justify-end" : "justify-start"}`}>
              <div
                className="max-w-[78%] px-3 py-1.5 rounded-2xl"
                style={{
                  background:
                    m.from === "school"  ? "rgba(75,227,154,0.12)"  :
                    m.from === "parent"  ? "rgba(124,238,255,0.14)" :
                                          "rgba(255,255,255,0.06)",
                  border: `1px solid ${
                    m.from === "school"  ? "rgba(75,227,154,0.2)"   :
                    m.from === "parent"  ? "rgba(124,238,255,0.22)" :
                                         "rgba(255,255,255,0.08)"
                  }`,
                }}
              >
                {m.from !== "parent" && (
                  <p
                    className="text-[8px] font-bold mb-0.5"
                    style={{ color: m.from === "school" ? "#4be39a" : "#7ceeff" }}
                  >
                    {m.name}
                  </p>
                )}
                <p className="text-white/80 text-[9px] leading-relaxed">{m.text}</p>
                <p className="text-white/28 text-[8px] mt-0.5 text-right">{m.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom input bar */}
        <div className="absolute bottom-6 left-3 right-3 z-10">
          <div
            className="flex items-center gap-2 rounded-2xl px-3 py-2"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(124,238,255,0.1)",
            }}
          >
            <span className="text-white/28 text-[9px] flex-1">Type a message…</span>
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #4be39a, #7ceeff)" }}
            >
              <svg className="w-2.5 h-2.5" fill="#06101f" viewBox="0 0 24 24">
                <path d="M3.478 2.405a.75.75 0 0 0-.926.94l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.405z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Home bar */}
        <div className="absolute bottom-2 left-0 right-0 flex justify-center z-10">
          <div className="w-20 h-1 rounded-full" style={{ background: "rgba(255,255,255,0.18)" }} />
        </div>
      </div>

      {/* Phone glow */}
      <div
        className="absolute -inset-8 rounded-full pointer-events-none -z-10"
        style={{
          background: "radial-gradient(ellipse, rgba(75,227,154,0.15) 0%, rgba(124,238,255,0.08) 40%, transparent 70%)",
          filter: "blur(24px)",
        }}
      />
    </div>
  );
}
