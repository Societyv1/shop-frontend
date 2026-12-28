import React, { useState, useEffect } from 'react';
import { 
  LogOut, Wallet, ShoppingBag, User, 
  AlertCircle, CheckCircle, Clock, Key, Download, ArrowRight, 
  MessageSquare, Video, Smartphone, ShieldCheck, PlusCircle,
  Search, Plus, Minus, RefreshCw, Trash2, Edit,
  Home, Sparkles, Flame, X, Menu,
  Calendar, Gift, Coins, Award, Lock
} from 'lucide-react';
import { io } from 'socket.io-client'; 

const API_URL = 'https://society-backend-dpj5.onrender.com/api';
const DISCORD_CLIENT_ID = '1570727609074057326';
const socket = io('https://society-backend-dpj5.onrender.com', {
  transports: ['websocket', 'polling']
});

socket.on('connect', () => {
  console.log('🟢 Socket.IO Connected:', socket.id);
});

socket.on('connect_error', (err) => {
  console.error('🔴 Socket.IO Connection Error:', err.message);
});

const CustomCursor = () => {
  const dotRef = React.useRef(null);
  const ringRef = React.useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return;
    setEnabled(true);
    document.body.classList.add('soc-custom-cursor-active');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let visible = false;
    let isHovering = false;
    let isDown = false;
    let rafId = null;

    const updateClasses = () => {
      const ring = ringRef.current;
      const dot = dotRef.current;
      if (!ring || !dot) return;
      ring.classList.toggle('is-visible', visible);
      dot.classList.toggle('is-visible', visible);
      ring.classList.toggle('is-hover', isHovering);
      dot.classList.toggle('is-hover', isHovering);
      ring.classList.toggle('is-down', isDown);
      dot.classList.toggle('is-down', isDown);
    };

    const isInteractive = (el) => {
      if (!el || !el.closest) return false;
      return Boolean(el.closest('a, button, [role="button"], .cursor-pointer, label, input[type="range"], input[type="checkbox"]'));
    };

    const isTextField = (el) => {
      if (!el || !el.closest) return false;
      return Boolean(el.closest('input:not([type="range"]):not([type="checkbox"]):not([type="radio"]):not([type="submit"]), textarea, select, [contenteditable="true"]'));
    };

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      visible = !isTextField(e.target);
      isHovering = visible && isInteractive(e.target);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      updateClasses();
    };

    const onDown = (e) => {
      isDown = true;
      updateClasses();
      if (!isTextField(e.target)) {
        const ripple = document.createElement('span');
        ripple.className = 'soc-cursor-ripple';
        ripple.style.left = `${e.clientX}px`;
        ripple.style.top = `${e.clientY}px`;
        document.body.appendChild(ripple);
        setTimeout(() => ripple.remove(), 520);
      }
    };

    const onUp = () => {
      isDown = false;
      updateClasses();
    };

    const onLeave = () => {
      visible = false;
      updateClasses();
    };

    const onEnter = () => {
      visible = true;
      updateClasses();
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('soc-custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={ringRef} className="soc-cursor-ring" aria-hidden="true">
        <span className="soc-cursor-ring-inner">
          <i className="soc-ch-tick soc-ch-t" />
          <i className="soc-ch-tick soc-ch-b" />
          <i className="soc-ch-tick soc-ch-l" />
          <i className="soc-ch-tick soc-ch-r" />
        </span>
      </div>
      <div ref={dotRef} className="soc-cursor-dot" aria-hidden="true" />
    </>
  );
};

const ParticlesBackground = () => (
  <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-[#060608]">
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(ellipse 68% 42% at 50% -8%, rgba(212, 175, 55, 0.11), transparent 72%), radial-gradient(ellipse 40% 35% at 88% 85%, rgba(212, 175, 55, 0.05), transparent 70%)'
      }}
    />
    <div
      className="absolute inset-0 opacity-45"
      style={{
        backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.065) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
        WebkitMaskImage: 'radial-gradient(ellipse 80% 65% at 50% 25%, black 20%, transparent 100%)',
        maskImage: 'radial-gradient(ellipse 80% 65% at 50% 25%, black 20%, transparent 100%)'
      }}
    />
  </div>
);

// ⏱️ ระบบกล่องนับเวลาถอยหลัง (หลอดเวลาลดลงแบบ Real-time)
const RentalTimer = ({ startAt, expiresAt }) => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  if (!startAt || !expiresAt) return null;

  const start = new Date(startAt).getTime();
  const end = new Date(expiresAt).getTime();
  const current = now.getTime();

  // กรณีหมดเวลาแล้ว
  if (current >= end) {
    return (
      <div className="mt-4 bg-black/40 p-4 rounded-xl border border-red-500/30 fade-in">
         <div className="flex justify-between items-center text-xs font-bold text-red-500 mb-2">
           <span className="flex items-center gap-1"><AlertCircle size={14}/> หมดเวลาเช่าแล้ว</span>
           <span>0%</span>
         </div>
         <div className="w-full bg-gray-900 rounded-full h-2">
           <div className="bg-red-500 h-2 rounded-full w-0"></div>
         </div>
      </div>
    );
  }

  // คำนวณเปอร์เซ็นต์ (เปอร์เซ็นต์ที่เหลืออยู่)
  const totalDuration = end - start;
  const remaining = end - current;
  const rawProgress = (remaining / totalDuration) * 100;
  const progress = Math.min(Math.max(rawProgress, 0), 100);

  // คำนวณวัน ชม. นาที วิ
  const d = Math.floor(remaining / (1000 * 60 * 60 * 24));
  const h = Math.floor((remaining / (1000 * 60 * 60)) % 24);
  const m = Math.floor((remaining / 1000 / 60) % 60);
  const s = Math.floor((remaining / 1000) % 60);

  let timeString = '';
  if (d > 0) timeString += `${d} วัน `;
  timeString += `${h} ชม. ${m} นาที ${s} วิ`;

  // เปลี่ยนสีหลอดตามเวลาที่เหลือ (เหลือน้อยให้แดง)
  const barColor = progress < 10 ? 'bg-red-500' : progress < 30 ? 'bg-orange-500' : 'bg-green-500';

  return (
    <div className="mt-4 bg-black/60 p-4 rounded-xl border border-white/5 shadow-inner fade-in">
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs font-bold text-gray-400 flex items-center gap-1">
          <Clock size={14} className="text-yellow-400 animate-pulse"/> เวลาคงเหลือ
        </span>
        <span className="text-[13px] font-black text-white eng-num bg-black/50 px-3 py-1.5 rounded-lg border border-white/10 shadow-sm">
          {timeString}
        </span>
      </div>
      <div className="w-full bg-gray-900 rounded-full h-2 overflow-hidden border border-white/5">
         <div 
           className={`${barColor} h-full rounded-full transition-all duration-1000 ease-linear shadow-[0_0_10px_currentColor] opacity-90`} 
           style={{ width: `${progress}%` }}
         ></div>
      </div>
    </div>
  );
};

const THAI_SHORT_MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
const DEFAULT_CHECKIN_REWARDS = [
  { day: 1, reward: 2, label: '2 เครดิต' },
  { day: 2, reward: 0, label: 'สะสมวัน' },
  { day: 3, reward: 0, label: 'สะสมวัน' },
  { day: 4, reward: 3, label: '3 เครดิต' },
  { day: 5, reward: 0, label: 'สะสมวัน' },
  { day: 6, reward: 0, label: 'สะสมวัน' },
  { day: 7, reward: 5, label: '5 เครดิต' }
];

const extractYouTubeId = (rawUrl) => {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const s = rawUrl.trim();
  if (!s) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?.*v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/live\/)([a-zA-Z0-9_-]{11})/
  ];
  for (const re of patterns) {
    const m = s.match(re);
    if (m && m[1]) return m[1];
  }
  return null;
};

const clampNum = (val, min, max, fallback) => {
  const n = parseFloat(val);
  return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
};

const getImageFrameStyle = (item) => {
  const x = clampNum(item?.imagePosX, 0, 100, 50);
  const y = clampNum(item?.imagePosY, 0, 100, 50);
  const zoom = clampNum(item?.imageZoom, 1, 2.5, 1);
  return {
    objectPosition: `${x}% ${y}%`,
    transformOrigin: `${x}% ${y}%`,
    ...(zoom > 1 ? { transform: `scale(${zoom})` } : {})
  };
};

const ImagePositionPicker = ({ src, posX = 50, posY = 50, zoom = 1, aspectClass = 'aspect-[16/9]', label = 'ลากรูปเพื่อจัดมุม', defaultOpen = false, onChange }) => {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);
  const dragRef = React.useRef(null);
  const safeX = clampNum(posX, 0, 100, 50);
  const safeY = clampNum(posY, 0, 100, 50);
  const safeZoom = clampNum(zoom, 1, 2.5, 1);

  const handlePointerDown = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragRef.current = { startX: e.clientX, startY: e.clientY, origX: safeX, origY: safeY };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const nextX = Math.round(clampNum(dragRef.current.origX - (dx / rect.width) * 100, 0, 100, 50) * 10) / 10;
    const nextY = Math.round(clampNum(dragRef.current.origY - (dy / rect.height) * 100, 0, 100, 50) * 10) / 10;
    onChange({ imagePosX: nextX, imagePosY: nextY, imageZoom: safeZoom });
  };

  const handlePointerUp = (e) => {
    dragRef.current = null;
    try { e.currentTarget.releasePointerCapture?.(e.pointerId); } catch (err) {}
  };

  if (!src) return null;

  return (
    <div className="bg-[#0b0a07] border border-white/10 rounded-xl p-2.5 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-12 h-8 rounded-md overflow-hidden border border-white/10 bg-black shrink-0">
            <img
              src={src}
              alt="thumb"
              onError={(e) => { e.target.style.opacity = '0.25'; }}
              onLoad={(e) => { e.target.style.opacity = '1'; }}
              className="w-full h-full object-cover"
              style={getImageFrameStyle({ imagePosX: safeX, imagePosY: safeY, imageZoom: safeZoom })}
            />
          </div>
          <div className="min-w-0">
            <span className="block text-[11px] font-bold text-gray-200 truncate">{label}</span>
            <span className="block text-[10px] font-mono-num text-gray-500">
              X:{Math.round(safeX)}% • Y:{Math.round(safeY)}% • {safeZoom.toFixed(1)}x
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {isOpen && (
            <button
              type="button"
              onClick={() => onChange({ imagePosX: 50, imagePosY: 50, imageZoom: 1 })}
              className="text-[10px] text-gray-400 hover:text-white px-2 py-1 rounded-md bg-white/5 border border-white/10 transition-colors"
            >
              รีเซ็ต
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-colors ${
              isOpen
                ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/45'
                : 'bg-white/5 hover:bg-white/10 text-gray-200 border-white/15'
            }`}
          >
            {isOpen ? 'พับเก็บ' : 'จัดมุมภาพ'}
          </button>
        </div>
      </div>
      {isOpen && (
        <>
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`relative ${aspectClass} w-full rounded-lg overflow-hidden bg-black border border-yellow-500/35 cursor-grab active:cursor-grabbing select-none touch-none`}
          >
            <img
              src={src}
              alt="position preview"
              draggable={false}
              onError={(e) => { e.target.style.opacity = '0.25'; }}
              onLoad={(e) => { e.target.style.opacity = '1'; }}
              className="w-full h-full object-cover pointer-events-none select-none"
              style={getImageFrameStyle({ imagePosX: safeX, imagePosY: safeY, imageZoom: safeZoom })}
            />
            <div className="pointer-events-none absolute inset-0 border border-white/10 rounded-lg" />
            <div className="pointer-events-none absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded bg-black/75 border border-white/10 text-[10px] font-mono-num text-gray-200">
              X:{Math.round(safeX)}% • Y:{Math.round(safeY)}% • {safeZoom.toFixed(1)}x
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 items-center text-[10px] text-gray-400">
            <label className="flex flex-col gap-0.5">
              <span>ซ้าย-ขวา</span>
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={safeX}
                onChange={(e) => onChange({ imagePosX: Number(e.target.value), imagePosY: safeY, imageZoom: safeZoom })}
                className="w-full accent-yellow-500 cursor-pointer"
              />
            </label>
            <label className="flex flex-col gap-0.5">
              <span>บน-ล่าง</span>
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={safeY}
                onChange={(e) => onChange({ imagePosX: safeX, imagePosY: Number(e.target.value), imageZoom: safeZoom })}
                className="w-full accent-yellow-500 cursor-pointer"
              />
            </label>
            <label className="flex flex-col gap-0.5">
              <span>ซูม ({safeZoom.toFixed(1)}x)</span>
              <input
                type="range"
                min="1"
                max="2.5"
                step="0.05"
                value={safeZoom}
                onChange={(e) => onChange({ imagePosX: safeX, imagePosY: safeY, imageZoom: Number(e.target.value) })}
                className="w-full accent-yellow-500 cursor-pointer"
              />
            </label>
          </div>
        </>
      )}
    </div>
  );
};

const formatLocalDateTimeInput = (d) => {
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

const getNowHalfHourSlot = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() >= 30 ? 30 : 0, 0, 0);
  return d;
};

const snapDateTimeLocalHalfHour = (val) => {
  if (!val) return formatLocalDateTimeInput(getNowHalfHourSlot());
  const d = new Date(val);
  if (isNaN(d.getTime())) return formatLocalDateTimeInput(getNowHalfHourSlot());
  const mins = d.getMinutes();
  d.setMinutes(mins >= 30 ? 30 : 0, 0, 0);
  return formatLocalDateTimeInput(d);
};

const RentalScheduleTimeline = ({ busySlots = [], selectedStartMs, selectedEndMs }) => {
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const DAY_MS = 24 * 60 * 60 * 1000;
  const BUFFER_MS = 30 * 60 * 1000;

  const parsedBusy = (busySlots || [])
    .map((b) => ({ s: new Date(b.start).getTime(), e: new Date(b.end).getTime() }))
    .filter((b) => Number.isFinite(b.s) && Number.isFinite(b.e) && b.e > b.s);

  const hasSelection = Number.isFinite(selectedStartMs) && Number.isFinite(selectedEndMs) && selectedEndMs > selectedStartMs;

  const clipSegment = (segStart, segEnd, dayStart, dayEnd) => {
    const s = Math.max(segStart, dayStart);
    const e = Math.min(segEnd, dayEnd);
    if (e <= s) return null;
    return {
      top: ((s - dayStart) / DAY_MS) * 100,
      height: Math.max(((e - s) / DAY_MS) * 100, 2.5)
    };
  };

  const days = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(todayStart.getTime() + i * DAY_MS);
    const dayStart = d.getTime();
    const dayEnd = dayStart + DAY_MS;

    const busySegs = [];
    const overlapSegs = [];
    const dayBusyLabels = [];

    parsedBusy.forEach((b) => {
      const seg = clipSegment(b.s, b.e, dayStart, dayEnd);
      if (seg) {
        busySegs.push(seg);
        const sTime = new Date(Math.max(b.s, dayStart)).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
        const eTime = new Date(Math.min(b.e, dayEnd)).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
        dayBusyLabels.push(`${sTime}-${eTime}`);
      }
      if (hasSelection) {
        const ovS = Math.max(b.s, selectedStartMs);
        const ovE = Math.min(b.e, selectedEndMs);
        if (ovE > ovS) {
          const ovSeg = clipSegment(ovS, ovE, dayStart, dayEnd);
          if (ovSeg) overlapSegs.push(ovSeg);
        }
      }
    });

    const selectedSeg = hasSelection ? clipSegment(selectedStartMs, selectedEndMs, dayStart, dayEnd) : null;
    const preBufSeg = hasSelection ? clipSegment(selectedStartMs - BUFFER_MS, selectedStartMs, dayStart, dayEnd) : null;
    const postBufSeg = hasSelection ? clipSegment(selectedEndMs, selectedEndMs + BUFFER_MS, dayStart, dayEnd) : null;

    const dateLabel = `${d.getDate()} ${THAI_SHORT_MONTHS[d.getMonth()]}`;
    const tooltip = dayBusyLabels.length > 0
      ? `${dateLabel}: มีคนเช่าแล้ว (${dayBusyLabels.join(', ')})`
      : `${dateLabel}: ว่างให้เช่าทั้งวัน`;

    return {
      key: i,
      dayNum: d.getDate(),
      monthLabel: THAI_SHORT_MONTHS[d.getMonth()],
      busySegs,
      selectedSeg,
      preBufSeg,
      postBufSeg,
      overlapSegs,
      tooltip
    };
  });

  return (
    <div className="bg-black/50 border border-yellow-500/15 rounded-2xl p-3.5 sm:p-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-xs sm:text-sm font-bold text-white">ตารางการเช่า 30 วันถัดไป</span>
        <span className="text-[10px] sm:text-[11px] text-gray-400">ชี้/แตะแต่ละแท่งเพื่อดูเวลา</span>
      </div>

      <div className="overflow-x-auto pb-2 scrollbar-hide">
        <div className="flex items-end justify-between gap-1.5 sm:gap-2 min-w-[600px]">
          {days.map((day) => (
            <div key={day.key} title={day.tooltip} className="flex flex-col items-center gap-1.5 group cursor-pointer">
              <div className="w-3 sm:w-3.5 h-24 sm:h-28 rounded-full bg-gray-200/90 relative overflow-hidden ring-1 ring-white/10 group-hover:ring-yellow-400/70 transition-all">
                {day.preBufSeg && (
                  <div
                    className="absolute left-0 right-0 bg-gray-500"
                    style={{ top: `${day.preBufSeg.top}%`, height: `${day.preBufSeg.height}%` }}
                  />
                )}
                {day.postBufSeg && (
                  <div
                    className="absolute left-0 right-0 bg-gray-500"
                    style={{ top: `${day.postBufSeg.top}%`, height: `${day.postBufSeg.height}%` }}
                  />
                )}
                {day.busySegs.map((seg, idx) => (
                  <div
                    key={`b-${idx}`}
                    className="absolute left-0 right-0 bg-red-500"
                    style={{ top: `${seg.top}%`, height: `${seg.height}%` }}
                  />
                ))}
                {day.selectedSeg && (
                  <div
                    className="absolute left-0 right-0 bg-emerald-500"
                    style={{ top: `${day.selectedSeg.top}%`, height: `${day.selectedSeg.height}%` }}
                  />
                )}
                {day.overlapSegs.map((seg, idx) => (
                  <div
                    key={`o-${idx}`}
                    className="absolute left-0 right-0 bg-amber-500"
                    style={{ top: `${seg.top}%`, height: `${seg.height}%` }}
                  />
                ))}
              </div>
              <div className="text-center leading-tight">
                <div className="text-[10px] font-bold text-gray-200 eng-num">{day.dayNum}</div>
                <div className="text-[9px] text-gray-500">{day.monthLabel}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 mt-3 pt-2.5 border-t border-white/[0.06] text-[11px] text-gray-300">
        <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-gray-200"></span>ว่างให้เช่า</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>มีคนเช่าแล้ว</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>เวลาที่คุณเลือก</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-gray-500"></span>ช่วงเตรียมไอดี</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>เวลาที่เลือกซ้อนทับกัน</span>
      </div>
    </div>
  );
};

export default function SOCIETYxSHOP() {
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [steamCodes, setSteamCodes] = useState({});
  const [fetchingCode, setFetchingCode] = useState({});
  const [guardCooldowns, setGuardCooldowns] = useState({});
  const [showRentalModal, setShowRentalModal] = useState(null);
  const [rentalRates, setRentalRates] = useState([]);
  const [selectedRate, setSelectedRate] = useState(null);
  const [rentalAccounts, setRentalAccounts] = useState([]);
  const [selectedRentalAccount, setSelectedRentalAccount] = useState(null);
  const [rentalSummary, setRentalSummary] = useState(null);
  const [rentalStartInput, setRentalStartInput] = useState('');
  const [rentalStatuses, setRentalStatuses] = useState({});
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');
  const [validatingCoupon, setValidatingCoupon] = useState(false);
  const [adminCoupons, setAdminCoupons] = useState([]);
  const [pending499kOrders, setPending499kOrders] = useState([]);
  const [fulfillingOrderId, setFulfillingOrderId] = useState(null);
  const [adminAllOrders, setAdminAllOrders] = useState([]);
  const [adminAllRefills, setAdminAllRefills] = useState([]);
  const [adminHistoryType, setAdminHistoryType] = useState('orders');
  const [adminHistorySearch, setAdminHistorySearch] = useState('');
  const [sitePopup, setSitePopup] = useState(null);
  const [showSitePopup, setShowSitePopup] = useState(false);
  const [popupSlideIdx, setPopupSlideIdx] = useState(0);
  const [editingPopupSlideIdx, setEditingPopupSlideIdx] = useState(0);
  const [checkInStatus, setCheckInStatus] = useState(null);
  const [showCheckInModal, setShowCheckInModal] = useState(false);
  const [claimingCheckIn, setClaimingCheckIn] = useState(false);
  const EMPTY_POPUP_SLIDE = {
    title: '',
    message: '',
    imageUrl: '',
    imagePosX: 50,
    imagePosY: 50,
    imageZoom: 1,
    couponCode: '',
    ctaText: 'ดูหมวดหมู่',
    ctaTarget: 'shop'
  };
  const [popupForm, setPopupForm] = useState({
    enabled: false,
    slides: [{
      title: '',
      message: '',
      imageUrl: '',
      couponCode: '',
      ctaText: 'ดูหมวดหมู่',
      ctaTarget: 'shop'
    }]
  });
  const [lastCreatedPromo, setLastCreatedPromo] = useState(null);
  const [detailProduct, setDetailProduct] = useState(null);
  const [detailMediaTab, setDetailMediaTab] = useState('image');
  const [detailExpandedDesc, setDetailExpandedDesc] = useState(false);

  const openProductDetail = (product) => {
    setDetailProduct(product);
    setDetailMediaTab('image');
    setDetailExpandedDesc(false);
  };
  const [savedCoupon, setSavedCoupon] = useState(() => {
    try {
      const raw = localStorage.getItem('savedDiscountCoupon');
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  });

// ⏱️ ระบบนับเวลาถอยหลังปุ่มขอ Steam Guard (ลดลงทีละ 1 วินาที)
useEffect(() => {
  const timer = setInterval(() => {
    setGuardCooldowns((prev) => {
      const updatedCooldowns = { ...prev };
      let hasChanges = false;

      Object.keys(updatedCooldowns).forEach((orderId) => {
        if (updatedCooldowns[orderId] > 0) {
          updatedCooldowns[orderId] -= 1;
          hasChanges = true;
        } else {
          delete updatedCooldowns[orderId]; // ถ้าเวลาหมดแล้ว ให้ลบทิ้ง
          hasChanges = true;
        }
      });

      return hasChanges ? updatedCooldowns : prev;
    });
  }, 1000);

  return () => clearInterval(timer);
}, []);

  useEffect(() => {
    const acceptedTerms = localStorage.getItem('accepted_terms');
    if (!acceptedTerms) {
      setShowTermsModal(true);
    }
  }, []);

  const [currentPage, setCurrentPage] = useState('landing'); 
  const [user, setUser] = useState(null);
  const [isGuest, setIsGuest] = useState(false); 
  const [showBuyModal, setShowBuyModal] = useState(null);
  const [selectedXtraxiaVariant, setSelectedXtraxiaVariant] = useState(null);
  const [resettingHwidId, setResettingHwidId] = useState(null);
  const [checkingXtraxiaId, setCheckingXtraxiaId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);
  const [recentPurchase, setRecentPurchase] = useState(null);
  const [shopPage, setShopPage] = useState(1);
  const [heroTilt, setHeroTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  const [showHotsale, setShowHotsale] = useState(true);
  const [hotsaleIdx, setHotsaleIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const [videoError, setVideoError] = useState(false);
  const [liveMarquee, setLiveMarquee] = useState([]);
  const [ticketSoldCount, setTicketSoldCount] = useState(0);
  const [discordWidget, setDiscordWidget] = useState(null);
  // ใส่ Discord Server (Guild) ID ของร้านเพื่อดึงจำนวนและรายชื่อคนออนไลน์จริงอัตโนมัติ (ต้องเปิด Server Settings -> Widget ก่อน)
  const DISCORD_GUILD_ID = '1486198151378370622';

  const [adminStats, setAdminStats] = useState(null);
  const [adminUsers, setAdminUsers] = useState([]); 
  const [userSearch, setUserSearch] = useState("");
  const [adminProductSearch, setAdminProductSearch] = useState("");
  const [adminTab, setAdminTab] = useState("products");
  const [adminProductCat, setAdminProductCat] = useState("ทั้งหมด");
  const [productModalMode, setProductModalMode] = useState(null); // null | 'create' | 'edit'
  const [isCreatingCategory, setIsCreatingCategory] = useState(false);
  const [homeFeaturedIds, setHomeFeaturedIds] = useState([]);
  const [draftHomeFeaturedIds, setDraftHomeFeaturedIds] = useState([]);
  const [showHomeFeaturedManager, setShowHomeFeaturedManager] = useState(false);
  const [homeFeaturedSearch, setHomeFeaturedSearch] = useState('');
  const [productForm, setProductForm] = useState({
    _id: '',
    name: '',
    price: '',
    category: 'PUBG PC',
    badge: '',
    image: '/images/5.jpg',
    imagePosX: 50,
    imagePosY: 50,
    imageZoom: 1,
    description: '',
    apiStock: '',
    isPinned: false
  });
  const [bulkKeys, setBulkKeys] = useState("");
  const [selectedAdminProduct, setSelectedAdminProduct] = useState("CMD SOCIETY");

  const [authMode, setAuthMode] = useState('login');
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [passForm, setPassForm] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });

  const [forgotEmail, setForgotEmail] = useState('');
  const [resetData, setResetData] = useState({ otp: '', newPassword: '' });

  const [refillAmount, setRefillAmount] = useState('');
  const [qrImage, setQrImage] = useState(null);
  const [expectedAmount, setExpectedAmount] = useState(0);

  const [slipImage, setSlipImage] = useState(null);
  const [slipPreview, setSlipPreview] = useState(null);
  const [mobileSlipSession, setMobileSlipSession] = useState(null);
  const [refillHistory, setRefillHistory] = useState([]);

  const [products, setProducts] = useState([]);
  const [showSplashLoader, setShowSplashLoader] = useState(true);
  const [splashFading, setSplashFading] = useState(false);
  const [splashSlowText, setSplashSlowText] = useState(false);
  const splashMountRef = React.useRef(Date.now());
  const splashDismissedRef = React.useRef(false);

  const dismissSplashLoader = React.useCallback(() => {
    if (splashDismissedRef.current) return;
    splashDismissedRef.current = true;
    const elapsed = Date.now() - splashMountRef.current;
    const waitMs = Math.max(0, 650 - elapsed);
    setTimeout(() => {
      setSplashFading(true);
      setTimeout(() => setShowSplashLoader(false), 480);
    }, waitMs);
  }, []);

  useEffect(() => {
    if (products.length > 0) {
      dismissSplashLoader();
    }
  }, [products.length, dismissSplashLoader]);

  useEffect(() => {
    const slowTimer = setTimeout(() => setSplashSlowText(true), 2800);
    const maxTimer = setTimeout(() => dismissSplashLoader(), 9000);
    return () => {
      clearTimeout(slowTimer);
      clearTimeout(maxTimer);
    };
  }, [dismissSplashLoader]);
  const [orders, setOrders] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('ทั้งหมด');
  const [announcements, setAnnouncements] = useState([]);
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [searchTerm, setSearchTerm] = useState(''); // 🔥 เพิ่ม State สำหรับเก็บคำค้นหา
  const [shopSort, setShopSort] = useState('recommended'); // recommended | popular | price_asc | price_desc
  
  const STORE_LINKS = {
    discord: "https://discord.gg/w5PDQvqK9H",
    youtube: "https://www.youtube.com/@SocietyxShop",
    facebook: "https://www.facebook.com/profile.php?id=61594066415646",
    tiktok: "https://www.tiktok.com/@societyxshopv1?is_from_webapp=1&sender_device=pc",
    external: "https://www.mediafire.com/file/tjhm8q83phd98yg/SOCIETYWEB.rar/file",
    reshade: "https://www.mediafire.com/file/rnj6giipr99ji6y/%25E0%25B8%25A3%25E0%25B8%25B5%25E0%25B9%2580%25E0%25B8%258A%25E0%25B8%2594_Society.rar/file",
    cmd: "https://www.mediafire.com/file/tf8mshzaz0j6a9m/CMD+society.rar/file",
    systempf: "https://www.mediafire.com/file/g6caw7kn5j4fy4f/OPTIMIZATION_-_THE_ULTIMATE_CONFIG.bat/file"
  };

  const handleDiscordLogin = () => {
    const redirectUri = `${window.location.origin}/`;
    const url =
      `https://discord.com/api/oauth2/authorize` +
      `?client_id=${encodeURIComponent(DISCORD_CLIENT_ID)}` +
      `&redirect_uri=${encodeURIComponent(redirectUri)}` +
      `&response_type=token` +
      `&scope=${encodeURIComponent('identify email')}`;
    window.location.href = url;
  };

  useEffect(() => {
    loadProducts();
    loadAnnouncements();
    loadRecentOrders();
    loadDiscordWidget();
    loadRentalStatuses();
    loadSitePopup();
    loadHomeFeatured();

    const handleDiscordCallback = async () => {
      const hash = window.location.hash || '';
      if (!hash.includes('access_token=')) return false;
      const params = new URLSearchParams(hash.replace(/^#/, ''));
      const accessToken = params.get('access_token');
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
      if (!accessToken) return false;
      try {
        setLoading(true);
        const res = await fetch(`${API_URL}/auth/discord`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ accessToken })
        });
        const data = await res.json();
        if (res.ok && data.token) {
          localStorage.setItem('token', data.token);
          setUser(data.user);
          setIsGuest(false);
          setCurrentPage('landing');
          showNotification(`เข้าสู่ระบบด้วย Discord สำเร็จ! ยินดีต้อนรับ ${data.user.username}`, 'success');
          loadCheckInStatus(true);
          return true;
        }
        showNotification(data.message || 'เข้าสู่ระบบด้วย Discord ไม่สำเร็จ', 'error');
      } catch (err) {
        showNotification('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้ กรุณาลองใหม่', 'error');
      } finally {
        setLoading(false);
      }
      return false;
    };

    handleDiscordCallback().then((loggedIn) => {
      if (!loggedIn) checkAuth();
    });

    socket.on('productSold', (data) => {
      setProducts((prevProducts) =>
        prevProducts.map((product) =>
          product._id === data.productId
            ? { ...product, soldCount: data.newSoldCount }
            : product
        )
      );
      setRecentPurchase(data);
      setLiveMarquee((prev) => [
        {
          productName: data.productName,
          buyerName: data.buyerName || 'ลูกค้า',
          time: 'เมื่อสักครู่',
          image: data.productImage || '/images/5.jpg',
          tag: 'ซื้อแล้ว'
        },
        ...prev.slice(0, 7)
      ]);
    });

    socket.on('mobileRefillCompleted', (data) => {
      setUser((prev) => {
        if (prev && String(prev._id) === String(data.userId)) {
          return { ...prev, balance: data.newBalance };
        }
        return prev;
      });
      setMobileSlipSession((prev) => {
        if (prev && prev.sessionId === data.sessionId) {
          setQrImage(null);
          setRefillAmount('');
          setSlipPreview(null);
          setSlipImage(null);
          showNotification(`✓ เติมเงินผ่านมือถือสำเร็จ! ยอด ฿${Number(data.amount).toFixed(2)}`, 'success');
          loadRefillHistory();
          return null;
        }
        return prev;
      });
    });

    socket.on('orderFulfilled', (data) => {
      setUser((prev) => {
        if (prev && String(prev._id) === String(data.userId)) {
          loadOrders();
          checkAuth();
          showNotification(
            data.refunded
              ? `↩️ ออเดอร์ #${data.orderCode} ถูกยกเลิกและคืนเงินเข้ากระเป๋าแล้ว`
              : `✓ แอดมินส่งบัญชี Steam สำหรับ ${data.productName} แล้ว! ไปที่หน้าประวัติเพื่อรับไอดี`,
            data.refunded ? 'warning' : 'success'
          );
        }
        return prev;
      });
    });

    socket.on('homeFeaturedUpdated', (data) => {
      if (data && Array.isArray(data.productIds)) {
        setHomeFeaturedIds(data.productIds.map(String));
        setDraftHomeFeaturedIds(data.productIds.map(String));
      }
    });

    return () => {
      socket.off('productSold');
      socket.off('mobileRefillCompleted');
      socket.off('orderFulfilled');
      socket.off('homeFeaturedUpdated');
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (recentPurchase) {
      const timer = setTimeout(() => {
        setRecentPurchase(null);
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [recentPurchase]); 

  useEffect(() => {
    const interval = setInterval(() => {
      setHotsaleIdx((prev) => prev + 1);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  // 🛡️ ปิดคลิกขวาและคีย์ลัดเปิด Inspect / DevTools (F12, Ctrl+Shift+I/J/C, Ctrl+U)
  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
    };
    const handleKeyDown = (e) => {
      const key = (e.key || '').toUpperCase();
      if (
        e.key === 'F12' ||
        e.keyCode === 123 ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && ['I', 'J', 'C'].includes(key)) ||
        ((e.ctrlKey || e.metaKey) && key === 'U')
      ) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    };
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const formatTimeAgo = (dateStr) => {
    if (!dateStr) return 'เมื่อสักครู่';
    const diffSec = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
    if (diffSec < 60) return 'เมื่อสักครู่';
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)} นาทีที่แล้ว`;
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} ชม.ที่แล้ว`;
    return `${Math.floor(diffSec / 86400)} วันที่แล้ว`;
  };

  const loadRecentOrders = async (retryCount = 0) => {
    try {
      const [recentRes, statsRes] = await Promise.all([
        fetch(`${API_URL}/recent-orders`),
        fetch(`${API_URL}/public-stats`)
      ]);
      if (recentRes.ok) {
        const data = await recentRes.json();
        if (Array.isArray(data)) {
          setLiveMarquee(
            data.map(item => ({
              productName: item.productName,
              buyerName: item.buyerName,
              time: formatTimeAgo(item.createdAt),
              image: item.image || '/images/5.jpg',
              tag: item.tag || 'ซื้อแล้ว'
            }))
          );
        }
      } else if (retryCount < 2) {
        setTimeout(() => loadRecentOrders(retryCount + 1), 2000);
      }
      if (statsRes.ok) {
        const stats = await statsRes.json();
        if (typeof stats.ticketSold === 'number') {
          setTicketSoldCount(stats.ticketSold);
        }
      }
    } catch (err) {}
  };

  const loadDiscordWidget = async () => {
    if (!DISCORD_GUILD_ID) return;
    try {
      const res = await fetch(`https://discord.com/api/guilds/${DISCORD_GUILD_ID}/widget.json`);
      if (res.ok) {
        const data = await res.json();
        setDiscordWidget(data);
      }
    } catch (err) {}
  };

  const loadRentalStatuses = async () => {
    try {
      const res = await fetch(`${API_URL}/rental-statuses`);
      if (res.ok) {
        const data = await res.json();
        if (data && data.statuses) setRentalStatuses(data.statuses);
      }
    } catch (err) {}
  };

  const loadAdminCoupons = async () => {
    try {
      const res = await fetch(`${API_URL}/admin/coupons`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) setAdminCoupons(data);
      }
    } catch (err) {}
  };

  const loadPending499kOrders = async () => {
    try {
      const res = await fetch(`${API_URL}/admin/pending-499k`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) setPending499kOrders(data);
      }
    } catch (err) {}
  };

  const compressPosterImage = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 900;
        let w = img.width;
        let h = img.height;
        if (w > maxSide || h > maxSide) {
          if (w >= h) { h = Math.round((h * maxSide) / w); w = maxSide; }
          else { w = Math.round((w * maxSide) / h); h = maxSide; }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      };
      img.onerror = reject;
      img.src = ev.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  const loadSitePopup = async () => {
    try {
      const res = await fetch(`${API_URL}/popup`);
      if (res.ok) {
        const data = await res.json();
        if (data) {
          let slides = Array.isArray(data.slides) ? data.slides : [];
          if (slides.length === 0 && (data.title || data.message || data.imageUrl)) {
            slides = [{
              title: data.title || '',
              message: data.message || '',
              imageUrl: data.imageUrl || '',
              couponCode: data.couponCode || '',
              ctaText: data.ctaText || 'ดูหมวดหมู่',
              ctaTarget: data.ctaPage || 'shop'
            }];
          }
          const normalized = { enabled: Boolean(data.enabled), slides };
          setSitePopup(normalized);
          setPopupForm({
            enabled: Boolean(data.enabled),
            slides: slides.length > 0 ? slides : [{ ...EMPTY_POPUP_SLIDE }]
          });
          let dismissedUntil = 0;
          try { dismissedUntil = Number(localStorage.getItem('dismissedPopupUntil') || 0); } catch (e) {}
          if (normalized.enabled && slides.length > 0 && Date.now() > dismissedUntil) {
            setPopupSlideIdx(0);
            setShowSitePopup(true);
          }
        }
      }
    } catch (err) {}
  };

  const loadAdminHistory = async () => {
    const token = localStorage.getItem('token');
    try {
      const [resOrd, resRef] = await Promise.all([
        fetch(`${API_URL}/admin/all-orders`, { headers: { 'Authorization': `Bearer ${token}` } }),
        fetch(`${API_URL}/admin/all-refills`, { headers: { 'Authorization': `Bearer ${token}` } })
      ]);
      if (resOrd.ok) {
        const oData = await resOrd.json();
        if (Array.isArray(oData)) setAdminAllOrders(oData);
      }
      if (resRef.ok) {
        const rData = await resRef.json();
        if (Array.isArray(rData)) setAdminAllRefills(rData);
      }
    } catch (err) {}
  };

  const handleFulfill499k = async (orderId, orderCode, isXtraxia = false) => {
    setFulfillingOrderId(orderId);
    try {
      const endpoint = isXtraxia
        ? `${API_URL}/admin/orders/${orderId}/fulfill-xtraxia`
        : `${API_URL}/admin/orders/${orderId}/fulfill-499k`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showNotification(data.message || `✓ ส่งของ #${orderCode} สำเร็จ!`, 'success');
        loadPending499kOrders();
        loadAdminData();
      } else {
        showNotification(data.message || `ส่งของ ${isXtraxia ? 'XTRAXIA' : '499K'} ไม่สำเร็จ`, 'error');
      }
    } catch (err) {
      showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
    }
    setFulfillingOrderId(null);
  };

  const handleRefund499k = async (orderId, orderCode, price, isXtraxia = false) => {
    if (!window.confirm(`ต้องการยกเลิกออเดอร์ #${orderCode} และคืนเงิน ฿${price} เข้ากระเป๋าลูกค้าใช่หรือไม่?`)) return;
    setFulfillingOrderId(orderId);
    try {
      const endpoint = isXtraxia
        ? `${API_URL}/admin/orders/${orderId}/refund-xtraxia`
        : `${API_URL}/admin/orders/${orderId}/refund-499k`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showNotification(data.message || '✓ คืนเงินเรียบร้อยแล้ว', 'success');
        loadPending499kOrders();
        loadAdminData();
      } else {
        showNotification(data.message || 'คืนเงินไม่สำเร็จ', 'error');
      }
    } catch (err) {
      showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
    }
    setFulfillingOrderId(null);
  };

  const handleCheckXtraxiaOrder = async (orderId) => {
    setCheckingXtraxiaId(orderId);
    try {
      const res = await fetch(`${API_URL}/orders/${orderId}/check-xtraxia`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showNotification(data.message || 'อัปเดตสถานะแล้ว', data.status === 'completed' ? 'success' : 'warning');
        loadOrders();
      } else {
        showNotification(data.message || 'เช็กสถานะไม่สำเร็จ', 'error');
      }
    } catch (err) {
      showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
    }
    setCheckingXtraxiaId(null);
  };

  const handleResetXtraxiaHwid = async (orderId) => {
    if (!window.confirm('ต้องการรีเซ็ตเครื่อง (HWID) สำหรับคีย์นี้ใช่หรือไม่?')) return;
    setResettingHwidId(orderId);
    try {
      const res = await fetch(`${API_URL}/orders/${orderId}/reset-hwid`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showNotification(data.message || '✓ รีเซ็ตเครื่อง (HWID) สำเร็จแล้ว!', 'success');
      } else {
        showNotification(data.message || 'รีเซ็ตเครื่องไม่สำเร็จ', 'error');
      }
    } catch (err) {
      showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
    }
    setResettingHwidId(null);
  };

  const handleApplyCoupon = async (product, overrideCode) => {
    const clean = String(overrideCode !== undefined ? overrideCode : couponInput).trim().toUpperCase();
    if (!clean) {
      setCouponError('กรุณากรอกโค้ดส่วนลด');
      return;
    }
    setValidatingCoupon(true);
    setCouponError('');
    try {
      const res = await fetch(`${API_URL}/coupons/validate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ code: clean, productId: product._id })
      });
      const data = await res.json();
      if (res.ok && data.valid) {
        setAppliedCoupon(data);
        setCouponError('');
        const couponToSave = {
          code: data.code,
          discountType: data.discountType,
          discountValue: data.discountValue,
          minPurchase: 0,
          expiresAt: data.expiresAt
        };
        setSavedCoupon(couponToSave);
        try { localStorage.setItem('savedDiscountCoupon', JSON.stringify(couponToSave)); } catch (e) {}
        if (overrideCode === undefined) {
          showNotification(`✓ ใช้โค้ด ${data.code} ลด ${data.discountPercent}% (ประหยัด ฿${data.discountAmount})`, 'success');
        }
      } else {
        setAppliedCoupon(null);
        setCouponError(data.message || 'โค้ดส่วนลดไม่ถูกต้อง');
      }
    } catch (err) {
      setCouponError('ไม่สามารถตรวจสอบโค้ดได้ กรุณาลองใหม่');
    }
    setValidatingCoupon(false);
  };

  const getCardDiscountPreview = (product) => {
    if (!savedCoupon || !savedCoupon.code || !product) return null;
    if (savedCoupon.expiresAt && new Date(savedCoupon.expiresAt) <= new Date()) return null;
    const isSteamProd = Boolean(
      product.is499k ||
      product.badge === 'ไอดีเช่า' ||
      String(product.badge || '').toUpperCase().includes('STEAM') ||
      String(product.category || '').toUpperCase().includes('STEAM')
    );
    if (isSteamProd) return null;
    const origPrice = Number(product.price) || 0;
    if (origPrice <= 0 || origPrice < (Number(savedCoupon.minPurchase) || 0)) return null;
    const rawDisc = savedCoupon.discountType === 'percent'
      ? Math.round((origPrice * Number(savedCoupon.discountValue)) / 100)
      : Math.round(Number(savedCoupon.discountValue));
    const discountAmount = Math.max(0, Math.min(rawDisc, origPrice));
    if (discountAmount <= 0) return null;
    const finalPrice = Math.max(0, origPrice - discountAmount);
    const discountPercent = Math.round((discountAmount / origPrice) * 100);
    return { origPrice, finalPrice, discountAmount, discountPercent, code: savedCoupon.code, expiresAt: savedCoupon.expiresAt };
  };

  const loadCheckInStatus = async (autoOpen = false) => {
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
      const res = await fetch(`${API_URL}/checkin/status`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setCheckInStatus(data);
        if (autoOpen && !data.checkedInToday) {
          let dismissed = false;
          try { dismissed = sessionStorage.getItem('dismissedCheckInModal') === '1'; } catch (e) {}
          if (!dismissed) {
            setShowCheckInModal(true);
          }
        }
      }
    } catch (err) {}
  };

  const handleClaimCheckIn = async () => {
    if (isGuest || !user) {
      setShowCheckInModal(false);
      setIsGuest(false);
      setAuthMode('signup');
      setCurrentPage('auth');
      return;
    }
    setClaimingCheckIn(true);
    try {
      const res = await fetch(`${API_URL}/checkin/claim`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setUser((prev) => (prev ? { ...prev, balance: data.newBalance } : prev));
        setCheckInStatus({
          checkInDays: data.checkInDays,
          checkInCycle: data.checkInCycle,
          totalCheckIns: data.totalCheckIns,
          checkedInToday: true,
          nextDay: data.nextDay,
          rewards: data.rewards || DEFAULT_CHECKIN_REWARDS
        });
        showNotification(data.message || '✓ เช็กอินสำเร็จ!', 'success');
      } else {
        showNotification(data.message || 'เช็กอินไม่สำเร็จ', 'error');
      }
    } catch (err) {
      showNotification('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้ กรุณาลองใหม่', 'error');
    }
    setClaimingCheckIn(false);
  };

  const checkAuth = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const res = await fetch(`${API_URL}/auth/profile`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const userData = await res.json();
          setUser(userData);
          setIsGuest(false);
          setCurrentPage('landing');
          loadCheckInStatus(true);
        }
      } catch (err) {
        console.log('Auth check failed');
      }
    } else {
      let dismissed = false;
      try { dismissed = sessionStorage.getItem('dismissedCheckInModal') === '1'; } catch (e) {}
      if (!dismissed) {
        setTimeout(() => setShowCheckInModal(true), 650);
      }
    }
  };

// 🔥 ฟังก์ชันสำหรับกดปักหมุด / ยกเลิกปักหมุดสินค้า
  // 🔥 เปิดหน้าต่างเพิ่มสินค้าใหม่
  const openCreateProductModal = () => {
    setProductForm({
      _id: '',
      name: '',
      price: '',
      category: 'PUBG PC',
      badge: 'NEW',
      image: '/images/5.jpg',
      imagePosX: 50,
      imagePosY: 50,
      imageZoom: 1,
      videoUrl: '',
      downloadUrl: '',
      description: '',
      apiStock: '',
      isPinned: false
    });
    setIsCreatingCategory(false);
    setProductModalMode('create');
  };

  // 🔥 เปิดหน้าต่างแก้ไขข้อมูลสินค้าครบทุกช่อง
  const openEditProductModal = (p) => {
    setProductForm({
      _id: p._id,
      name: p.name || '',
      price: p.price !== undefined ? String(p.price) : '',
      category: p.category || 'ทั่วไป',
      badge: p.badge || '',
      image: p.image || '',
      imagePosX: clampNum(p.imagePosX, 0, 100, 50),
      imagePosY: clampNum(p.imagePosY, 0, 100, 50),
      imageZoom: clampNum(p.imageZoom, 1, 2.5, 1),
      videoUrl: p.videoUrl || '',
      downloadUrl: p.downloadUrl || '',
      description: p.description || '',
      apiStock: p.is499k ? String(p.apiStock || 0) : '',
      isPinned: Boolean(p.isPinned),
      isXtraxia: Boolean(p.isXtraxia),
      xtraxiaVariants: Array.isArray(p.xtraxiaVariants)
        ? p.xtraxiaVariants.map(v => ({ ...v, price: v.price !== undefined ? String(v.price) : '0' }))
        : []
    });
    setIsCreatingCategory(false);
    setProductModalMode('edit');
  };

  // 🔥 บันทึกการเพิ่มหรือแก้ไขสินค้า
  const handleSaveProductForm = async (e) => {
    e.preventDefault();
    const numPrice = parseFloat(productForm.price);
    if (!productForm.name.trim() || isNaN(numPrice) || numPrice < 0) {
      return showNotification('❌ กรุณากรอกชื่อสินค้าและราคาที่ถูกต้อง', 'error');
    }

    setLoading(true);
    try {
      const isEdit = productModalMode === 'edit' && productForm._id;
      const url = isEdit
        ? `${API_URL}/admin/products/${productForm._id}`
        : `${API_URL}/admin/products`;
      const method = isEdit ? 'PUT' : 'POST';

      const payload = {
        name: productForm.name.trim(),
        price: numPrice,
        category: productForm.category.trim() || 'ทั่วไป',
        badge: productForm.badge.trim(),
        image: productForm.image.trim() || '/images/5.jpg',
        imagePosX: clampNum(productForm.imagePosX, 0, 100, 50),
        imagePosY: clampNum(productForm.imagePosY, 0, 100, 50),
        imageZoom: clampNum(productForm.imageZoom, 1, 2.5, 1),
        videoUrl: (productForm.videoUrl || '').trim(),
        downloadUrl: (productForm.downloadUrl || '').trim(),
        description: productForm.description.trim(),
        isPinned: Boolean(productForm.isPinned)
      };
      if (productForm.apiStock !== '' && !isNaN(parseInt(productForm.apiStock, 10))) {
        payload.apiStock = parseInt(productForm.apiStock, 10);
      }
      if (productForm.isXtraxia && Array.isArray(productForm.xtraxiaVariants) && productForm.xtraxiaVariants.length > 0) {
        payload.xtraxiaVariants = productForm.xtraxiaVariants.map(v => ({
          id: v.id,
          price: Math.max(0, parseFloat(v.price) || 0)
        }));
      }

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showNotification(`✓ ${data.message || (isEdit ? 'แก้ไขสินค้าสำเร็จ!' : 'เพิ่มสินค้าใหม่สำเร็จ!')}`, 'success');
        setProductModalMode(null);
        loadProducts();
      } else {
        showNotification(data.message || 'บันทึกสินค้าไม่สำเร็จ', 'error');
      }
    } catch (err) {
      showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
    }
    setLoading(false);
  };

  // 🔥 ฟังก์ชันปรับเปลี่ยนราคาสินค้า
  const handleUpdatePrice = async (productId, productName, currentPrice) => {
    const input = window.prompt(`ระบุราคาใหม่สำหรับ "${productName}" (บาท):`, currentPrice);
    if (input === null) return;
    const newPrice = parseFloat(input);
    if (isNaN(newPrice) || newPrice < 0) {
      showNotification('❌ กรุณากรอกราคาให้ถูกต้อง (ต้องเป็นตัวเลขและไม่ต่ำกว่า 0)', 'error');
      return;
    }

    try {
      const res = await fetch(`${API_URL}/admin/products/${productId}/price`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ price: newPrice })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showNotification(`✓ ปรับราคาของ ${productName} เป็น ฿${newPrice} สำเร็จ!`, 'success');
        loadProducts();
      } else {
        showNotification(data.message || 'ปรับราคาไม่สำเร็จ', 'error');
      }
    } catch (err) {
      showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
    }
  };

  // 🔥 ฟังก์ชันลบสินค้าออกจากระบบ
  const handleDeleteProduct = async (productId, productName) => {
    if (!window.confirm(`⚠️ คำเตือน: คุณแน่ใจหรือไม่ว่าต้องการลบสินค้า "${productName}" ออกจากระบบ?`)) return;

    try {
      const res = await fetch(`${API_URL}/admin/products/${productId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showNotification(`✓ ลบสินค้า ${productName} เรียบร้อยแล้ว!`, 'success');
        loadProducts();
      } else {
        showNotification(data.message || 'ลบสินค้าไม่สำเร็จ', 'error');
      }
    } catch (err) {
      showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
    }
  };

  const handleTogglePin = async (productId, productName) => {
    try {
      const res = await fetch(`${API_URL}/admin/products/${productId}/pin`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showNotification(`✓ อัปเดตสถานะปักหมุดของ ${productName} สำเร็จ!`, 'success');
        loadProducts(); // โหลดรายการสินค้าใหม่เพื่อให้หน้าเว็บอัปเดตทันที
      } else {
        showNotification(data.message || 'ปักหมุดไม่สำเร็จ', 'error');
      }
    } catch (err) {
      showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
    }
  };

  const loadAnnouncements = async () => {
    try {
      const res = await fetch(`${API_URL}/announcements`);
      if (res.ok) {
        const data = await res.json();
        setAnnouncements(data);
      }
    } catch (err) {}
  };

  const handleAcceptTerms = () => {
    localStorage.setItem('accepted_terms', 'true');
    setShowTermsModal(false);
    showNotification('✓ ยอมรับเงื่อนไขการให้บริการเรียบร้อยแล้ว', 'success');
  };

  const loadProducts = async (retryCount = 0) => {
    try {
      const res = await fetch(`${API_URL}/products`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setProducts(data);
          return;
        }
      }
      if (retryCount < 3) {
        setTimeout(() => loadProducts(retryCount + 1), 1500);
      }
    } catch (err) {
      if (retryCount < 3) {
        setTimeout(() => loadProducts(retryCount + 1), 1500);
      }
    }
  };

  const loadOrders = async () => {
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`${API_URL}/orders`, { 
        headers: { 'Authorization': `Bearer ${token}` } 
      });
      if (res.ok) setOrders(await res.json());
    } catch (err) {}
  };

  const loadRefillHistory = async () => {
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`${API_URL}/refill/history`, { 
        headers: { 'Authorization': `Bearer ${token}` } 
      });
      if (res.ok) setRefillHistory(await res.json());
    } catch (err) {}
  };

  const loadAdminData = async () => {
    const token = localStorage.getItem('token');
    try {
      const resStats = await fetch(`${API_URL}/admin/stats`, { headers: { 'Authorization': `Bearer ${token}` } });
      if (resStats.ok) setAdminStats(await resStats.json());

      const resUsers = await fetch(`${API_URL}/admin/users`, { headers: { 'Authorization': `Bearer ${token}` } });
      if (resUsers.ok) setAdminUsers(await resUsers.json());

      loadAdminCoupons();
      loadPending499kOrders();
      loadAdminHistory();
    } catch (err) {}
  };

  const handleAdminResetPassword = async (userId, username, tag) => {
    const newPassword = window.prompt(`🔑 ตั้งรหัสผ่านใหม่ให้ ${username}#${tag}\n\nกรุณาระบุรหัสผ่านใหม่ (อย่างน้อย 4 ตัวอักษร):`);
    if (!newPassword) return;
    if (newPassword.trim().length < 4) {
      return showNotification('❌ รหัสผ่านใหม่ต้องมีอย่างน้อย 4 ตัวอักษร', 'error');
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/admin/users/${userId}/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` },
        body: JSON.stringify({ newPassword: newPassword.trim() })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showNotification(`✓ ${data.message}`, 'success');
      } else {
        showNotification(data.message || 'รีเซ็ตรหัสผ่านไม่สำเร็จ', 'error');
      }
    } catch (err) {
      showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
    }
    setLoading(false);
  };

  const handleUpdateBalance = async (userId, username, tag, currentBalance, action) => {
    const actionText = action === 'add' ? 'เพิ่มเงินให้' : 'หักเงินจาก';
    const amount = prompt(`ต้องการ ${actionText} ${username}#${tag}\nยอดปัจจุบัน: ฿${currentBalance}\n\nระบุจำนวนเงินที่ต้องการ (บาท):`);
    
    if (!amount || isNaN(amount) || amount <= 0) return;
    
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/admin/users/balance`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` },
        body: JSON.stringify({ userId, amount, action })
      });
      const data = await res.json();
      if (res.ok) {
        showNotification(data.message, 'success');
        loadAdminData();
      } else {
        showNotification(data.message, 'error');
      }
    } catch (err) { showNotification('เกิดข้อผิดพลาดในการปรับยอดเงิน', 'error'); }
    setLoading(false);
  };

const handleGetSteamGuard = async (orderId) => {
    setFetchingCode(prev => ({ ...prev, [orderId]: true }));
    try {
      const res = await fetch(`${API_URL}/orders/${orderId}/steam-guard`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSteamCodes(prev => ({ ...prev, [orderId]: data.code }));
        setGuardCooldowns(prev => ({ ...prev, [orderId]: 60 }));
        showNotification('ดึงโค้ด Steam Guard สำเร็จ!', 'success');
      } else {
        showNotification(data.message || 'ขอโค้ดไม่สำเร็จ', 'error');
      }
    } catch (err) {
      showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
    }
    setFetchingCode(prev => ({ ...prev, [orderId]: false }));
  };

  const handleBuy = async (product) => {
    // 🔥 ถ้าระบบตรวจเจอว่าเป็น "ไอดีเช่า" ให้เปิดดูตารางเช่า 30 วัน & สถานะว่างแบบเรียลไทม์ได้ทันที (แม้ยังไม่ล็อกอิน)
    if (product.badge === 'ไอดีเช่า') {
      setLoading(true);
      try {
        const res = await fetch(`${API_URL}/products/${product._id}/rental-rates`);
        const data = await res.json();
        if (res.ok && data.success) {
          const accounts = Array.isArray(data.accounts) ? data.accounts : [];
          const firstAccount = accounts[0] || null;
          const ratesToUse = (firstAccount && firstAccount.rates && firstAccount.rates.length > 0)
            ? firstAccount.rates
            : (data.rates || []);

          setRentalAccounts(accounts);
          setSelectedRentalAccount(firstAccount);
          setRentalSummary(data.summary || null);
          setRentalRates(ratesToUse);
          setSelectedRate(ratesToUse[0] || null);
          setRentalStartInput(formatLocalDateTimeInput(getNowHalfHourSlot()));
          setShowRentalModal(product);
        } else {
          showNotification(data.message || 'ดึงข้อมูลตารางเช่าไม่สำเร็จ', 'error');
        }
      } catch (err) {
        showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
      }
      setLoading(false);
      return;
    }

    if (isGuest) {
      showNotification('⚠ กรุณาเข้าสู่ระบบเพื่อสั่งซื้อสินค้า', 'warning');
      setAuthMode('login');
      setCurrentPage('auth');
      return;
    }

    const isSteamProd = Boolean(
      product.is499k ||
      product.isXtraxia ||
      product.badge === 'ไอดีเช่า' ||
      String(product.badge || '').toUpperCase().includes('STEAM') ||
      String(product.category || '').toUpperCase().includes('STEAM')
    );
    if (product.isXtraxia && Array.isArray(product.xtraxiaVariants) && product.xtraxiaVariants.length > 0) {
      const firstAvail = product.xtraxiaVariants.find(v => v.available !== false && (v.stock === null || v.stock === undefined || v.stock > 0)) || product.xtraxiaVariants[0];
      setSelectedXtraxiaVariant(firstAvail || null);
    } else {
      setSelectedXtraxiaVariant(null);
    }
    setAppliedCoupon(null);
    setCouponError('');
    if (!isSteamProd && savedCoupon && savedCoupon.code) {
      setCouponInput(savedCoupon.code);
      setShowBuyModal(product);
      handleApplyCoupon(product, savedCoupon.code);
    } else {
      setCouponInput('');
      setShowBuyModal(product);
    }
  };

  const handleGenerateQR = async () => {
    if (!refillAmount || isNaN(refillAmount) || Number(refillAmount) < 1) {
      return showNotification("⚠ กรุณากรอกจำนวนเงินให้ถูกต้อง", "warning");
    }
    setLoading(true); 
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/refill/generate-qr`, { 
        method: 'POST', 
        headers: { 
          'Content-Type': 'application/json', 
          'Authorization': `Bearer ${token}` 
        }, 
        body: JSON.stringify({ amount: refillAmount }) 
      });
      const data = await response.json();
      if (data.success) { 
        setQrImage(data.qrImage); 
        setExpectedAmount(data.amount); 
      } else {
        showNotification(data.message, 'error');
      }
    } catch (error) { 
      showNotification("❌ เกิดข้อผิดพลาด", 'error'); 
    } finally { 
      setLoading(false); 
    }
  };

  const handleSlipUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSlipImage(file);
      const reader = new FileReader();
      reader.onload = (evt) => setSlipPreview(evt.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleRedeemPromoCode = async () => {
    if (!promoCodeInput.trim()) return showNotification('⚠ กรุณากรอกโค้ดส่วนลดก่อน', 'warning');
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/refill/redeem-code`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ code: promoCodeInput })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        if (data.type === 'discount_coupon' && data.coupon) {
          setSavedCoupon(data.coupon);
          try { localStorage.setItem('savedDiscountCoupon', JSON.stringify(data.coupon)); } catch (e) {}
          showNotification(data.message, 'success');
          setPromoCodeInput('');
        } else {
          setUser({ ...user, balance: data.newBalance });
          showNotification(`✓ ${data.message}`, 'success');
          setPromoCodeInput('');
        }
      } else {
        showNotification(data.message || 'ใช้โค้ดไม่สำเร็จ', 'error');
      }
    } catch (err) {
      showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
    }
    setLoading(false);
  };

  const submitSlip = async () => {
    if (!slipImage) return showNotification('⚠ กรุณาเลือกรูปสลิปก่อน', 'warning');
    
    const formData = new FormData(); 
    formData.append('slip', slipImage); 
    formData.append('amount', expectedAmount); 
    
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/refill/verify`, { 
        method: 'POST', 
        headers: { 'Authorization': `Bearer ${token}` }, 
        body: formData 
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setUser({ ...user, balance: data.newBalance }); 
        showNotification(`✓ ${data.message}`, 'success');
        setSlipImage(null); 
        setSlipPreview(null); 
        setQrImage(null); 
        setRefillAmount(''); 
        loadRefillHistory();
      } else { 
        showNotification(data.message || 'สแกนสลิปไม่ผ่าน', 'error'); 
      }
    } catch (err) { 
      showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error'); 
    }
    setLoading(false);
  };

  const confirmPurchase = async () => {
    const product = showBuyModal;
    if (product.isXtraxia && (!selectedXtraxiaVariant || selectedXtraxiaVariant.available === false || (selectedXtraxiaVariant.stock !== null && selectedXtraxiaVariant.stock !== undefined && selectedXtraxiaVariant.stock <= 0))) {
      showNotification('⚠ กรุณาเลือกแพ็กเกจที่พร้อมขายก่อนสั่งซื้อ', 'warning');
      return;
    }
    const basePrice = product.isXtraxia && selectedXtraxiaVariant ? Number(selectedXtraxiaVariant.price) : Number(product.price);
    const payPrice = appliedCoupon ? appliedCoupon.finalPrice : basePrice;
    if (user.balance < payPrice) {
      showNotification('⚠ ยอดเงินไม่พอ กรุณาเติมเงิน', 'warning');
      return;
    }

    const usedCouponCode = appliedCoupon ? appliedCoupon.code : undefined;
    const chosenVariantId = product.isXtraxia && selectedXtraxiaVariant ? selectedXtraxiaVariant.id : undefined;
    setShowBuyModal(null);
    setSelectedXtraxiaVariant(null);
    setAppliedCoupon(null);
    setCouponInput('');
    setCouponError('');
    
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/orders`, { 
        method: 'POST', 
        headers: { 
          'Authorization': `Bearer ${token}`, 
          'Content-Type': 'application/json' 
        }, 
        body: JSON.stringify({ 
          productId: product._id, 
          productName: product.name, 
          price: payPrice,
          couponCode: usedCouponCode,
          variantId: chosenVariantId
        }) 
      });
  
      const data = await res.json();
      if (res.ok) { 
        setUser({ ...user, balance: data.newBalance }); 
        if (usedCouponCode) {
          setSavedCoupon(null);
          try { localStorage.removeItem('savedDiscountCoupon'); } catch (e) {}
        }
        showNotification(
          (data.pending499k || data.pendingXtraxia)
            ? `⏳ ${data.message}`
            : `✓ ซื้อ ${product.name} สำเร็จ! ไปที่ประวัติเพื่อรับของ`,
          'success'
        ); 
        loadOrders(); 
        loadProducts();
      } else { 
        showNotification(data.message, 'error'); 
      }
    } catch (err) {}
  };

const confirmRentalPurchase = async () => {
    if (isGuest || !user) {
      setShowRentalModal(null);
      showNotification('⚠ กรุณาเข้าสู่ระบบก่อนทำการเช่าไอดี', 'warning');
      setAuthMode('login');
      setCurrentPage('auth');
      return;
    }
    if (!selectedRate) {
      showNotification('⚠ กรุณาเลือกระยะเวลาเช่า', 'warning');
      return;
    }
    if (user.balance < selectedRate.price) {
      showNotification('⚠ ยอดเงินไม่พอ กรุณาเติมเงิน', 'warning');
      return;
    }

    const chosenStart = rentalStartInput ? new Date(rentalStartInput) : getNowHalfHourSlot();
    const chosenStartMs = chosenStart.getTime();
    const chosenEndMs = chosenStartMs + selectedRate.days * 24 * 60 * 60 * 1000;
    const busyList = selectedRentalAccount?.busy || [];
    const isOverlapping = busyList.some((b) => new Date(b.start).getTime() < chosenEndMs && new Date(b.end).getTime() > chosenStartMs);
    if (isOverlapping) {
      showNotification('⚠ เวลาที่เลือกซ้อนทับกับคิวที่มีคนเช่าแล้ว กรุณาเลือกเวลาอื่นหรือเปลี่ยนบัญชี', 'warning');
      return;
    }
    
    const product = showRentalModal; 
    setShowRentalModal(null); 
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/orders`, { 
        method: 'POST', 
        headers: { 
          'Authorization': `Bearer ${token}`, 
          'Content-Type': 'application/json' 
        }, 
        body: JSON.stringify({ 
          productId: product._id, 
          productName: `${product.name} (เช่า ${selectedRate.days} วัน)`,
          price: selectedRate.price,
          durationDays: selectedRate.days,
          startAt: chosenStart.toISOString(),
          accountId: selectedRentalAccount?.accountId ?? undefined
        }) 
      });
  
      const data = await res.json();
      if (res.ok) { 
        setUser({ ...user, balance: data.newBalance }); 
        showNotification(
          data.pending499k
            ? `⏳ ${data.message}`
            : `✓ เช่า ${product.name} สำเร็จ! ไปที่ประวัติเพื่อรับของ`,
          'success'
        ); 
        loadOrders(); 
        loadProducts();
      } else { 
        showNotification(data.message, 'error'); 
      }
    } catch (err) {}
    setLoading(false);
  };

  const handleAuth = async (e) => {
    e.preventDefault(); 
    setLoading(true);
    try {
      const endpoint = authMode === 'signup' ? '/auth/signup' : '/auth/login';
      const res = await fetch(`${API_URL}${endpoint}`, { 
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify(formData) 
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('token', data.token); 
        setUser(data.user); 
        setIsGuest(false); 
        setCurrentPage('shop'); 
        showNotification('✓ เข้าสู่ระบบสำเร็จ', 'success'); 
        setFormData({ username: '', email: '', password: '' });
        loadCheckInStatus(true);
      } else { 
        showNotification(data.message || 'ข้อมูลไม่ถูกต้อง', 'error'); 
      }
    } catch (err) { 
      showNotification('เกิดข้อผิดพลาด', 'error'); 
    }
    setLoading(false);
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passForm.newPassword !== passForm.confirmPassword) return showNotification('⚠ รหัสผ่านใหม่ไม่ตรงกัน!', 'error');
    if (passForm.newPassword.length < 6) return showNotification('⚠ รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร', 'warning');
    showNotification('⏳ ระบบกำลังประมวลผล...', 'info');
    setTimeout(() => { 
      showNotification('✓ เปลี่ยนรหัสผ่านสำเร็จ', 'success'); 
      setPassForm({ oldPassword: '', newPassword: '', confirmPassword: '' }); 
    }, 1000);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setIsGuest(false);
    setCurrentPage('landing'); 
    showNotification('✓ ออกจากระบบสำเร็จ', 'success');
  };

  const showNotification = (msg, type = 'info') => {
    setNotification({ msg, type }); 
    setTimeout(() => setNotification(null), 3000);
  };

  // 🔥 จัดกลุ่มหมวดหมู่ใหม่ แยก Steam Offline กับ ไอดีเช่า ออกจากกัน
  const processedProducts = products.map(p => {
    let newCategory = p.category;
    
    // ถ้าป้ายกำกับคือ 'ไอดีเช่า' ให้แยกปุ่มเป็นหมวด Steam ไอดีเช่า
    if (p.badge === 'ไอดีเช่า') {
      newCategory = 'Steam ไอดีเช่า';
    } 
    // ถ้าเป็น Steam Game ปกติ ให้เปลี่ยนชื่อปุ่มเป็น Steam Offline
    else if (p.category === 'Steam Game' || p.category === 'STEAM OFFLINE') {
      newCategory = 'Steam Offline';
    }
    
    return { ...p, category: newCategory };
  });

  const filteredProducts = selectedCategory === 'ทั้งหมด' 
    ? processedProducts 
    : processedProducts.filter(p => p.category === selectedCategory);
  
  const categories = ['ทั้งหมด', ...new Set(processedProducts.map(p => p.category))];

  const filteredAdminUsers = adminUsers.filter(u =>
    `${u.username}#${u.tag}`.toLowerCase().includes(userSearch.toLowerCase()) || 
    u.email.toLowerCase().includes(userSearch.toLowerCase())
  );

  const globalStyles = `
    @import url('https://fonts.googleapis.com/css2?family=Prompt:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=JetBrains+Mono:wght@400;600;700&display=swap');
    :root {
      --brand-primary: #f5c542;
      --brand-secondary: #d4af37;
      --brand-accent: #fbbf24;
      --brand-gold: #f5c542;
      --brand-mint: #34d399;
    }
    body {
      margin: 0;
      padding: 0;
      font-family: 'Prompt', 'Plus Jakarta Sans', sans-serif;
      background-color: #040406;
      color: #f8fafc;
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
    }
    .font-poppins, h1, .eng-num { font-family: 'Plus Jakarta Sans', 'Prompt', sans-serif; font-variant-numeric: tabular-nums; }
    .font-mono-num { font-family: 'JetBrains Mono', monospace; font-variant-numeric: tabular-nums; }

    /* Clean Obsidian Ambient Surface */
    .ambient-bg {
      background: #060608;
    }

    .brand-gradient-text {
      background: linear-gradient(180deg, #fef3c7 0%, #f5c542 55%, #c9961a 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .logo-glitch { position: relative; display: inline-flex; align-items: center; transition: all 0.25s ease; }
    .logo-glitch:hover { filter: drop-shadow(0 0 10px rgba(212, 175, 55, 0.35)); }
    .logo-shine {
      background: linear-gradient(120deg, #f8fafc 20%, #f5d061 50%, #d4af37 72%, #f8fafc 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: shine 6s linear infinite;
    }
    @keyframes shine { to { background-position: 200% center; } }

    /* Unified Luxury Button System (Matte Champagne Gold & Obsidian) */
    .btn-soc-primary {
      background: linear-gradient(180deg, #caa02a 0%, #a57d16 100%);
      color: #ffffff;
      border: 1px solid rgba(245, 208, 100, 0.42);
      box-shadow: inset 0 1px 0 rgba(255, 248, 220, 0.28), 0 2px 10px rgba(0, 0, 0, 0.42);
      transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s cubic-bezier(0.25, 0.8, 0.25, 1), box-shadow 0.2s ease;
    }
    .btn-soc-primary:hover:not(:disabled) {
      background: linear-gradient(180deg, #d7ad34 0%, #b58a1d 100%);
      border-color: rgba(250, 220, 120, 0.6);
      box-shadow: inset 0 1px 0 rgba(255, 252, 230, 0.34), 0 6px 18px rgba(0, 0, 0, 0.5);
      transform: translateY(-1px);
    }
    .btn-soc-primary:active:not(:disabled) {
      transform: scale(0.98);
    }
    .btn-soc-pill-active {
      background: rgba(212, 175, 55, 0.14);
      color: #f5d061;
      border: 1px solid rgba(245, 208, 97, 0.55);
      box-shadow: inset 0 1px 0 rgba(255, 248, 220, 0.14);
      font-weight: 700;
    }

    .glass-panel {
      background: rgba(13, 13, 18, 0.84);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(255, 255, 255, 0.075);
      box-shadow: 0 8px 28px 0 rgba(0, 0, 0, 0.45);
    }

    /* Morphing Floating Pill Navbar (expands at top, shrinks to capsule on scroll) */
    .soc-header-shell {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 50;
      pointer-events: none;
      padding: 0;
      transition: padding 0.42s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .soc-header-shell.is-scrolled {
      padding: 12px 14px 0;
    }
    .soc-header-bar {
      pointer-events: auto;
      margin: 0 auto;
      width: 100%;
      max-width: 100%;
      border-radius: 0px;
      background: rgba(4, 4, 6, 0.86);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(255, 255, 255, 0.0);
      border-bottom-color: rgba(255, 255, 255, 0.06);
      box-shadow: 0 0 0 rgba(0, 0, 0, 0);
      transition:
        max-width 0.48s cubic-bezier(0.22, 1, 0.36, 1),
        border-radius 0.48s cubic-bezier(0.22, 1, 0.36, 1),
        background 0.35s ease,
        border-color 0.35s ease,
        box-shadow 0.42s ease;
    }
    .soc-header-shell.is-scrolled .soc-header-bar {
      max-width: 1180px;
      border-radius: 9999px;
      background: rgba(11, 11, 16, 0.90);
      border-color: rgba(245, 208, 97, 0.20);
      box-shadow: 0 14px 40px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 248, 220, 0.08);
    }
    .soc-header-shell.is-scrolled .soc-header-bar.has-mobile-menu {
      border-radius: 22px;
    }
    .soc-header-inner {
      margin: 0 auto;
      max-width: 1400px;
      height: 68px;
      padding: 0 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      transition:
        height 0.42s cubic-bezier(0.22, 1, 0.36, 1),
        padding 0.42s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .soc-header-shell.is-scrolled .soc-header-inner {
      height: 58px;
      padding: 0 18px;
    }
    @media (max-width: 639px) {
      .soc-header-shell.is-scrolled {
        padding: 8px 10px 0;
      }
      .soc-header-inner {
        height: 62px;
        padding: 0 12px;
      }
      .soc-header-shell.is-scrolled .soc-header-inner {
        height: 54px;
        padding: 0 12px;
      }
    }

    /* Floating Capsule Navbar */
    .gummy-nav-capsule {
      background: rgba(14, 14, 20, 0.85);
      border: 1px solid rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(16px);
      border-radius: 9999px;
      padding: 5px;
      align-items: center;
      gap: 4px;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.45);
      transition: background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease, padding 0.35s ease;
    }
    .soc-header-shell.is-scrolled .gummy-nav-capsule {
      background: transparent;
      border-color: transparent;
      box-shadow: none;
      padding: 0;
    }
    .gummy-nav-item {
      padding: 7px 14px;
      border-radius: 9999px;
      font-size: 13px;
      font-weight: 500;
      color: #a1a1aa;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: all 0.25s ease;
      white-space: nowrap;
      cursor: pointer;
    }
    .gummy-nav-item:hover:not(.is-active) {
      color: #fff;
      background: rgba(255, 255, 255, 0.06);
    }
    .gummy-nav-item.is-active {
      color: #fff;
      font-weight: 700;
      background: rgba(212, 175, 55, 0.14);
      border: 1px solid rgba(212, 175, 55, 0.35);
      box-shadow: inset 0 1px 0 rgba(255, 248, 220, 0.12);
    }
    .gummy-nav-item.is-active svg {
      color: #f5c542;
    }

    /* Hero Video / GIF Stage */
    .rank1-hero-stage {
      position: relative;
      width: 100%;
      perspective: 1800px;
    }
    .rank1-hero-glow {
      position: absolute;
      inset: -10px;
      border-radius: 32px;
      background: linear-gradient(90deg, rgba(212, 175, 55, 0.22), rgba(245, 197, 66, 0.14), rgba(212, 175, 55, 0.2));
      filter: blur(26px);
      opacity: 0.24;
      z-index: 0;
      pointer-events: none;
    }
    .rank1-hero-banner-wrap {
      position: relative;
      z-index: 1;
      border-radius: 26px;
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: #0b0b12;
      box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.75);
      transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease;
    }
    .rank1-hero-banner-wrap:hover {
      transform: translateY(-2px);
      border-color: rgba(212, 175, 55, 0.5);
    }
    .rank1-hero-sheen {
      position: absolute;
      inset: 0;
      background: linear-gradient(115deg, rgba(255,255,255,0.08) 0%, transparent 35%, transparent 65%, rgba(212,175,55,0.07) 100%);
      pointer-events: none;
      z-index: 2;
    }

    /* Marquee */
    .marquee-mask {
      -webkit-mask-image: linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%);
      mask-image: linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%);
    }
    @keyframes marqueeScroll {
      0% { transform: translateX(0%); }
      100% { transform: translateX(-50%); }
    }
    .marquee-track {
      display: flex;
      width: max-content;
      animation: marqueeScroll 28s linear infinite;
    }
    .marquee-track:hover {
      animation-play-state: paused;
    }

    @keyframes mascotBob {
      0%, 100% { transform: translateY(0px) rotate(-2deg); }
      50% { transform: translateY(-6px) rotate(2deg); }
    }
    .mascot-bob { animation: mascotBob 3.2s ease-in-out infinite; }

    .smooth-hover { transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1); }
    .smooth-hover:hover {
      transform: translateY(-3px);
      border-color: rgba(245, 208, 97, 0.34);
      box-shadow: 0 14px 32px -12px rgba(0, 0, 0, 0.7);
    }
    .smooth-btn { transition: all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1); }
    .smooth-btn:hover { transform: translateY(-2px); }
    .smooth-btn:active { transform: scale(0.97); }

    /* ✨ Gummy-inspired Luxury Black & Gold Product Hover Animation */
    @keyframes socSparkTwinkle {
      0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.92; }
      50% { transform: scale(1.22) rotate(14deg); opacity: 1; }
    }
    .soc-hover-overlay {
      opacity: 0;
      transition: opacity 0.28s ease;
    }
    .group:hover .soc-hover-overlay {
      opacity: 1;
    }
    .soc-hover-brand {
      transform: translateY(10px) scale(0.78);
      opacity: 0;
      transition: transform 0.38s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.26s ease;
    }
    .group:hover .soc-hover-brand {
      transform: translateY(0) scale(1);
      opacity: 1;
    }
    .soc-hover-cta {
      transform: translateY(16px) scale(0.88);
      opacity: 0;
      transition: transform 0.42s cubic-bezier(0.34, 1.56, 0.64, 1) 0.05s, opacity 0.28s ease 0.05s, filter 0.2s ease;
    }
    .group:hover .soc-hover-cta {
      transform: translateY(0) scale(1);
      opacity: 1;
    }
    .soc-hover-cta:hover {
      filter: brightness(1.12);
    }

    /* ✨ Luxury Black & Gold SOCIETY×SHOP Splash Loader */
    @keyframes socLoaderSpin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    @keyframes socLoaderSpinRev {
      from { transform: rotate(360deg); }
      to { transform: rotate(0deg); }
    }
    @keyframes socLoaderShine {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes socLoaderBeam {
      0% { transform: translateX(-120%); }
      100% { transform: translateX(320%); }
    }
    @keyframes socLoaderPulse {
      0%, 100% { opacity: 0.45; transform: scale(0.96); }
      50% { opacity: 0.85; transform: scale(1.04); }
    }
    @keyframes socLoaderDot {
      0%, 80%, 100% { opacity: 0.25; transform: translateY(0); }
      40% { opacity: 1; transform: translateY(-3px); }
    }
    .soc-loader-overlay {
      position: fixed;
      inset: 0;
      z-index: 9999;
      background:
        radial-gradient(ellipse 55% 45% at 50% 48%, rgba(212, 175, 55, 0.13), transparent 72%),
        #050507;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: opacity 0.48s cubic-bezier(0.22, 1, 0.36, 1), transform 0.48s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .soc-loader-overlay.is-fading {
      opacity: 0;
      transform: scale(1.03);
      pointer-events: none;
    }
    .soc-loader-wordmark {
      background: linear-gradient(110deg, #b8861e 0%, #f5d061 30%, #fff7d6 48%, #f5c542 62%, #b8861e 100%);
      background-size: 220% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: socLoaderShine 2.4s linear infinite;
    }
    .soc-loader-ring {
      animation: socLoaderSpin 6.5s linear infinite;
    }
    .soc-loader-ring-rev {
      animation: socLoaderSpinRev 10s linear infinite;
    }

    /* 🎯 Animated Luxury Gold Aim Crosshair Cursor (Desktop mouse only) */
    @media (hover: hover) and (pointer: fine) {
      body.soc-custom-cursor-active,
      body.soc-custom-cursor-active a,
      body.soc-custom-cursor-active button,
      body.soc-custom-cursor-active [role="button"],
      body.soc-custom-cursor-active label,
      body.soc-custom-cursor-active .cursor-pointer {
        cursor: none !important;
      }
      body.soc-custom-cursor-active input,
      body.soc-custom-cursor-active textarea,
      body.soc-custom-cursor-active select {
        cursor: auto !important;
      }
    }
    .soc-cursor-dot {
      position: fixed;
      top: 0;
      left: 0;
      width: 7px;
      height: 7px;
      margin-left: -3.5px;
      margin-top: -3.5px;
      border-radius: 9999px;
      background: #fef08a;
      box-shadow: 0 0 10px rgba(245, 208, 97, 0.95);
      pointer-events: none;
      z-index: 10050;
      opacity: 0;
      will-change: transform, opacity;
      transition: opacity 0.18s ease, width 0.2s ease, height 0.2s ease, margin 0.2s ease, background 0.2s ease;
    }
    .soc-cursor-dot.is-visible { opacity: 1; }
    .soc-cursor-dot.is-hover {
      width: 5px;
      height: 5px;
      margin-left: -2.5px;
      margin-top: -2.5px;
      background: #ffffff;
    }
    .soc-cursor-dot.is-down {
      width: 9px;
      height: 9px;
      margin-left: -4.5px;
      margin-top: -4.5px;
    }
    .soc-cursor-ring {
      position: fixed;
      top: 0;
      left: 0;
      width: 34px;
      height: 34px;
      margin-left: -17px;
      margin-top: -17px;
      pointer-events: none;
      z-index: 10049;
      opacity: 0;
      will-change: transform, opacity;
      transition: opacity 0.22s ease;
    }
    .soc-cursor-ring.is-visible { opacity: 1; }
    .soc-cursor-ring-inner {
      position: relative;
      display: block;
      width: 100%;
      height: 100%;
      border-radius: 9999px;
      border: 1.5px solid rgba(245, 208, 97, 0.58);
      box-shadow: 0 0 14px rgba(212, 175, 55, 0.18);
      transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.22s ease, background 0.22s ease, border-radius 0.26s ease;
    }
    .soc-cursor-ring.is-hover .soc-cursor-ring-inner {
      transform: scale(1.22) rotate(45deg);
      border-color: rgba(254, 240, 138, 0.92);
      background: rgba(245, 208, 97, 0.08);
      border-radius: 8px;
      box-shadow: 0 0 18px rgba(245, 208, 97, 0.35);
    }
    .soc-cursor-ring.is-down .soc-cursor-ring-inner {
      transform: scale(0.76) rotate(45deg);
      border-color: #ffffff;
    }
    .soc-ch-tick {
      position: absolute;
      background: #f5d061;
      opacity: 0;
      transition: opacity 0.2s ease;
    }
    .soc-cursor-ring.is-hover .soc-ch-tick {
      opacity: 1;
    }
    .soc-ch-t { width: 1.5px; height: 6px; left: 50%; top: -4px; transform: translateX(-50%); }
    .soc-ch-b { width: 1.5px; height: 6px; left: 50%; bottom: -4px; transform: translateX(-50%); }
    .soc-ch-l { height: 1.5px; width: 6px; top: 50%; left: -4px; transform: translateY(-50%); }
    .soc-ch-r { height: 1.5px; width: 6px; top: 50%; right: -4px; transform: translateY(-50%); }
    @keyframes socCursorRipple {
      0% { transform: translate(-50%, -50%) scale(0.35); opacity: 0.9; }
      100% { transform: translate(-50%, -50%) scale(2.15); opacity: 0; }
    }
    .soc-cursor-ripple {
      position: fixed;
      width: 28px;
      height: 28px;
      border-radius: 9999px;
      border: 1.5px solid #f5d061;
      pointer-events: none;
      z-index: 10048;
      animation: socCursorRipple 0.52s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    .soc-loader-glow {
      animation: socLoaderPulse 2.8s ease-in-out infinite;
    }
    .soc-loader-beam {
      animation: socLoaderBeam 1.35s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    }
    .soc-spark-wrap {
      transform: scale(0) rotate(-35deg);
      opacity: 0;
      transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease;
    }
    .group:hover .soc-spark-wrap {
      transform: scale(1) rotate(0deg);
      opacity: 1;
    }
    .group:hover .soc-spark-star {
      animation: socSparkTwinkle 2.2s ease-in-out infinite;
    }

    .nav-btn {
      position: relative;
      padding: 0.55rem 1.05rem;
      border-radius: 9999px;
      cursor: pointer;
      transition: all 0.2s ease;
      color: #d4d4d8;
      background: rgba(255, 255, 255, 0.035);
      border: 1px solid rgba(255, 255, 255, 0.12);
      font-weight: 500;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .nav-btn.active {
      color: #f5d061;
      background: rgba(212, 175, 55, 0.14);
      font-weight: 700;
      border: 1px solid rgba(245, 208, 97, 0.55);
      box-shadow: inset 0 1px 0 rgba(255, 248, 220, 0.14);
    }
    .nav-btn:hover:not(.active) {
      color: #fff;
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(245, 208, 97, 0.35);
    }
    .fade-in { animation: fadeIn 0.45s cubic-bezier(0.25, 0.8, 0.25, 1) forwards; }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .key-box {
      background: repeating-linear-gradient(45deg, rgba(0,0,0,0.2), rgba(0,0,0,0.2) 10px, rgba(20,20,20,0.2) 10px, rgba(20,20,20,0.2) 20px);
    }
    .custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
    .custom-scrollbar::-webkit-scrollbar-track { background: rgba(255,255,255,0.02); }
    .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(212,175,55,0.35); border-radius: 9999px; }
  `;

  if (currentPage === 'auth' && !user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
        <style>{globalStyles}</style>
        <ParticlesBackground />
        <CustomCursor />

        <div className="glass-panel w-full max-w-md rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 fade-in relative z-10 border border-yellow-500/20 shadow-[0_0_50px_rgba(212,175,55,0.05)]">
          <button 
            onClick={() => setCurrentPage('landing')} 
            className="absolute top-6 left-6 text-gray-500 hover:text-white transition-colors"
          >
            ← กลับ
          </button>

          <div className="logo-glitch group flex flex-col items-center justify-center mb-2 mt-6">
            <h1 className="text-4xl font-black tracking-wider logo-shine uppercase font-poppins">
              SOCIETY<span className="text-white">×</span>SHOP
            </h1>
            <div className="flex gap-1 mt-1 opacity-50 group-hover:opacity-100 transition-opacity">
              <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse"></div>
              <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse [animation-delay:0.2s]"></div>
              <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse [animation-delay:0.4s]"></div>
            </div>
          </div>
          <p className="text-gray-400 text-center text-sm mb-8 tracking-widest font-poppins">&nbsp;</p>

          <div className="flex gap-2 mb-6 bg-black/40 p-1 rounded-xl">
            <button 
              onClick={() => setAuthMode('login')} 
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all duration-300 ${authMode === 'login' ? 'bg-yellow-500 text-black shadow-md' : 'text-gray-400 hover:text-white'}`}
            >
              เข้าสู่ระบบ
            </button>
            <button 
              onClick={() => setAuthMode('signup')} 
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all duration-300 ${authMode === 'signup' ? 'bg-yellow-500 text-black shadow-md' : 'text-gray-400 hover:text-white'}`}
            >
              สมัครสมาชิก
            </button>
          </div>

          {authMode === 'forgot' ? (
            <div className="fade-in space-y-4">
              <p className="text-gray-400 text-sm text-center mb-4">กรอกอีเมลที่ใช้สมัครเพื่อส่งคำขอรีเซ็ตรหัสผ่านถึงแอดมิน (ไม่ต้องรอเมล OTP)</p>
              <input 
                type="email" 
                placeholder="อีเมลของคุณ (Email)" 
                value={forgotEmail} 
                onChange={(e) => setForgotEmail(e.target.value)} 
                className="w-full px-5 py-3.5 bg-black/40 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:border-yellow-500 transition-all placeholder-gray-500" 
                required
              />
              <button 
                onClick={async () => {
                  if(!forgotEmail) return showNotification('กรุณากรอกอีเมล', 'warning');
                  setLoading(true);
                  try {
                    const res = await fetch(`${API_URL}/auth/forgot-password`, { 
                      method: 'POST', 
                      headers: { 'Content-Type': 'application/json' }, 
                      body: JSON.stringify({ email: forgotEmail }) 
                    });
                    const data = await res.json();
                    if(res.ok) { 
                      showNotification(data.message, 'success'); 
                      setForgotEmail('');
                    } else {
                      showNotification(data.message, 'error');
                    }
                  } catch(e) { 
                    showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error'); 
                  }
                  setLoading(false);
                }} 
                disabled={loading} 
                className="btn-soc-primary w-full mt-2 py-4 font-bold text-base rounded-xl disabled:opacity-50"
              >
                {loading ? 'กำลังส่งคำขอ...' : 'ส่งคำขอรีเซ็ตรหัสผ่านถึงแอดมิน'}
              </button>
              <a
                href={STORE_LINKS.discord}
                target="_blank"
                rel="noreferrer"
                className="smooth-btn w-full py-3.5 bg-[#5865F2]/20 border border-[#5865F2]/50 text-[#7289da] hover:bg-[#5865F2] hover:text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare size={16} /> ทัก Discord เพื่อรับรหัสผ่านใหม่
              </a>
              <button onClick={() => setAuthMode('login')} className="w-full mt-2 text-gray-500 text-sm hover:text-white transition-colors">
                ← กลับไปหน้าเข้าสู่ระบบ
              </button>
            </div>
          ) : authMode === 'reset' ? (
            <div className="fade-in space-y-4">
              <p className="text-gray-400 text-sm text-center mb-4">กรอกรหัส OTP จากอีเมล และตั้งรหัสผ่านใหม่</p>
              <input 
                type="text" 
                placeholder="รหัส OTP 6 หลัก" 
                value={resetData.otp} 
                onChange={(e) => setResetData({...resetData, otp: e.target.value})} 
                className="w-full px-5 py-3.5 bg-black/40 border border-gray-700/50 rounded-xl text-white tracking-widest text-center text-lg focus:outline-none focus:border-yellow-500 transition-all placeholder-gray-500" 
                required 
                maxLength={6}
              />
              <input 
                type="password" 
                placeholder="รหัสผ่านใหม่" 
                value={resetData.newPassword} 
                onChange={(e) => setResetData({...resetData, newPassword: e.target.value})} 
                className="w-full px-5 py-3.5 bg-black/40 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:border-yellow-500 transition-all placeholder-gray-500" 
                required
              />
              <button 
                onClick={async () => {
                  if(!resetData.otp || !resetData.newPassword) return showNotification('กรอกข้อมูลให้ครบ', 'warning');
                  setLoading(true);
                  try {
                    const res = await fetch(`${API_URL}/auth/reset-password`, { 
                      method: 'POST', 
                      headers: { 'Content-Type': 'application/json' }, 
                      body: JSON.stringify({ email: forgotEmail, otp: resetData.otp, newPassword: resetData.newPassword }) 
                    });
                    const data = await res.json();
                    if(res.ok) { 
                      showNotification(data.message, 'success'); 
                      setAuthMode('login'); 
                      setResetData({otp:'', newPassword:''}); 
                      setForgotEmail(''); 
                    } else {
                      showNotification(data.message, 'error');
                    }
                  } catch(e) { 
                    showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error'); 
                  }
                  setLoading(false);
                }} 
                disabled={loading} 
                className="btn-soc-primary w-full mt-2 py-4 font-bold text-lg rounded-xl disabled:opacity-50"
              >
                {loading ? 'กำลังเปลี่ยนรหัส...' : 'ยืนยันรหัสผ่านใหม่'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleAuth} className="space-y-4">
              <div>
                <input 
                  type="text" 
                  placeholder="ชื่อผู้ใช้งาน (Username)" 
                  value={formData.username} 
                  onChange={(e) => setFormData({...formData, username: e.target.value})} 
                  className="w-full px-5 py-3.5 bg-black/40 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:border-yellow-500 transition-all placeholder-gray-500" 
                  required
                />
              </div>
              {authMode === 'signup' && (
                <div className="fade-in">
                  <input 
                    type="email" 
                    placeholder="อีเมล (Email)" 
                    value={formData.email} 
                    onChange={(e) => setFormData({...formData, email: e.target.value})} 
                    className="w-full px-5 py-3.5 bg-black/40 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:border-yellow-500 transition-all placeholder-gray-500" 
                    required
                  />
                </div>
              )}
              <div>
                <input 
                  type="password" 
                  placeholder="รหัสผ่าน (Password)" 
                  value={formData.password} 
                  onChange={(e) => setFormData({...formData, password: e.target.value})} 
                  className="w-full px-5 py-3.5 bg-black/40 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:border-yellow-500 transition-all placeholder-gray-500" 
                  required
                />
              </div>

              {authMode === 'login' && (
                <div className="flex justify-end">
                  <button 
                    type="button" 
                    onClick={() => setAuthMode('forgot')} 
                    className="text-gray-400 text-sm hover:text-yellow-500 transition-colors"
                  >
                    ลืมรหัสผ่าน?
                  </button>
                </div>
              )}

              <button 
                type="submit" 
                disabled={loading} 
                className="btn-soc-primary w-full mt-6 py-3.5 font-bold text-base sm:text-lg rounded-xl disabled:opacity-50"
              >
                {loading ? 'กำลังประมวลผล...' : (authMode === 'signup' ? 'ยืนยันสมัครสมาชิก' : 'เข้าสู่ระบบ')}
              </button>

              <div className="relative flex items-center py-2">
                <div className="flex-grow border-t border-white/10"></div>
                <span className="flex-shrink mx-3 text-xs text-gray-500 font-medium">หรือเข้าสู่ระบบด่วน</span>
                <div className="flex-grow border-t border-white/10"></div>
              </div>

              <button
                type="button"
                onClick={handleDiscordLogin}
                disabled={loading}
                className="smooth-btn w-full py-3.5 bg-[#5865F2] hover:bg-[#4752C4] text-white font-bold text-sm sm:text-base rounded-xl shadow-[0_6px_22px_rgba(88,101,242,0.3)] border border-[#7289da]/30 flex items-center justify-center gap-2.5 disabled:opacity-50"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
                <span>เข้าสู่ระบบด้วย Discord</span>
              </button>
            </form>
          )}

        </div>

        {notification && (
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-6 py-4 rounded-xl font-bold glass-panel fade-in">
            {notification.type === 'success' ? <CheckCircle size={20} className="text-green-400" /> : <AlertCircle size={20} className="text-red-400" />}
            <span className={notification.type === 'success' ? 'text-green-400' : 'text-red-400'}>{notification.msg}</span>
          </div>
        )}
      </div>
    );
  }

  const loadHomeFeatured = async () => {
    try {
      const res = await fetch(`${API_URL}/home-featured`);
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.productIds)) {
          const ids = data.productIds.map(String).filter(Boolean);
          setHomeFeaturedIds(ids);
          setDraftHomeFeaturedIds(ids);
        }
      }
    } catch (err) {}
  };

  const handleSaveHomeFeatured = async (idsToSave) => {
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`${API_URL}/admin/home-featured`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ productIds: idsToSave })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        const saved = Array.isArray(data.productIds) ? data.productIds.map(String) : [];
        setHomeFeaturedIds(saved);
        setDraftHomeFeaturedIds(saved);
        showNotification(`✓ ${data.message}`, 'success');
      } else {
        showNotification(data.message || 'บันทึกสินค้าหน้า Home ไม่สำเร็จ', 'error');
      }
    } catch (err) {
      showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
    }
  };

  const activeIsGuest = !user;
  const totalSoldAll = products.reduce((sum, p) => sum + (p.soldCount || 0), 0) + ticketSoldCount;
  const totalStockAll = products.reduce((sum, p) => sum + (typeof p.stock === 'number' ? p.stock : 99), 0);
  const pinnedFallback = [...processedProducts].sort((a, b) => (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0));
  const selectedHomeProducts = homeFeaturedIds
    .map(id => processedProducts.find(p => String(p._id) === String(id)))
    .filter(Boolean);
  const featuredProducts = selectedHomeProducts.length > 0
    ? [
        ...selectedHomeProducts,
        ...pinnedFallback.filter(p => !selectedHomeProducts.some(sp => String(sp._id) === String(p._id)))
      ].slice(0, Math.max(4, selectedHomeProducts.length))
    : pinnedFallback.slice(0, 4);
  const hotsalePool = [...processedProducts].sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0)).slice(0, 5);
  const currentHotsale = hotsalePool.length > 0 ? hotsalePool[hotsaleIdx % hotsalePool.length] : null;

  const handleHeroMouseMove = (e) => {
    if (typeof window !== 'undefined' && window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 5; // subtle right/left press (±2.5°)
    const rotateX = (0.5 - y) * 4; // subtle top/bottom press (±2°)
    setHeroTilt({
      rotateX,
      rotateY,
      glareX: x * 100,
      glareY: y * 100,
      active: true
    });
  };

  const handleHeroMouseLeave = () => {
    setHeroTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  const ITEMS_PER_PAGE = 16;
  const shopFilteredSorted = filteredProducts
    .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (shopSort === 'popular') {
        const diff = (Number(b.soldCount) || 0) - (Number(a.soldCount) || 0);
        return diff !== 0 ? diff : (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0);
      }
      if (shopSort === 'price_asc') {
        return (Number(a.price) || 0) - (Number(b.price) || 0);
      }
      if (shopSort === 'price_desc') {
        return (Number(b.price) || 0) - (Number(a.price) || 0);
      }
      return (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0);
    });
  const totalShopPages = Math.max(1, Math.ceil(shopFilteredSorted.length / ITEMS_PER_PAGE));
  const safeShopPage = Math.min(shopPage, totalShopPages);
  const paginatedShopProducts = shopFilteredSorted.slice(
    (safeShopPage - 1) * ITEMS_PER_PAGE,
    safeShopPage * ITEMS_PER_PAGE
  );

  const goToShopPage = (pageNum) => {
    const next = Math.max(1, Math.min(totalShopPages, pageNum));
    setShopPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cardThemeColors = [
    { btn: 'btn-soc-primary', pill: 'bg-yellow-500/10 text-yellow-300 border-yellow-500/25', border: 'hover:border-yellow-500/40' },
    { btn: 'btn-soc-primary', pill: 'bg-yellow-500/10 text-yellow-300 border-yellow-500/25', border: 'hover:border-yellow-500/40' },
    { btn: 'btn-soc-primary', pill: 'bg-yellow-500/10 text-yellow-300 border-yellow-500/25', border: 'hover:border-yellow-500/40' },
    { btn: 'btn-soc-primary', pill: 'bg-yellow-500/10 text-yellow-300 border-yellow-500/25', border: 'hover:border-yellow-500/40' }
  ];

  return (
    <div className="min-h-screen ambient-bg relative overflow-x-hidden flex flex-col pb-24 xl:pb-0">
      <style>{globalStyles}</style>

      {/* Luxury Black & Gold Initial Splash Loader */}
      {showSplashLoader && (
        <div
          aria-label="กำลังโหลด SOCIETY×SHOP"
          className={`soc-loader-overlay ${splashFading ? 'is-fading' : ''}`}
        >
          {/* Ultra-fine Obsidian Dot Grid */}
          <div
            className="absolute inset-0 opacity-40 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
              WebkitMaskImage: 'radial-gradient(ellipse 65% 55% at 50% 50%, black 20%, transparent 100%)',
              maskImage: 'radial-gradient(ellipse 65% 55% at 50% 50%, black 20%, transparent 100%)'
            }}
          />

          <div className="relative flex flex-col items-center px-6">
            {/* Ambient Gold Pulse + Dual Orbital Rings behind Logo */}
            <div className="relative flex items-center justify-center mb-7">
              <div className="soc-loader-glow absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-yellow-500/10 blur-3xl pointer-events-none" />
              <div className="soc-loader-ring absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full border border-transparent border-t-[#f5d061]/70 border-r-[#d4af37]/25 pointer-events-none" />
              <div className="soc-loader-ring-rev absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full border border-transparent border-b-[#f5d061]/35 border-l-white/10 pointer-events-none" />

              <div className="relative text-center select-none">
                <h1 className="text-3xl sm:text-5xl font-black tracking-[0.14em] font-poppins soc-loader-wordmark leading-none drop-shadow-[0_6px_26px_rgba(245,197,66,0.3)]">
                  SOCIETY<span className="text-white" style={{ WebkitTextFillColor: '#ffffff' }}>×</span>SHOP
                </h1>
              </div>
            </div>

            {/* Sleek Travelling Gold Progress Beam */}
            <div className="w-52 sm:w-64 h-[2px] rounded-full bg-white/10 overflow-hidden relative mb-4">
              <div className="soc-loader-beam h-full w-1/3 rounded-full bg-gradient-to-r from-transparent via-[#f5d061] to-transparent shadow-[0_0_12px_rgba(245,208,97,0.85)]" />
            </div>

            {/* Subtle Caption + Bouncing Dots */}
            <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-gray-400 tracking-wide">
              <span>{splashSlowText ? 'กำลังเชื่อมต่อเซิร์ฟเวอร์ กรุณารอสักครู่' : 'กำลังเตรียมหน้าร้าน'}</span>
              <span className="inline-flex items-center gap-1 ml-0.5">
                <span className="w-1 h-1 rounded-full bg-[#f5d061]" style={{ animation: 'socLoaderDot 1.2s infinite ease-in-out', animationDelay: '0s' }} />
                <span className="w-1 h-1 rounded-full bg-[#f5d061]" style={{ animation: 'socLoaderDot 1.2s infinite ease-in-out', animationDelay: '0.18s' }} />
                <span className="w-1 h-1 rounded-full bg-[#f5d061]" style={{ animation: 'socLoaderDot 1.2s infinite ease-in-out', animationDelay: '0.36s' }} />
              </span>
            </div>
          </div>
        </div>
      )}

      <ParticlesBackground />
      <CustomCursor />

      {/* Morphing Navbar (Full-width at top -> Floating Pill Capsule on scroll) */}
      <header className={`soc-header-shell ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className={`soc-header-bar ${mobileMenuOpen ? 'has-mobile-menu' : ''}`}>
        <div className="soc-header-inner">
          
          {/* Left: Logo */}
          <div className="logo-glitch group cursor-pointer flex items-center gap-2 shrink-0" onClick={() => setCurrentPage('landing')}>
            <div>
              <h1 className="text-base sm:text-xl md:text-2xl font-black tracking-wider logo-shine uppercase font-poppins leading-none">
                SOCIETY<span className="text-white">×</span>SHOP
              </h1>
            </div>
          </div>

          {/* Center: Floating Capsule Navigation (Desktop) */}
          <nav className="hidden xl:flex gummy-nav-capsule">
            <button onClick={() => setCurrentPage('landing')} className={`gummy-nav-item ${currentPage === 'landing' ? 'is-active' : ''}`}>
              <Home size={15} /> หน้าหลัก
            </button>
            <button onClick={() => setCurrentPage('shop')} className={`gummy-nav-item ${currentPage === 'shop' ? 'is-active' : ''}`}>
              <ShoppingBag size={15} /> ร้านค้า
            </button>
            {!activeIsGuest && (
              <>
                <button onClick={() => { setCurrentPage('refill'); loadRefillHistory(); }} className={`gummy-nav-item ${currentPage === 'refill' ? 'is-active' : ''}`}>
                  <Wallet size={15} /> เติมเงิน
                </button>
                <button onClick={() => { setCurrentPage('orders'); loadOrders(); }} className={`gummy-nav-item ${currentPage === 'orders' ? 'is-active' : ''}`}>
                  <Clock size={15} /> ประวัติการซื้อ
                </button>
              </>
            )}
            <button onClick={() => setCurrentPage('contact')} className={`gummy-nav-item ${currentPage === 'contact' ? 'is-active' : ''}`}>
              <MessageSquare size={15} /> ติดต่อเรา
            </button>
            <button onClick={() => setCurrentPage('reviews')} className={`gummy-nav-item ${currentPage === 'reviews' ? 'is-active' : ''}`}>
              <Sparkles size={15} /> รีวิว
            </button>
            {user?.isAdmin && (
              <button onClick={() => { setCurrentPage('admin'); loadAdminData(); }} className={`gummy-nav-item ${currentPage === 'admin' ? 'is-active' : ''}`}>
                <ShieldCheck size={15} /> จัดการหลังบ้าน
              </button>
            )}
          </nav>

          {/* Right: Auth / User Balance + Mobile Menu Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {activeIsGuest ? (
              <>
                <button
                  onClick={() => { setIsGuest(false); setAuthMode('login'); setCurrentPage('auth'); }}
                  className="smooth-btn px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[11px] sm:text-xs md:text-sm font-semibold whitespace-nowrap"
                >
                  เข้าสู่ระบบ
                </button>
                <button
                  onClick={() => { setIsGuest(false); setAuthMode('signup'); setCurrentPage('auth'); }}
                  className="btn-soc-primary px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs md:text-sm font-bold whitespace-nowrap"
                >
                  สมัครสมาชิก
                </button>
              </>
            ) : (
              <>
                <div className="flex items-center bg-[#0b0b10]/90 border border-white/[0.11] hover:border-[#f5d061]/35 rounded-full p-1 pl-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_4px_16px_rgba(0,0,0,0.45)] transition-all">
                  <button
                    type="button"
                    onClick={() => setCurrentPage('profile')}
                    className="flex items-center gap-2 pr-2 sm:pr-2.5 rounded-full transition-colors group"
                    title="โปรไฟล์ของฉัน"
                  >
                    <div className="relative w-7 h-7 sm:w-8 sm:h-8 shrink-0">
                      {user?.avatarUrl ? (
                        <img
                          src={user.avatarUrl}
                          alt={user.username}
                          className="w-full h-full rounded-full object-cover ring-1 ring-[#f5d061]/45"
                        />
                      ) : (
                        <div className="w-full h-full rounded-full bg-gradient-to-b from-[#d8b24c] to-[#9b7414] text-white flex items-center justify-center text-xs font-black ring-1 ring-[#fde68a]/40 shadow-[inset_0_1px_0_rgba(255,250,220,0.35)]">
                          {user?.username?.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0b0b10]"></span>
                    </div>
                    <div className="text-left leading-tight">
                      <span className="text-[10px] font-semibold text-gray-300 group-hover:text-white transition-colors hidden sm:block leading-none mb-0.5 max-w-[96px] truncate">
                        {user?.username}
                      </span>
                      <span className="text-[#f5d061] font-bold font-mono-num text-[11px] sm:text-xs leading-none whitespace-nowrap">
                        ฿{Number(user?.balance || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </button>

                  <div className="h-5 w-px bg-white/10 shrink-0 hidden sm:block"></div>

                  <button
                    type="button"
                    onClick={() => { setCurrentPage('refill'); loadRefillHistory(); }}
                    title="เติมเงินด่วน"
                    className="hidden sm:flex ml-1.5 mr-0.5 w-6 h-6 rounded-full bg-[#f5d061]/15 hover:bg-[#caa02a] text-[#f5d061] hover:text-white border border-[#f5d061]/30 items-center justify-center transition-all shrink-0"
                  >
                    <Plus size={13} strokeWidth={2.6} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={logout}
                  title="ออกจากระบบ"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/[0.04] hover:bg-red-500/20 border border-white/[0.1] hover:border-red-500/45 text-gray-400 hover:text-red-300 flex items-center justify-center transition-all shrink-0"
                >
                  <LogOut size={14} />
                </button>
              </>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 sm:p-2.5 rounded-full bg-white/5 border border-white/10 text-white"
            >
              {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className={`xl:hidden border-t border-white/10 ${isScrolled ? 'rounded-b-[22px] bg-[#0b0b10]/95' : 'bg-[#0a0a0f]/95 backdrop-blur-xl border-b shadow-[0_12px_30px_rgba(0,0,0,0.65)]'}`}>
            <div className="max-w-[1400px] mx-auto px-3 sm:px-4 md:px-8 py-3 flex flex-wrap gap-2">
              <button onClick={() => { setCurrentPage('landing'); setMobileMenuOpen(false); }} className={`nav-btn text-xs ${currentPage === 'landing' ? 'active' : ''}`}>หน้าหลัก</button>
              <button onClick={() => { setCurrentPage('shop'); setMobileMenuOpen(false); }} className={`nav-btn text-xs ${currentPage === 'shop' ? 'active' : ''}`}>ร้านค้า</button>
              {!activeIsGuest && (
                <>
                  <button onClick={() => { setCurrentPage('refill'); loadRefillHistory(); setMobileMenuOpen(false); }} className={`nav-btn text-xs ${currentPage === 'refill' ? 'active' : ''}`}>เติมเงิน</button>
                  <button onClick={() => { setCurrentPage('orders'); loadOrders(); setMobileMenuOpen(false); }} className={`nav-btn text-xs ${currentPage === 'orders' ? 'active' : ''}`}>ประวัติการซื้อ</button>
                  <button onClick={() => { setCurrentPage('profile'); setMobileMenuOpen(false); }} className={`nav-btn text-xs ${currentPage === 'profile' ? 'active' : ''}`}>ข้อมูลผู้ใช้</button>
                </>
              )}
              <button onClick={() => { setCurrentPage('reviews'); setMobileMenuOpen(false); }} className={`nav-btn text-xs ${currentPage === 'reviews' ? 'active' : ''}`}>รีวิว</button>
              <button onClick={() => { setCurrentPage('contact'); setMobileMenuOpen(false); }} className={`nav-btn text-xs ${currentPage === 'contact' ? 'active' : ''}`}>ติดต่อเรา</button>
              {user?.isAdmin && (
                <button onClick={() => { setCurrentPage('admin'); loadAdminData(); setMobileMenuOpen(false); }} className={`nav-btn text-xs gap-1.5 ${currentPage === 'admin' ? 'active' : ''}`}>
                  <ShieldCheck size={14} className="text-yellow-400" /> จัดการหลังบ้าน
                </button>
              )}
            </div>
          </div>
        )}
        </div>
      </header>

      <main className="max-w-[1400px] w-full mx-auto px-3 sm:px-4 md:px-8 pt-[80px] sm:pt-[96px] pb-8 sm:pb-12 relative z-10 flex-1">
        
        {/* 🏠 HOME PAGE (สไตล์ Gummyx.store + Hero Video/GIF Banner) */}
        {currentPage === 'landing' && (
          <div className="fade-in space-y-12">

            {/* 1. Ultrawide Hero Video/GIF Banner (3D Interactive Tilt) */}
            <section className="rank1-hero-stage">
              <div className="rank1-hero-glow"></div>
              <div
                onClick={() => setCurrentPage('shop')}
                onMouseMove={handleHeroMouseMove}
                onMouseLeave={handleHeroMouseLeave}
                style={{
                  transform: `perspective(1800px) rotateX(${heroTilt.rotateX}deg) rotateY(${heroTilt.rotateY}deg) scale3d(${heroTilt.active ? 1.005 : 1}, ${heroTilt.active ? 1.005 : 1}, 1)`,
                  transition: heroTilt.active ? 'transform 0.08s ease-out, border-color 0.3s ease' : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease'
                }}
                className="rank1-hero-banner-wrap cursor-pointer group aspect-[16/7] md:aspect-[16/5.2] w-full relative flex items-center justify-center"
              >
                {!videoError ? (
                  <video
                    src="/hero-banner.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    onError={() => setVideoError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src="/images/2.gif"
                    alt="SOCIETYxSHOP Banner"
                    className="w-full h-full object-cover"
                  />
                )}
                <div className="rank1-hero-sheen"></div>
                {/* Dynamic cursor glare highlight */}
                <div
                  className="absolute inset-0 pointer-events-none z-[3] transition-opacity duration-300"
                  style={{
                    opacity: heroTilt.active ? 1 : 0,
                    background: `radial-gradient(circle 380px at ${heroTilt.glareX}% ${heroTilt.glareY}%, rgba(254, 240, 138, 0.16), transparent 65%)`
                  }}
                ></div>
              </div>
            </section>

            {/* 2. 4-Column KPI Stat Strip */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
              <div className="glass-panel rounded-2xl p-3.5 sm:p-5 relative overflow-hidden border border-yellow-500/20 hover:border-yellow-500/45 transition-all">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-yellow-500/15 border border-yellow-500/35 flex items-center justify-center text-yellow-400">
                    <User size={16} />
                  </div>
                  <span className="text-xs text-gray-400 font-medium">ผู้ใช้งานทั้งหมด</span>
                </div>
                <div className="text-lg sm:text-2xl md:text-3xl font-black text-yellow-400 font-mono-num">1,000+ <span className="text-xs text-gray-400 font-sans font-normal">คน</span></div>
                <User size={64} className="absolute -right-3 -bottom-3 text-yellow-500/5 pointer-events-none" />
              </div>

              <div className="glass-panel rounded-2xl p-3.5 sm:p-5 relative overflow-hidden border border-amber-500/20 hover:border-amber-400/45 transition-all">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300">
                    <ShoppingBag size={16} />
                  </div>
                  <span className="text-xs text-gray-400 font-medium">สินค้าในร้าน</span>
                </div>
                <div className="text-lg sm:text-2xl md:text-3xl font-black text-amber-300 font-mono-num">{products.length || 8} <span className="text-xs text-gray-400 font-sans font-normal">รายการ</span></div>
                <ShoppingBag size={64} className="absolute -right-3 -bottom-3 text-amber-500/5 pointer-events-none" />
              </div>

              <div className="glass-panel rounded-2xl p-3.5 sm:p-5 relative overflow-hidden border border-amber-500/20 hover:border-amber-500/40 transition-all">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <Key size={16} />
                  </div>
                  <span className="text-xs text-gray-400 font-medium">คลังสินค้าพร้อมส่ง</span>
                </div>
                <div className="text-lg sm:text-2xl md:text-3xl font-black text-amber-400 font-mono-num">{totalStockAll}+ <span className="text-xs text-gray-400 font-sans font-normal">ชิ้น</span></div>
                <Key size={64} className="absolute -right-3 -bottom-3 text-amber-500/5 pointer-events-none" />
              </div>

              <div className="glass-panel rounded-2xl p-3.5 sm:p-5 relative overflow-hidden border border-yellow-500/20 hover:border-yellow-500/45 transition-all">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-yellow-500/15 border border-yellow-500/30 flex items-center justify-center text-yellow-300">
                    <Flame size={16} />
                  </div>
                  <span className="text-xs text-gray-400 font-medium">ยอดขายแล้วทั้งหมด</span>
                </div>
                <div className="text-lg sm:text-2xl md:text-3xl font-black text-yellow-300 font-mono-num">{totalSoldAll || 180}+ <span className="text-xs text-gray-400 font-sans font-normal">ชิ้น</span></div>
                <Flame size={64} className="absolute -right-3 -bottom-3 text-yellow-500/5 pointer-events-none" />
              </div>
            </section>

            {/* 3. Live Recent Purchases Marquee */}
            <section className="glass-panel rounded-3xl p-4 md:p-5 border border-white/10">
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center text-white">
                    <ShoppingBag size={14} />
                  </div>
                  <span className="font-bold text-sm md:text-base text-white">สินค้าที่ซื้อล่าสุด</span>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-yellow-500/15 border border-yellow-500/35 text-yellow-300 px-3 py-1 rounded-full text-[11px] font-bold">
                  <span className="w-2 h-2 rounded-full bg-yellow-400 animate-ping"></span>
                  LIVE
                </div>
              </div>

              {liveMarquee.length > 0 ? (
                <div className="overflow-hidden marquee-mask">
                  <div className={`gap-3 ${liveMarquee.length >= 3 ? 'marquee-track' : 'flex overflow-x-auto pb-1'}`}>
                    {(liveMarquee.length >= 3 ? [...liveMarquee, ...liveMarquee] : liveMarquee).map((item, idx) => (
                      <div
                        key={idx}
                        onClick={() => setCurrentPage('shop')}
                        className="cursor-pointer w-[230px] sm:w-[270px] shrink-0 bg-[#0d0c09] border border-white/10 hover:border-yellow-500/45 rounded-2xl p-3 flex items-center gap-3 transition-all"
                      >
                        <img
                          src={item.image || '/images/5.jpg'}
                          alt={item.productName}
                          onError={(e) => { e.target.src = '/images/5.jpg'; }}
                          className="w-14 h-14 rounded-xl object-cover border border-white/10 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-white truncate">{item.productName}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] bg-yellow-500/15 text-yellow-300 px-2 py-0.5 rounded-full font-semibold">♥ {item.buyerName}</span>
                            <span className="text-[10px] text-gray-500 truncate">{item.time}</span>
                          </div>
                          <div className="flex items-center justify-between mt-1.5">
                            <span className="text-[10px] bg-gradient-to-r from-yellow-400 to-amber-500 text-black px-2 py-0.5 rounded-full font-bold">{item.tag}</span>
                            <span className="text-[10px] text-yellow-400 font-semibold">ดูสินค้า →</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="bg-[#0d0c09] border border-white/5 rounded-2xl py-6 px-4 text-center text-xs text-gray-400">
                  กำลังรอรายการสั่งซื้อล่าสุดแบบ Real-time...
                </div>
              )}
            </section>

            {/* 4. Featured Products Grid */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-yellow-400 to-amber-600"></div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-black text-white">สินค้าแนะนำยอดนิยม</h3>
                    <p className="text-xs text-gray-400">พบ {products.length} รายการในระบบ • เลือกสินค้าที่สนใจได้เลย</p>
                  </div>
                </div>
                <button
                  onClick={() => setCurrentPage('shop')}
                  className="text-xs md:text-sm font-bold text-yellow-400 hover:text-yellow-300 flex items-center gap-1 transition-colors"
                >
                  ดูทั้งหมด <ArrowRight size={15} />
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {featuredProducts.map((product, idx) => {
                  const theme = cardThemeColors[idx % cardThemeColors.length];
                  const disc = getCardDiscountPreview(product);
                  return (
                    <div
                      key={product._id}
                      className={`smooth-hover glass-panel rounded-xl sm:rounded-2xl p-2.5 sm:p-3 flex flex-col justify-between border border-white/10 ${theme.border} relative group`}
                    >
                      {/* Top Floating Pill */}
                      <div className="flex items-center justify-between gap-1.5 mb-2">
                        <span className={`text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full border truncate max-w-[95px] ${theme.pill}`}>
                          {product.isPinned ? '♥ ยอดฮิต' : product.badge || '+ พร้อมส่ง'}
                        </span>
                        <span className="text-[9px] sm:text-[10px] text-gray-400 bg-white/5 px-2 py-0.5 rounded-full truncate max-w-[85px]">{product.category}</span>
                      </div>

                      {/* Thumbnail + Hover Overlay */}
                      <div
                        onClick={() => openProductDetail(product)}
                        className="relative aspect-[16/9] rounded-lg overflow-hidden bg-black/50 mb-2.5 border border-white/5 cursor-pointer"
                      >
                        <div className="w-full h-full transition-all duration-500 group-hover:scale-110 group-hover:blur-[4px]">
                          <img
                            src={product.image || '/images/5.jpg'}
                            alt={product.name}
                            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/5.jpg'; }}
                            className="w-full h-full object-cover"
                            style={getImageFrameStyle(product)}
                          />
                        </div>
                        {disc && (
                          <span className="absolute top-2 right-2 z-10 px-2.5 py-1 rounded-full bg-red-600/95 border border-red-300/40 text-white text-[11px] font-black shadow-lg eng-num">
                            -{disc.discountPercent}%
                          </span>
                        )}
                        {extractYouTubeId(product.videoUrl) && (
                          <span className="absolute bottom-2 left-2 z-10 px-2 py-0.5 rounded-full bg-black/80 border border-yellow-500/40 text-yellow-300 text-[10px] font-bold flex items-center gap-1 backdrop-blur-sm">
                            <Video size={10} /> คลิปรีวิว
                          </span>
                        )}
                        <div className="soc-hover-overlay absolute inset-0 bg-black/60 backdrop-blur-[2px] flex flex-col items-center justify-center gap-3 p-3 z-20">
                          <div className="relative flex flex-col items-center">
                            <span className="soc-spark-wrap absolute -top-5 -left-7" style={{ transitionDelay: '0.04s' }}>
                              <svg className="soc-spark-star w-4 h-4 text-yellow-300 drop-shadow-[0_0_8px_rgba(253,224,71,0.9)]" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z"/></svg>
                            </span>
                            <span className="soc-spark-wrap absolute -top-6 right-1" style={{ transitionDelay: '0.09s' }}>
                              <svg className="soc-spark-star w-3.5 h-3.5 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.9)]" style={{ animationDelay: '0.4s' }} viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z"/></svg>
                            </span>
                            <span className="soc-spark-wrap absolute -top-1 -right-7" style={{ transitionDelay: '0.13s' }}>
                              <svg className="soc-spark-star w-3.5 h-3.5 text-yellow-200 drop-shadow-[0_0_8px_rgba(254,240,138,0.9)]" style={{ animationDelay: '0.8s' }} viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z"/></svg>
                            </span>
                            <span className="soc-spark-wrap absolute -bottom-3 -left-6" style={{ transitionDelay: '0.11s' }}>
                              <svg className="soc-spark-star w-3.5 h-3.5 text-amber-300 drop-shadow-[0_0_8px_rgba(252,211,77,0.9)]" style={{ animationDelay: '1.1s' }} viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z"/></svg>
                            </span>
                            <span className="soc-spark-wrap absolute -bottom-3 -right-6" style={{ transitionDelay: '0.16s' }}>
                              <svg className="soc-spark-star w-4 h-4 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.9)]" style={{ animationDelay: '0.6s' }} viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z"/></svg>
                            </span>
                            <div className="soc-hover-brand text-center leading-none">
                              <span className="block text-base sm:text-lg font-black tracking-wider brand-gradient-text font-poppins drop-shadow-[0_4px_14px_rgba(245,197,66,0.45)]">SOCIETY×SHOP</span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); openProductDetail(product); }}
                            className="soc-hover-cta btn-soc-primary px-5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5"
                          >
                            <span>ดูรายละเอียด</span>
                            <ArrowRight size={13} />
                          </button>
                        </div>
                      </div>

                      {/* Metadata */}
                      <div>
                        <h4 className="font-bold text-white text-xs sm:text-[15px] truncate mb-0.5">{product.name}</h4>
                        <div className="flex items-baseline gap-1.5 mb-1.5 flex-wrap">
                          {disc ? (
                            <>
                              <span className="text-[11px] text-gray-500 line-through font-mono-num">฿{disc.origPrice.toFixed(0)}</span>
                              <span className="text-base sm:text-lg font-black text-yellow-400 font-mono-num">฿{disc.finalPrice.toFixed(0)}</span>
                            </>
                          ) : (
                            <span className="text-base sm:text-lg font-black text-white font-mono-num">฿{Number(product.price).toFixed(0)}</span>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-gray-400 mb-2 flex-wrap">
                          {product.stock === 0 ? (
                            <span className="inline-flex items-center gap-1 text-red-400 font-semibold">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span> สินค้าหมด
                            </span>
                          ) : (
                            <>
                              <span className="inline-flex items-center gap-1 text-emerald-400">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> พร้อมขาย
                              </span>
                              {!(product.is499k || product.category === 'Steam Offline' || product.badge === 'STEAM OFFLINE') && (
                                <>
                                  <span>|</span>
                                  <span>คลัง: {product.stock === 'unlimited' ? 'ไม่จำกัด' : product.stock}</span>
                                </>
                              )}
                            </>
                          )}
                          <span>|</span>
                          <span>ขายแล้ว {product.soldCount || 0}</span>
                        </div>

                        <button
                          disabled={product.stock === 0}
                          onClick={() => {
                            if (product.stock === 0) return;
                            if (activeIsGuest) {
                              setIsGuest(false);
                              setAuthMode('login');
                              setCurrentPage('auth');
                              showNotification('กรุณาเข้าสู่ระบบก่อนสั่งซื้อสินค้า', 'warning');
                            } else {
                              setCurrentPage('shop');
                              handleBuy(product);
                            }
                          }}
                          className={`w-full py-2 rounded-lg font-bold text-xs sm:text-sm ${
                            product.stock === 0
                              ? 'bg-white/5 text-gray-500 border border-white/5 cursor-not-allowed'
                              : theme.btn
                          }`}
                        >
                          {product.stock === 0 ? 'สินค้าหมด' : 'สั่งซื้อสินค้า'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 7. Pre-Footer CTA Banner */}
            <section className="rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 md:p-14 text-center relative overflow-hidden border border-white/10 bg-gradient-to-r from-yellow-950/35 via-[#0d0b07] to-amber-950/30">
              <div className="relative z-10 max-w-2xl mx-auto space-y-4">
                <h3 className="text-2xl md:text-4xl font-black text-white">
                  สินค้าและคีย์ของคุณ <span className="brand-gradient-text">พร้อมส่งแล้ว</span>
                </h3>
                <p className="text-sm text-gray-400">เลือกซื้อสินค้าคุณภาพจาก SOCIETY×SHOP ได้ทันทีตลอด 24 ชั่วโมง</p>
                <button
                  onClick={() => setCurrentPage('shop')}
                  className="btn-soc-primary inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold text-sm"
                >
                  เข้าร้านค้าเลย <ArrowRight size={16} />
                </button>
              </div>
            </section>

          </div>
        )}

        
        {currentPage === 'shop' && (
          <div className="fade-in space-y-6">
            {announcements.length > 0 && (
              <div className="space-y-2.5">
                {announcements.map((item) => (
                  <div key={item._id} className="glass-panel border border-yellow-500/30 bg-yellow-500/[0.06] px-4 sm:px-6 py-3.5 rounded-2xl flex items-center justify-between gap-3 fade-in">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-yellow-500/15 border border-yellow-500/30 flex items-center justify-center text-yellow-400 shrink-0"><AlertCircle size={15} /></div>
                      <p className="text-gray-200 text-xs sm:text-sm md:text-base font-medium truncate">{item.message}</p>
                    </div>
                    <span className="text-[11px] text-gray-500 whitespace-nowrap font-mono-num">{new Date(item.createdAt).toLocaleDateString('th-TH')}</span>
                  </div>
                ))}
              </div>
            )}

            {activeIsGuest && (
              <div className="glass-panel border border-yellow-500/30 bg-yellow-500/[0.06] text-yellow-400 px-4 sm:px-6 py-3.5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-bold text-xs sm:text-sm flex items-center gap-2"><User size={18}/> โหมดเยี่ยมชม (Guest)</span>
                <button onClick={() => { setIsGuest(false); setAuthMode('login'); setCurrentPage('auth'); }} className="text-xs sm:text-sm font-semibold underline hover:text-white text-left sm:text-right">
                  เข้าสู่ระบบเพื่อสั่งซื้อสินค้า →
                </button>
              </div>
            )}

            {/* 🔥 Shop Header + Search Bar (สไตล์เดียวกับหน้า Home) */}
            <div className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-white/10 space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-9 rounded-full bg-gradient-to-b from-yellow-300 to-amber-600 shrink-0"></div>
                  <div>
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white leading-tight">ร้านค้าทั้งหมด</h2>
                    <p className="text-xs text-gray-400 mt-0.5">
                      พบ <span className="text-yellow-400 font-bold font-mono-num">{shopFilteredSorted.length}</span> รายการ • จัดส่งอัตโนมัติ 24 ชม.
                    </p>
                  </div>
                </div>

                {/* Search & Sort Controls */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto">
                  <div className="relative w-full sm:w-64 md:w-72">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400/80 pointer-events-none" />
                    <input
                      type="text"
                      placeholder="ค้นหาชื่อเกม หรือสินค้า..."
                      value={searchTerm}
                      onChange={(e) => { setSearchTerm(e.target.value); setShopPage(1); }}
                      className="w-full bg-[#0b0a07] border border-white/10 focus:border-yellow-500/60 text-white text-xs sm:text-sm pl-10 pr-9 py-2.5 rounded-full focus:outline-none transition-all placeholder-gray-500"
                    />
                    {searchTerm && (
                      <button
                        onClick={() => { setSearchTerm(''); setShopPage(1); }}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white text-xs"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  <select
                    aria-label="เรียงลำดับสินค้า"
                    value={shopSort}
                    onChange={(e) => { setShopSort(e.target.value); setShopPage(1); }}
                    className="bg-[#0b0a07] border border-white/10 focus:border-yellow-500/60 text-gray-200 text-xs sm:text-sm px-4 py-2.5 rounded-full focus:outline-none transition-all cursor-pointer shrink-0"
                  >
                    <option value="recommended" className="bg-[#0d0d12] text-white">เรียง: แนะนำ</option>
                    <option value="popular" className="bg-[#0d0d12] text-white">เรียง: ยอดนิยม (ขายดี)</option>
                    <option value="price_asc" className="bg-[#0d0d12] text-white">เรียง: ราคาต่ำ → สูง</option>
                    <option value="price_desc" className="bg-[#0d0d12] text-white">เรียง: ราคาสูง → ต่ำ</option>
                  </select>
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="flex gap-2 overflow-x-auto sm:flex-wrap pb-1 scrollbar-hide">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => { setSelectedCategory(cat); setShopPage(1); }}
                    className={`smooth-btn px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] whitespace-nowrap transition-all ${
                      selectedCategory === cat
                        ? 'btn-soc-pill-active'
                        : 'bg-[#0d0d12] text-gray-400 hover:text-white border border-white/10 hover:border-white/25'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* 🛍️ Product Grid (4x4 = 16 ชิ้น/หน้า ขนาดกะทัดรัด โทนดำ-ทอง) */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {paginatedShopProducts.map((product) => (
                <div
                  key={product._id}
                  className={`smooth-hover glass-panel rounded-xl sm:rounded-2xl p-2.5 sm:p-3 flex flex-col justify-between border transition-all group relative ${
                    product.isPinned
                      ? 'border-yellow-500/45 shadow-[0_0_24px_rgba(212,175,55,0.12)]'
                      : 'border-white/10 hover:border-yellow-500/45'
                  }`}
                >
                  {/* Top Badges Row */}
                  <div className="flex items-center justify-between gap-1.5 mb-2">
                    <div className="flex items-center gap-1 flex-wrap min-w-0">
                      {product.isPinned ? (
                        <span className="text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full bg-yellow-500/15 text-yellow-400 border border-yellow-500/35">
                          ♥ ยอดฮิต
                        </span>
                      ) : product.badge ? (
                        <span className="text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 truncate max-w-[90px]">
                          {product.badge}
                        </span>
                      ) : (
                        <span className="text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-300 border border-yellow-500/25">
                          + พร้อมส่ง
                        </span>
                      )}

                      {product.denuvo && (
                        <span className="text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-red-500/15 text-red-400 border border-red-500/35 flex items-center gap-0.5">
                          <AlertCircle size={9} /> Denuvo
                        </span>
                      )}
                    </div>
                    <span className="text-[9px] sm:text-[10px] text-gray-400 bg-white/5 border border-white/5 px-2 py-0.5 rounded-full whitespace-nowrap truncate max-w-[85px]">
                      {product.category}
                    </span>
                  </div>

                  {/* Thumbnail */}
                  {(() => {
                    const disc = getCardDiscountPreview(product);
                    return (
                      <>
                        <div
                          onClick={() => openProductDetail(product)}
                          className="relative aspect-[16/9] w-full mb-2.5 rounded-lg overflow-hidden bg-black/60 border border-white/5 cursor-pointer"
                        >
                          <div className="w-full h-full transition-all duration-500 group-hover:scale-110 group-hover:blur-[4px]">
                            <img
                              src={product.image || '/images/5.jpg'}
                              alt={product.name}
                              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/5.jpg'; }}
                              className="w-full h-full object-cover"
                              style={getImageFrameStyle(product)}
                            />
                          </div>
                          {disc && (
                            <span className="absolute top-2 right-2 z-10 px-2 py-0.5 rounded-full bg-red-600/95 border border-red-300/40 text-white text-[10px] font-black shadow-lg eng-num">
                              ลด -{disc.discountPercent}%
                            </span>
                          )}
                          {extractYouTubeId(product.videoUrl) && (
                            <span className="absolute bottom-2 left-2 z-10 px-2 py-0.5 rounded-full bg-black/80 border border-yellow-500/45 text-yellow-300 text-[9px] font-bold flex items-center gap-1 backdrop-blur-sm">
                              <Video size={10} /> มีคลิปรีวิว
                            </span>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b10]/80 via-transparent to-transparent"></div>
                          <div className="soc-hover-overlay absolute inset-0 bg-black/60 backdrop-blur-[2px] flex flex-col items-center justify-center gap-2 p-2 z-20">
                            <div className="relative flex flex-col items-center">
                              <span className="soc-spark-wrap absolute -top-5 -left-7" style={{ transitionDelay: '0.04s' }}>
                                <svg className="soc-spark-star w-3.5 h-3.5 text-yellow-300 drop-shadow-[0_0_8px_rgba(253,224,71,0.9)]" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z"/></svg>
                              </span>
                              <span className="soc-spark-wrap absolute -top-6 right-1" style={{ transitionDelay: '0.09s' }}>
                                <svg className="soc-spark-star w-3 h-3 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.9)]" style={{ animationDelay: '0.4s' }} viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z"/></svg>
                              </span>
                              <span className="soc-spark-wrap absolute -top-1 -right-7" style={{ transitionDelay: '0.13s' }}>
                                <svg className="soc-spark-star w-3 h-3 text-yellow-200 drop-shadow-[0_0_8px_rgba(254,240,138,0.9)]" style={{ animationDelay: '0.8s' }} viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z"/></svg>
                              </span>
                              <span className="soc-spark-wrap absolute -bottom-3 -left-6" style={{ transitionDelay: '0.11s' }}>
                                <svg className="soc-spark-star w-3 h-3 text-amber-300 drop-shadow-[0_0_8px_rgba(252,211,77,0.9)]" style={{ animationDelay: '1.1s' }} viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z"/></svg>
                              </span>
                              <span className="soc-spark-wrap absolute -bottom-3 -right-6" style={{ transitionDelay: '0.16s' }}>
                                <svg className="soc-spark-star w-3.5 h-3.5 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.9)]" style={{ animationDelay: '0.6s' }} viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z"/></svg>
                              </span>
                              <div className="soc-hover-brand text-center leading-none">
                                <span className="block text-sm sm:text-base font-black tracking-wider brand-gradient-text font-poppins drop-shadow-[0_4px_14px_rgba(245,197,66,0.45)]">SOCIETY×SHOP</span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => { e.stopPropagation(); openProductDetail(product); }}
                              className="soc-hover-cta btn-soc-primary px-4 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-1"
                            >
                              <span>ดูรายละเอียด</span>
                              <ArrowRight size={12} />
                            </button>
                          </div>
                        </div>

                        {/* Content & Action */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="text-xs sm:text-[15px] font-bold text-white line-clamp-1 mb-0.5" title={product.name}>
                              {product.name}
                            </h3>
                            <p className="text-gray-400 text-[11px] leading-snug line-clamp-1">
                              {product.description || 'สินค้าดิจิทัลพร้อมจัดส่งอัตโนมัติ 24 ชม.'}
                            </p>
                          </div>

                          <div className="mt-2.5 pt-2.5 border-t border-white/10 space-y-2">
                            <div className="flex items-baseline justify-between gap-1.5">
                              {disc ? (
                                <div className="flex items-baseline gap-1.5 flex-wrap">
                                  <span className="text-[11px] text-gray-500 line-through font-mono-num">
                                    ฿{disc.origPrice.toFixed(0)}
                                  </span>
                                  <span className="text-base sm:text-lg font-black text-yellow-400 font-mono-num">
                                    ฿{disc.finalPrice.toFixed(0)}
                                  </span>
                                </div>
                              ) : (
                                <span className="text-base sm:text-lg font-black text-white font-mono-num">
                                  ฿{Number(product.price).toFixed(0)}
                                </span>
                              )}
                              <span className="text-[10px] text-gray-400 font-mono-num whitespace-nowrap">
                                ขายแล้ว {product.soldCount || 0}
                              </span>
                            </div>
                            {disc && disc.expiresAt && (
                              <div className="text-[10px] text-amber-300 bg-amber-500/10 border border-amber-500/25 rounded-lg px-2 py-0.5 flex items-center gap-1 font-semibold">
                                <Clock size={10} className="shrink-0 text-amber-400" />
                                <span className="truncate">โค้ด {disc.code} หมดเขต {new Date(disc.expiresAt).toLocaleString('th-TH', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                              </div>
                            )}

                      <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-gray-400">
                        {product.badge === 'ไอดีเช่า' ? (() => {
                          const st = rentalStatuses[product._id];
                          if (!st) {
                            return (
                              <span className="inline-flex items-center gap-1 text-yellow-400 font-medium truncate">
                                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse shrink-0"></span> ดูตารางเช่า
                              </span>
                            );
                          }
                          return st.isRentedNow ? (
                            <span className="inline-flex items-center gap-1 text-red-400 font-bold truncate">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse shrink-0"></span> มีคนเช่า (0/{st.totalAccounts})
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-emerald-400 font-bold truncate">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0"></span> ว่าง {st.availableNowCount}/{st.totalAccounts}
                            </span>
                          );
                        })() : product.stock === 'unlimited' ? (
                          <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> พร้อมขาย • ไม่จำกัด
                          </span>
                        ) : product.stock > 0 ? (
                          <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                            {(product.is499k || product.category === 'Steam Offline' || product.badge === 'STEAM OFFLINE')
                              ? 'พร้อมขาย'
                              : `พร้อมขาย • เหลือ ${product.stock}`}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-red-400 font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span> สินค้าหมด
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => handleBuy(product)}
                        disabled={product.stock === 0}
                        className={`w-full py-2 rounded-lg font-bold text-xs sm:text-sm tracking-wide transition-all ${
                          product.stock === 0
                            ? 'bg-white/5 text-gray-500 border border-white/5 cursor-not-allowed'
                            : 'btn-soc-primary'
                        }`}
                      >
                        {product.stock === 0 ? 'สินค้าหมด' : 'สั่งซื้อสินค้า'}
                      </button>
                    </div>
                  </div>
                      </>
                    );
                  })()}
                </div>
              ))}
            </div>

            {shopFilteredSorted.length === 0 && (
              <div className="glass-panel rounded-2xl p-10 text-center text-gray-400 border border-white/5 mt-6">
                ไม่พบสินค้าที่ค้นหา
              </div>
            )}

            {/* 📄 Pagination (แสดงหน้าละ 9 ชิ้น) */}
            {totalShopPages > 1 && (
              <div className="mt-10 flex flex-col items-center gap-3">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    onClick={() => goToShopPage(safeShopPage - 1)}
                    disabled={safeShopPage === 1}
                    className="smooth-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold glass-panel border border-white/10 text-gray-200 hover:border-yellow-500/50 hover:text-yellow-400 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    ‹ ก่อนหน้า
                  </button>

                  {Array.from({ length: totalShopPages }, (_, i) => i + 1)
                    .filter(page =>
                      page === 1 ||
                      page === totalShopPages ||
                      Math.abs(page - safeShopPage) <= 1
                    )
                    .reduce((acc, page, idx, arr) => {
                      if (idx > 0 && page - arr[idx - 1] > 1) acc.push('...');
                      acc.push(page);
                      return acc;
                    }, [])
                    .map((item, idx) =>
                      item === '...' ? (
                        <span key={`dots-${idx}`} className="px-2 text-gray-500 text-sm">…</span>
                      ) : (
                        <button
                          key={item}
                          onClick={() => goToShopPage(item)}
                          className={`smooth-btn min-w-[38px] h-[38px] px-3 rounded-xl text-xs sm:text-sm font-bold font-mono-num transition-all ${
                            safeShopPage === item
                              ? 'btn-soc-pill-active'
                              : 'glass-panel border border-white/10 text-gray-300 hover:border-yellow-500/40 hover:text-yellow-400'
                          }`}
                        >
                          {item}
                        </button>
                      )
                    )}

                  <button
                    onClick={() => goToShopPage(safeShopPage + 1)}
                    disabled={safeShopPage === totalShopPages}
                    className="smooth-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold glass-panel border border-white/10 text-gray-200 hover:border-yellow-500/50 hover:text-yellow-400 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    ถัดไป ›
                  </button>
                </div>
                <p className="text-xs text-gray-500 font-mono-num">
                  หน้า {safeShopPage} / {totalShopPages} • แสดง {(safeShopPage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(safeShopPage * ITEMS_PER_PAGE, shopFilteredSorted.length)} จาก {shopFilteredSorted.length} รายการ
                </p>
              </div>
            )}
          </div>
        )}

{currentPage === 'guide' && (
          <div className="fade-in space-y-8 pb-12">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-3xl md:text-4xl font-black mb-3">คู่มือการใช้งาน <span className="text-yellow-500">(USER GUIDE)</span></h2>
              <p className="text-gray-400 text-sm md:text-base">ขั้นตอนการเข้าเล่นเกม Steam Offline และ ไอดีเช่า อ่านทำความเข้าใจก่อนเริ่มใช้งาน</p>
              <div className="w-20 h-1 bg-yellow-500 rounded-full mx-auto mt-4"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* คู่มือ Steam Offline */}
              <div className="glass-panel p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl"></div>
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <ShoppingBag className="text-blue-400"/> แบบซื้อขาด (Steam Offline)
                </h3>
                <ul className="space-y-4 text-gray-300 text-sm">
                  <li className="flex gap-3">
                    <span className="bg-blue-500/20 text-blue-400 w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-bold">1</span>
                    <p>ล็อกอินเข้า Steam ด้วย ไอดี และ รหัสผ่าน ที่ได้รับจากหน้าประวัติการสั่งซื้อ</p>
                  </li>
                  <li className="flex gap-3">
                    <span className="bg-blue-500/20 text-blue-400 w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-bold">2</span>
                    <p>ไปที่หน้าคลังเกม (Library) กดดาวน์โหลดและติดตั้งเกมให้เรียบร้อย</p>
                  </li>
                  <li className="flex gap-3">
                    <span className="bg-blue-500/20 text-blue-400 w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-bold">3</span>
                    <p>เมื่อเข้าเกมได้แล้ว ให้ออกมาที่หน้าต่าง Steam กดที่เมนู Steam (มุมซ้ายบน) เลือก <b>"Go Offline..."</b> (เข้าสู่โหมดออฟไลน์)</p>
                  </li>
                  <li className="flex gap-3">
                    <span className="bg-blue-500/20 text-blue-400 w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-bold">4</span>
                    <p>สามารถเล่นเกมต่อในโหมดออฟไลน์ได้ตลอดชีพ (ห้ามปรับกลับเป็นออนไลน์เด็ดขาด)</p>
                  </li>
                </ul>
              </div>

              {/* คู่มือ ไอดีเช่า & Denuvo */}
              <div className="glass-panel p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border-yellow-500/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/10 rounded-full blur-2xl"></div>
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Clock className="text-yellow-400"/> แบบไอดีเช่า & แก้ปัญหา Denuvo
                </h3>
                <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-xl mb-4">
                  <p className="text-red-400 text-xs font-bold mb-1">⚠️ ระบบ Denuvo คืออะไร?</p>
                  <p className="text-gray-400 text-[11px] leading-relaxed">เกมที่มี Denuvo จะจำกัดการล็อกอินเครื่องใหม่แค่ 5 เครื่อง/วัน หากคิวเต็มต้องรอ 24 ชม. จึงเป็นเหตุผลว่าทำไมต้องใช้ระบบ "เช่า" เพื่อจองคิวเข้าเกมครั้งแรก</p>
                </div>
                <ul className="space-y-4 text-gray-300 text-sm">
                  <li className="flex gap-3">
                    <span className="bg-yellow-500/20 text-yellow-400 w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-bold">1</span>
                    <p>เลือกจำนวนวันเช่าตามต้องการ และนำไอดีไปล็อกอิน Steam</p>
                  </li>
                  <li className="flex gap-3">
                    <span className="bg-yellow-500/20 text-yellow-400 w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-bold">2</span>
                    <p>หาก Steam ถามหา Guard ให้กดปุ่ม <b>"ขอโค้ด Steam Guard"</b> ในหน้าประวัติการสั่งซื้อ</p>
                  </li>
                  <li className="flex gap-3">
                    <span className="bg-yellow-500/20 text-yellow-400 w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-bold">3</span>
                    <p>โหลดเกมและเข้าเกมครั้งแรกให้สำเร็จ </p>
                  </li>
                  <li className="flex gap-3">
                    <span className="bg-yellow-500/20 text-yellow-400 w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-bold">4</span>
                    <p>เข้าเกมได้แล้ว <b>สามารถเล่นแบบออนไลน์ (Online Mode) ได้ตามปกติ</b> ตลอดระยะเวลาที่เช่า</p>
                  </li>
                </ul>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl border-red-500/20 bg-red-500/5 max-w-4xl mx-auto mt-8">
              <h4 className="text-red-400 font-bold mb-2 flex items-center gap-2">
                <AlertCircle size={18} /> กฎเหล็กข้อห้าม (หากฝ่าฝืนตัดสิทธิ์การใช้งานทันที)
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                ❌ ห้ามเปลี่ยน รหัสผ่าน / อีเมล / ชื่อโปรไฟล์ ในบัญชี Steam เด็ดขาด<br/>
                ❌ ห้ามใช้โปรแกรมช่วยเล่น (Hack/Cheat) หรือทำให้ไอดีโดนแบน (แบน VAC)<br/>
                ❌ <b>สำหรับเกม Steam Offline (ซื้อขาด)</b>: ห้ามเล่นโหมดออนไลน์ ให้ปรับเป็นออฟไลน์เสมอ<br/>
                ❌ ห้ามนำบัญชีไปแจกจ่าย หรือจำหน่ายต่อให้ผู้อื่น
              </p>
            </div>
          </div>
        )}

        {currentPage === 'contact' && (
          <div className="fade-in space-y-6 pb-8">
            <div className="glass-panel rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-yellow-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-1.5 h-10 rounded-full bg-gradient-to-b from-yellow-300 to-amber-600 shrink-0"></div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">ติดต่อเรา</h2>
                  <p className="text-xs sm:text-sm text-gray-400 mt-0.5">เลือกช่องทางติดต่อสอบถาม แจ้งปัญหา หรือติดตามอัปเดตสินค้าใหม่ได้ตลอด 24 ชม.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCurrentPage('shop')}
                className="btn-soc-primary px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shrink-0 w-fit"
              >
                <span>กลับหน้าร้านค้า</span>
                <ArrowRight size={15} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {/* Discord */}
              <a
                href={STORE_LINKS.discord}
                target="_blank"
                rel="noreferrer"
                className="glass-panel rounded-2xl p-6 flex flex-col items-center text-center smooth-hover border border-white/10 hover:border-[#5865F2]/60 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#5865F2]/15 border border-[#5865F2]/35 flex items-center justify-center mb-4 group-hover:bg-[#5865F2] transition-colors">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" className="text-[#818cf8] group-hover:text-white transition-colors" aria-hidden="true">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                  </svg>
                </div>
                <h3 className="text-lg font-black text-white mb-1">Discord</h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">เปิด Ticket แจ้งปัญหา ขอไฟล์โหลด และพูดคุยกับแอดมิน</p>
                <span className="mt-auto inline-flex items-center gap-1 text-xs font-bold text-[#93a4ff] group-hover:text-white transition-colors">
                  เข้าเซิร์ฟเวอร์ <ArrowRight size={13} />
                </span>
              </a>

              {/* Facebook Page */}
              <a
                href={STORE_LINKS.facebook}
                target="_blank"
                rel="noreferrer"
                className="glass-panel rounded-2xl p-6 flex flex-col items-center text-center smooth-hover border border-white/10 hover:border-[#1877F2]/60 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#1877F2]/15 border border-[#1877F2]/35 flex items-center justify-center mb-4 group-hover:bg-[#1877F2] transition-colors">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="text-[#60a5fa] group-hover:text-white transition-colors" aria-hidden="true">
                    <path d="M22 12.06C22 6.504 17.523 2 12 2S2 6.504 2 12.06c0 5.022 3.657 9.184 8.438 9.94v-7.03H7.898v-2.91h2.54V9.845c0-2.522 1.492-3.915 3.777-3.915 1.094 0 2.238.197 2.238.197v2.476h-1.26c-1.243 0-1.63.775-1.63 1.57v1.887h2.773l-.443 2.91h-2.33V22c4.78-.756 8.437-4.918 8.437-9.94z"/>
                  </svg>
                </div>
                <h3 className="text-lg font-black text-white mb-1">Facebook Page</h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">ทักแชทเพจสอบถามสินค้า โปรโมชัน และติดตามข่าวสารร้าน</p>
                <span className="mt-auto inline-flex items-center gap-1 text-xs font-bold text-[#60a5fa] group-hover:text-white transition-colors">
                  ไปที่เพจร้าน <ArrowRight size={13} />
                </span>
              </a>

              {/* YouTube */}
              <a
                href={STORE_LINKS.youtube}
                target="_blank"
                rel="noreferrer"
                className="glass-panel rounded-2xl p-6 flex flex-col items-center text-center smooth-hover border border-white/10 hover:border-red-500/60 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-red-500/15 border border-red-500/35 flex items-center justify-center mb-4 group-hover:bg-red-600 transition-colors">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="text-red-400 group-hover:text-white transition-colors" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </div>
                <h3 className="text-lg font-black text-white mb-1">YouTube</h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">รับชมคลิปรีวิวสินค้าและวิธีตั้งค่าใช้งานจริงทุกเกม</p>
                <span className="mt-auto inline-flex items-center gap-1 text-xs font-bold text-red-400 group-hover:text-white transition-colors">
                  ดูช่อง YouTube <ArrowRight size={13} />
                </span>
              </a>

              {/* TikTok */}
              <a
                href={STORE_LINKS.tiktok}
                target="_blank"
                rel="noreferrer"
                className="glass-panel rounded-2xl p-6 flex flex-col items-center text-center smooth-hover border border-white/10 hover:border-pink-500/60 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-pink-500/15 border border-pink-500/35 flex items-center justify-center mb-4 group-hover:bg-pink-600 transition-colors">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" className="text-pink-400 group-hover:text-white transition-colors" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </div>
                <h3 className="text-lg font-black text-white mb-1">TikTok</h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">ติดตามคลิปอัปเดต รีวิวสั้น และกิจกรรมแจกโค้ดส่วนลด</p>
                <span className="mt-auto inline-flex items-center gap-1 text-xs font-bold text-pink-400 group-hover:text-white transition-colors">
                  ติดตาม @societyxshopv1 <ArrowRight size={13} />
                </span>
              </a>
            </div>
          </div>
        )}

        {currentPage === 'refill' && !isGuest && (
          <div className="fade-in space-y-6 pb-8">

            {/* 🔥 Refill Header + Current Balance */}
            <div className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-yellow-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-10 rounded-full bg-gradient-to-b from-yellow-300 to-amber-600 shrink-0"></div>
                <div>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white">เติมเงินเข้าบัญชี</h2>
                  <p className="text-xs text-gray-400 mt-0.5">PromptPay อัตโนมัติ 24 ชม. • ตรวจสลิปไว • รองรับส่งสลิปผ่านมือถือ</p>
                </div>
              </div>

              <div className="bg-[#0b0a07] border border-yellow-500/30 rounded-2xl px-4 py-2.5 flex items-center gap-3 self-start sm:self-auto">
                <div className="w-9 h-9 rounded-xl bg-yellow-500/15 border border-yellow-500/30 flex items-center justify-center text-yellow-400">
                  <Wallet size={18} />
                </div>
                <div>
                  <span className="text-[11px] text-gray-400 block leading-none">ยอดเงินคงเหลือ</span>
                  <span className="text-lg sm:text-xl font-black text-yellow-400 font-mono-num">฿{user?.balance.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* ⚠️ Notice Banner */}
            <div className="glass-panel border border-red-500/25 bg-red-500/[0.06] px-4 sm:px-5 py-3.5 rounded-2xl flex items-start gap-3">
              <AlertCircle size={18} className="text-red-400 shrink-0 mt-0.5" />
              <p className="text-gray-300 text-xs leading-relaxed">
                <b className="text-red-400">ประกาศสำคัญ:</b> สำหรับลูกค้าที่ต้องการซื้อ <b className="text-yellow-400">"ไอดีเช่า"</b> กรุณากลับไปหน้าร้านและกดปุ่มสั่งซื้อเพื่อเช็กคิวว่างก่อนเติมเงินทุกครั้ง (ทางร้านขอสงวนสิทธิ์ไม่รับโอนเงินคืนหากคิวเช่าเต็ม)
              </p>
            </div>

            {/* Main 2-Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

              {/* Left (7 cols): PromptPay Dynamic QR Top-up */}
              <div className="lg:col-span-7 glass-panel border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-yellow-500/15 border border-yellow-500/30 flex items-center justify-center text-yellow-400 text-sm">⚡</div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white leading-tight">เติมเงินผ่าน QR PromptPay</h3>
                      <p className="text-[11px] text-gray-400">ไม่มีขั้นต่ำ • เงินเข้าอัตโนมัติทันทีหลังตรวจสลิป</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 px-2.5 py-1 rounded-full">AUTO 24/7</span>
                </div>

                {!qrImage ? (
                  <div className="space-y-5 fade-in">
                    {/* Quick Amount Presets */}
                    <div>
                      <label className="block text-xs text-gray-400 mb-2">เลือกยอดเงินด่วน</label>
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                        {[10, 30, 50, 100, 200, 500].map((amt) => (
                          <button
                            key={amt}
                            type="button"
                            onClick={() => setRefillAmount(String(amt))}
                            className={`smooth-btn py-2 rounded-xl text-xs sm:text-sm font-bold font-mono-num border transition-all ${
                              Number(refillAmount) === amt
                                ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/60 shadow-[0_0_12px_rgba(212,175,55,0.2)]'
                                : 'bg-[#0b0a07] text-gray-300 border-white/10 hover:border-yellow-500/40 hover:text-yellow-300'
                            }`}
                          >
                            ฿{amt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Custom Amount Input */}
                    <div>
                      <label className="block text-xs text-gray-400 mb-2">หรือระบุจำนวนเงินที่ต้องการเติม (บาท)</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400 font-black text-xl font-mono-num">฿</span>
                        <input
                          type="number"
                          min="1"
                          value={refillAmount}
                          onChange={(e) => setRefillAmount(e.target.value)}
                          placeholder="0.00"
                          className="w-full bg-[#0b0a07] border border-white/10 focus:border-yellow-500/60 rounded-2xl pl-10 pr-4 py-4 text-white text-2xl font-black font-mono-num focus:outline-none transition-colors placeholder-gray-600"
                        />
                      </div>
                    </div>

                    <button
                      onClick={handleGenerateQR}
                      disabled={loading || !refillAmount}
                      className="btn-soc-primary w-full py-4 rounded-xl font-bold text-sm sm:text-base disabled:opacity-45"
                    >
                      {loading ? 'กำลังสร้าง QR Code...' : 'สร้าง QR Code เพื่อชำระเงิน →'}
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 fade-in">
                    {/* PromptPay QR Card */}
                    <div className="bg-[#0b0a07] border border-yellow-500/25 rounded-2xl p-5 flex flex-col items-center justify-between text-center">
                      <span className="text-[11px] font-bold text-yellow-400 bg-yellow-500/10 border border-yellow-500/25 px-3 py-1 rounded-full mb-3">
                        สแกนจ่ายผ่านแอปธนาคาร
                      </span>
                      <div className="bg-white p-3 rounded-2xl shadow-lg">
                        <img src={qrImage} alt="PromptPay QR" className="w-44 h-44 rounded-lg" />
                      </div>
                      <div className="mt-4">
                        <p className="text-2xl font-black text-yellow-400 font-mono-num">฿{Number(expectedAmount).toFixed(2)}</p>
                        <p className="text-xs text-gray-400 mt-1">นาย อภิวรรธน์ ภู่ถาวร</p>
                      </div>
                      <button
                        onClick={() => { setQrImage(null); setRefillAmount(''); setSlipPreview(null); setSlipImage(null); }}
                        className="mt-4 text-xs text-red-400 hover:text-red-300 underline"
                      >
                        ยกเลิก / เปลี่ยนยอดเงิน
                      </button>
                    </div>

                    {/* Slip Upload + Mobile QR Column */}
                    <div className="flex flex-col justify-between gap-3">
                      <div className="bg-[#0b0a07] border-2 border-dashed border-yellow-500/30 hover:border-yellow-500/70 rounded-2xl p-5 text-center transition-colors cursor-pointer relative flex-1 flex flex-col items-center justify-center min-h-[210px]">
                        <input type="file" accept="image/*" onChange={handleSlipUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                        {slipPreview ? (
                          <img src={slipPreview} className="mx-auto max-h-44 object-contain rounded-xl border border-yellow-500/30" alt="Slip Preview" />
                        ) : (
                          <div>
                            <div className="w-12 h-12 rounded-2xl bg-yellow-500/10 border border-yellow-500/25 flex items-center justify-center text-yellow-400 mx-auto mb-2.5"><Download size={22} /></div>
                            <p className="text-white font-bold text-sm">แตะเพื่อเลือกรูปสลิป</p>
                            <p className="text-gray-400 text-xs mt-1">ต้องเป็นสลิปยอด ฿{expectedAmount} เท่านั้น</p>
                          </div>
                        )}
                      </div>

                      <button
                        onClick={submitSlip}
                        disabled={!slipImage || loading}
                        className="btn-soc-primary w-full py-3.5 rounded-xl font-bold text-sm disabled:opacity-45"
                      >
                        {loading ? 'กำลังตรวจสอบสลิป...' : 'ยืนยันและตรวจสอบสลิป'}
                      </button>

                      <button
                        type="button"
                        disabled={loading}
                        onClick={async () => {
                          setLoading(true);
                          try {
                            const res = await fetch(`${API_URL}/refill/mobile-session`, {
                              method: 'POST',
                              headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${localStorage.getItem('token')}`
                              },
                              body: JSON.stringify({ amount: expectedAmount })
                            });
                            const data = await res.json();
                            if (res.ok && data.success) {
                              setMobileSlipSession(data);
                            } else {
                              showNotification(data.message || 'สร้าง QR ส่งสลิปไม่สำเร็จ', 'error');
                            }
                          } catch (err) {
                            showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
                          }
                          setLoading(false);
                        }}
                        className="smooth-btn w-full py-3 rounded-xl bg-white/5 hover:bg-yellow-500/15 border border-yellow-500/35 text-yellow-300 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
                      >
                        <Smartphone size={16} />
                        <span>สแกน QR ส่งสลิปผ่านมือถือ</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* 📱 Modal QR ส่งสลิปผ่านมือถือ */}
                {mobileSlipSession && (
                  <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[160] flex items-center justify-center p-4 fade-in">
                    <div className="glass-panel border border-yellow-500/40 rounded-2xl sm:rounded-3xl p-6 max-w-sm w-full text-center shadow-[0_0_50px_rgba(212,175,55,0.2)] space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-yellow-400 flex items-center gap-1.5">
                          <Smartphone size={15} /> ส่งสลิปผ่านมือถือ
                        </span>
                        <button onClick={() => setMobileSlipSession(null)} className="text-gray-400 hover:text-white p-1">
                          <X size={18} />
                        </button>
                      </div>
                      <h3 className="text-lg font-black text-white">สแกน QR ด้วยกล้องมือถือ</h3>
                      <p className="text-xs text-gray-400">
                        เพื่อเปิดหน้าอัปโหลดสลิปสำหรับยอด <b className="text-yellow-400 font-mono-num">฿{Number(mobileSlipSession.amount).toFixed(2)}</b> (หน้านี้จะอัปเดตยอดเงินให้อัตโนมัติเมื่อส่งสำเร็จ)
                      </p>
                      <div className="bg-white p-3 rounded-2xl inline-block mx-auto shadow-lg">
                        <img src={mobileSlipSession.qrImage} alt="Mobile Slip QR" className="w-52 h-52 rounded-lg" />
                      </div>
                      <div className="text-[11px] text-emerald-400 flex items-center justify-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                        กำลังรอรับสลิปจากมือถือ... (อายุลิงก์ 15 นาที)
                      </div>
                      <button
                        onClick={() => setMobileSlipSession(null)}
                        className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 font-bold text-xs"
                      >
                        ปิดหน้าต่างนี้
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Right (5 cols): Promo Code + Refill History */}
              <div className="lg:col-span-5 space-y-6">
                {/* 🎁 Promo Code Card */}
                <div className="glass-panel border border-yellow-500/20 rounded-2xl sm:rounded-3xl p-5 sm:p-6 space-y-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-yellow-500/10 border border-yellow-500/25 flex items-center justify-center text-yellow-400"><Gift size={16} /></div>
                    <div>
                      <h3 className="text-base font-bold text-white leading-tight">แลกโค้ดโบนัส &amp; โค้ดส่วนลด (%)</h3>
                      <p className="text-[11px] text-gray-400">ใส่ได้ทั้งโค้ดรับเครดิตฟรี และโค้ดส่วนลดสินค้า (%) ที่จะหักให้อัตโนมัติตอนสั่งซื้อ</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoCodeInput}
                      onChange={(e) => setPromoCodeInput(e.target.value)}
                      placeholder="เช่น SOCIETY50 หรือ SALE20"
                      className="flex-1 min-w-0 bg-[#0b0a07] border border-white/10 focus:border-yellow-500/60 rounded-xl px-4 py-3 text-white text-sm uppercase font-bold tracking-wider outline-none placeholder-gray-600"
                    />
                    <button
                      onClick={handleRedeemPromoCode}
                      disabled={loading || !promoCodeInput}
                      className="btn-soc-primary font-bold text-xs sm:text-sm px-5 py-3 rounded-xl disabled:opacity-45 whitespace-nowrap"
                    >
                      {loading ? 'รอสักครู่...' : 'ใช้โค้ด'}
                    </button>
                  </div>
                  {savedCoupon && (
                    <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-yellow-300 truncate flex items-center gap-1.5">
                          <Sparkles size={13} className="shrink-0" /> เก็บโค้ดส่วนลด <span className="font-mono">{savedCoupon.code}</span> ({savedCoupon.discountType === 'percent' ? `ลด ${savedCoupon.discountValue}%` : `ลด ฿${savedCoupon.discountValue}`}) ไว้แล้ว
                        </p>
                        <p className="text-[10px] text-gray-400 mt-0.5">
                          ลดอัตโนมัติตอนกดซื้อสินค้าร้าน (ไม่รวม Steam) • หมดเขต {new Date(savedCoupon.expiresAt).toLocaleString('th-TH', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSavedCoupon(null);
                          try { localStorage.removeItem('savedDiscountCoupon'); } catch (e) {}
                        }}
                        className="text-gray-400 hover:text-red-400 p-1 shrink-0"
                        title="ลบโค้ดที่เก็บไว้"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  )}
                </div>

                {/* 🕒 Refill History Card */}
                <div className="glass-panel border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Clock size={17} className="text-yellow-400" /> ประวัติการเติมเงิน
                    </h3>
                    <span className="text-[11px] text-gray-500 font-mono-num">{refillHistory.length} รายการ</span>
                  </div>

                  <div className="space-y-2.5 max-h-[340px] overflow-y-auto custom-scrollbar pr-1">
                    {refillHistory.length === 0 ? (
                      <div className="bg-[#0b0a07] border border-white/5 rounded-2xl py-10 text-center text-gray-500 text-xs">
                        ยังไม่มีประวัติการเติมเงิน
                      </div>
                    ) : (
                      refillHistory.map((item, idx) => (
                        <div key={idx} className="bg-[#0b0a07] border border-white/5 hover:border-yellow-500/30 rounded-xl p-3.5 flex items-center justify-between gap-3 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-yellow-500/10 border border-yellow-500/25 flex items-center justify-center text-yellow-400 shrink-0">
                              <Wallet size={16} />
                            </div>
                            <div>
                              <p className="font-bold text-sm text-white font-mono-num">+฿{Number(item.amount).toFixed(2)}</p>
                              <p className="text-[11px] text-gray-500">{new Date(item.date).toLocaleString('th-TH')}</p>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-[11px] font-bold border whitespace-nowrap ${
                            item.status === 'verified'
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
                              : item.status === 'pending'
                                ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/25'
                                : 'bg-red-500/10 text-red-400 border-red-500/25'
                          }`}>
                            {item.status === 'verified' ? '✓ สำเร็จ' : item.status === 'pending' ? '⏳ รอตรวจ' : '✗ ไม่สำเร็จ'}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {currentPage === 'orders' && !isGuest && (
          <div className="fade-in max-w-5xl mx-auto">
            {/* Header Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7 pb-5 border-b border-yellow-500/15">
              <div className="flex items-center gap-3.5">
                <div className="w-1.5 h-10 rounded-full bg-gradient-to-b from-yellow-300 via-yellow-500 to-amber-700 shadow-[0_0_14px_rgba(245,197,66,0.45)] shrink-0"></div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">ประวัติการสั่งซื้อ</h2>
                  <p className="text-xs sm:text-sm text-gray-400 mt-0.5">ตรวจสอบรายการสินค้า คีย์ลิขสิทธิ์ และกดรับสินค้าอัตโนมัติได้ตลอดเวลา</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                <div className="bg-[#0b0b10] border border-white/[0.08] px-3.5 py-2 rounded-xl flex items-center gap-2">
                  <ShoppingBag size={14} className="text-yellow-400" />
                  <span className="text-xs text-gray-400">ทั้งหมด</span>
                  <span className="text-sm font-black text-white eng-num">{orders.length}</span>
                  <span className="text-xs text-gray-500">รายการ</span>
                </div>
                <div className="bg-[#0b0b10] border border-yellow-500/20 px-3.5 py-2 rounded-xl flex items-center gap-2">
                  <span className="text-xs text-gray-400">ยอดรวม</span>
                  <span className="text-sm font-black text-yellow-400 eng-num">
                    ฿{orders.reduce((sum, item) => sum + (Number(item.price) || 0), 0).toLocaleString()}
                  </span>
                </div>
                <button
                  onClick={loadOrders}
                  className="smooth-btn bg-[#0b0b10] hover:bg-yellow-500/10 border border-white/10 hover:border-yellow-500/35 text-gray-300 hover:text-yellow-300 px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all"
                  title="รีเฟรชรายการ"
                >
                  <RefreshCw size={14} /> รีเฟรช
                </button>
              </div>
            </div>

            <div className="space-y-5">
              {orders.length === 0 ? (
                <div className="bg-[#0a0a0f]/90 border border-yellow-500/15 rounded-3xl p-12 sm:p-16 text-center shadow-2xl relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(245,197,66,0.06),transparent_60%)] pointer-events-none"></div>
                  <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-yellow-500/10 border border-yellow-500/25 flex items-center justify-center text-yellow-400">
                    <ShoppingBag size={30} />
                  </div>
                  <p className="text-lg sm:text-xl font-bold text-white mb-1.5">คุณยังไม่เคยสั่งซื้อสินค้า</p>
                  <p className="text-xs sm:text-sm text-gray-400 mb-6">เลือกชมสินค้าในร้านและรับสินค้าอัตโนมัติทันทีหลังชำระเงิน</p>
                  <button
                    onClick={() => setCurrentPage('shop')}
                    className="btn-soc-primary inline-flex items-center gap-2 px-7 py-3 rounded-xl font-bold text-sm"
                  >
                    ไปเลือกซื้อสินค้า <ArrowRight size={16} />
                  </button>
                </div>
              ) : orders.map((order, idx) => {
                const pName = (order.productName || '').toUpperCase();
                let productType = 'admin_install';

                if (order.isXtraxia) {
                  productType = 'xtraxia_key';
                } else if (order.licenseKey && order.licenseKey.startsWith('ID:')) {
                  productType = 'account_info';
                } else if (pName.includes('CMD')) {
                  productType = 'key_and_download';
                } else if (pName.includes('RESHADE') || pName.includes('SYSTEM TUNING') || order.downloadUrl) {
                  productType = 'download_only';
                }

                let dLink = order.downloadUrl || "#";
                if (dLink === "#") {
                  if (pName.includes('EXTERNAL')) dLink = STORE_LINKS.external;
                  else if (pName.includes('RESHADE')) dLink = STORE_LINKS.reshade;
                  else if (pName.includes('CMD')) dLink = STORE_LINKS.cmd;
                  else if (pName.includes('SYSTEM TUNING')) dLink = STORE_LINKS.systempf;
                }

                const orderDateRaw = order.date || order.createdAt;
                const orderDateLabel = orderDateRaw
                  ? new Date(orderDateRaw).toLocaleString('th-TH', { day: '2-digit', month: 'short', year: '2-digit', hour: '2-digit', minute: '2-digit' })
                  : null;

                return (
                  <div key={order._id || idx} className="bg-[#0a0a0f]/95 border border-white/[0.08] hover:border-yellow-500/30 rounded-2xl overflow-hidden transition-all shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
                    {/* Top Gold Hairline */}
                    <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent"></div>

                    {/* Order Header */}
                    <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-yellow-500/15 to-amber-700/10 border border-yellow-500/25 flex items-center justify-center text-yellow-400 shrink-0 mt-0.5">
                          {productType === 'account_info' ? <ShieldCheck size={22} /> : productType === 'download_only' ? <Download size={22} /> : <Key size={22} />}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-extrabold text-base sm:text-xl text-white leading-snug break-words">{order.productName}</h3>
                          <div className="flex flex-wrap items-center gap-2 mt-1.5">
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-gray-300 text-[11px] sm:text-xs font-mono eng-num">
                              #{order.orderCode || order._id}
                            </span>
                            {orderDateLabel && (
                              <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs text-gray-500">
                                <Clock size={12} /> {orderDateLabel}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 pt-3 sm:pt-0 border-t sm:border-t-0 border-white/[0.06] shrink-0">
                        <p className="text-yellow-400 font-black text-xl sm:text-2xl eng-num">฿{Number(order.price || 0).toLocaleString()}</p>
                        {order.status === 'pending_499k' ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border bg-amber-500/15 text-amber-300 border-amber-500/35 animate-pulse">
                            <Clock size={12} /> กำลังเตรียมบัญชี Steam
                          </span>
                        ) : order.status === 'pending_xtraxia' ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border bg-amber-500/15 text-amber-300 border-amber-500/35 animate-pulse">
                            <Clock size={12} /> กำลังจัดเตรียมคีย์
                          </span>
                        ) : order.status === 'refunded' ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border bg-red-500/10 text-red-400 border-red-500/30">
                            <AlertCircle size={12} /> ยกเลิกและคืนเงินแล้ว
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border bg-emerald-500/10 text-emerald-400 border-emerald-500/25">
                            <CheckCircle size={12} /> {order.ticketClaimed ? 'รับสินค้าแล้ว' : 'ชำระเงินสำเร็จ'}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Delivery Content Box */}
                    <div className="bg-black/45 border-t border-white/[0.06] p-4 sm:p-5">
                      <div className="flex items-center gap-2 mb-3.5">
                        <span className="w-5 h-5 rounded-md bg-yellow-500/15 border border-yellow-500/25 flex items-center justify-center text-yellow-400">
                          <Key size={11} />
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-300">ช่องทางรับสินค้า</span>
                      </div>

                      {order.status === 'pending_499k' ? (
                        <div className="bg-[#120e07] p-4 sm:p-5 rounded-xl border border-amber-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center text-amber-400 shrink-0">
                              <Clock size={20} className="animate-spin" />
                            </div>
                            <div>
                              <p className="text-amber-300 font-bold text-sm sm:text-base">ชำระเงินสำเร็จแล้ว • แอดมินกำลังจัดเตรียมบัญชี Steam</p>
                              <p className="text-gray-400 text-xs sm:text-sm mt-0.5">
                                ระบบได้แจ้งเตือนแอดมินเรียบร้อยแล้ว (ปกติ 5–15 นาที) เมื่อพร้อมข้อมูลไอดี+รหัสผ่านและปุ่มขอ Steam Guard จะปรากฏในหน้านี้ทันที
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={loadOrders}
                            className="smooth-btn bg-yellow-500/15 hover:bg-yellow-500/25 border border-yellow-500/40 text-yellow-300 px-4 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shrink-0"
                          >
                            <RefreshCw size={14} /> เช็กสถานะ
                          </button>
                        </div>
                      ) : order.status === 'pending_xtraxia' ? (
                        <div className="bg-[#120e07] p-4 sm:p-5 rounded-xl border border-amber-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center text-amber-400 shrink-0">
                              <Clock size={20} className="animate-spin" />
                            </div>
                            <div>
                              <p className="text-amber-300 font-bold text-sm sm:text-base">ชำระเงินสำเร็จแล้ว • กำลังจัดเตรียมคีย์สินค้าให้คุณ</p>
                              <p className="text-gray-400 text-xs sm:text-sm mt-0.5">
                                ระบบกำลังเตรียมคีย์หรือรอแอดมินยืนยันการจัดส่ง เมื่อพร้อมคีย์จะปรากฏในหน้านี้ทันที
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={checkingXtraxiaId === order._id}
                            onClick={() => order.xtraxiaRef ? handleCheckXtraxiaOrder(order._id) : loadOrders()}
                            className="smooth-btn bg-yellow-500/15 hover:bg-yellow-500/25 border border-yellow-500/40 text-yellow-300 px-4 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shrink-0 disabled:opacity-50"
                          >
                            <RefreshCw size={14} className={checkingXtraxiaId === order._id ? 'animate-spin' : ''} /> {checkingXtraxiaId === order._id ? 'กำลังเช็ก...' : 'เช็กสถานะ'}
                          </button>
                        </div>
                      ) : order.status === 'refunded' ? (
                        <div className="bg-red-500/[0.07] p-4 rounded-xl border border-red-500/25 text-xs sm:text-sm text-red-300">
                          ออเดอร์นี้ถูกยกเลิกและคืนเงินจำนวน <b>฿{Number(order.price || 0).toLocaleString()}</b> กลับเข้ากระเป๋าเครดิตของคุณเรียบร้อยแล้ว
                        </div>
                      ) : (
                      <>

                      {productType === 'admin_install' && order.orderCode && (
                        order.ticketClaimed ? (
                          <div className="bg-[#0d1110] p-4 sm:p-5 rounded-xl border border-emerald-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
                                <CheckCircle size={20} />
                              </div>
                              <div>
                                <p className="text-white font-bold text-sm sm:text-base">รับสินค้า &amp; รับยศผ่านเว็บ Ticket แล้ว</p>
                                <p className="text-gray-400 text-xs sm:text-sm mt-0.5">รหัสคำสั่งซื้อ #{order.orderCode} ถูกส่งมอบและมอบยศ Discord เรียบร้อยแล้ว</p>
                              </div>
                            </div>
                            <a
                              href="https://web-ticket-five.vercel.app/login"
                              target="_blank"
                              rel="noreferrer"
                              className="smooth-btn bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-lg flex items-center justify-center gap-2 shrink-0"
                            >
                              เปิดหน้าเว็บ Ticket <ArrowRight size={15} />
                            </a>
                          </div>
                        ) : (
                          <div className="bg-[#0e0c07] p-4 sm:p-5 rounded-xl border border-yellow-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 rounded-xl bg-yellow-500/15 border border-yellow-500/30 flex items-center justify-center text-yellow-400 shrink-0">
                                <Sparkles size={20} />
                              </div>
                              <div>
                                <p className="text-white font-bold text-sm sm:text-base">รับสินค้า &amp; รับยศอัตโนมัติผ่านเว็บ Ticket</p>
                                <p className="text-gray-400 text-xs sm:text-sm mt-0.5">กดปุ่มเพื่อเข้าสู่ระบบเว็บ Ticket จากนั้นระบบจะส่งสินค้าและมอบยศ Discord ให้อัตโนมัติทันที</p>
                              </div>
                            </div>
                            <a
                              href={`https://web-ticket-five.vercel.app/login?claim_order=${encodeURIComponent(order.orderCode)}`}
                              target="_blank"
                              rel="noreferrer"
                              className="smooth-btn bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-700 hover:from-amber-400 hover:via-yellow-500 hover:to-amber-600 text-white border border-yellow-300/25 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-[0_6px_20px_rgba(212,175,55,0.28)] flex items-center justify-center gap-2 shrink-0"
                            >
                              เข้าเว็บ Ticket รับสินค้า <ArrowRight size={15} />
                            </a>
                          </div>
                        )
                      )}

                      {productType === 'admin_install' && !order.orderCode && (
                        <div className="bg-[#0e0c07] p-4 sm:p-5 rounded-xl border border-yellow-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-yellow-500/15 border border-yellow-500/25 flex items-center justify-center text-yellow-400 shrink-0">
                              <AlertCircle size={20} />
                            </div>
                            <div>
                              <p className="text-white font-bold text-sm sm:text-base">สินค้านี้ติดตั้งโดยทีมงาน Admin</p>
                              <p className="text-gray-400 text-xs sm:text-sm mt-0.5">กรุณาเข้าร่วม Discord เปิดทิคเก็ต และส่งรหัสคำสั่งซื้อนี้ให้แอดมิน</p>
                            </div>
                          </div>
                          <a
                            href={STORE_LINKS.discord}
                            target="_blank"
                            rel="noreferrer"
                            className="smooth-btn bg-[#5865F2] hover:bg-[#4752C4] text-white px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-lg flex items-center justify-center gap-2 shrink-0"
                          >
                            <MessageSquare size={15} /> ติดต่อ Admin ใน Discord
                          </a>
                        </div>
                      )}

                      {productType === 'xtraxia_key' && (
                        <div className="bg-[#0c0d13] p-4 sm:p-5 rounded-xl border border-yellow-500/25 space-y-3">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="min-w-0">
                              <span className="text-gray-400 text-xs font-bold block mb-1.5">🔑 คีย์ลิขสิทธิ์ของคุณ (Auto Key)</span>
                              <code className="text-yellow-300 font-bold eng-num text-sm sm:text-base md:text-lg select-all bg-yellow-500/10 border border-yellow-500/20 px-3.5 py-2 rounded-lg inline-block break-all whitespace-pre-wrap">
                                {order.licenseKey || 'ติดต่อแอดมินเพื่อรับคีย์'}
                              </code>
                            </div>
                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                              {order.licenseKey && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    navigator.clipboard.writeText(order.licenseKey || '');
                                    showNotification('คัดลอกคีย์เรียบร้อยแล้ว!', 'success');
                                  }}
                                  className="smooth-btn bg-white/[0.06] hover:bg-yellow-500/15 border border-white/10 hover:border-yellow-500/35 text-white px-4 py-2 rounded-xl text-xs font-bold"
                                >
                                  คัดลอกคีย์
                                </button>
                              )}
                              {order.licenseKey && (
                                <button
                                  type="button"
                                  disabled={resettingHwidId === order._id}
                                  onClick={() => handleResetXtraxiaHwid(order._id)}
                                  className="smooth-btn bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/35 text-cyan-300 px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 disabled:opacity-50"
                                >
                                  <RefreshCw size={13} className={resettingHwidId === order._id ? 'animate-spin' : ''} />
                                  {resettingHwidId === order._id ? 'กำลังรีเซ็ต...' : 'รีเซ็ตเครื่อง (HWID)'}
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2.5">
                            {order.downloadUrl ? (
                              <>
                                <span className="text-[11px] text-gray-400">นำคีย์ด้านบนไปใส่ในโปรแกรมหลังดาวน์โหลด</span>
                                <a
                                  href={order.downloadUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="btn-soc-primary px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
                                >
                                  <Download size={14} /> ดาวน์โหลดโปรแกรม
                                </a>
                              </>
                            ) : (
                              <>
                                <span className="text-[11px] text-gray-400">หากยังไม่มีลิงก์โหลด กดทักแอดมินพร้อมแจ้งรหัสคำสั่งซื้อได้เลย</span>
                                <a
                                  href={STORE_LINKS.discord}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="smooth-btn bg-[#5865F2]/20 hover:bg-[#5865F2] border border-[#5865F2]/50 text-[#99aab5] hover:text-white px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                                >
                                  <MessageSquare size={13} /> ขอไฟล์โหลดใน Discord
                                </a>
                              </>
                            )}
                          </div>
                        </div>
                      )}

                      {productType === 'account_info' && (
                        <div className="space-y-3.5">
                          <div className="bg-[#0c0d13] p-4 sm:p-5 rounded-xl border border-yellow-500/20 relative overflow-hidden">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <div className="min-w-0">
                                <span className="text-gray-400 text-xs font-bold block mb-1.5">🎮 บัญชี Steam ของคุณ (ไอดี | รหัสผ่าน)</span>
                                <code className="text-yellow-300 font-bold eng-num text-sm sm:text-base md:text-lg select-all bg-yellow-500/10 border border-yellow-500/20 px-3.5 py-2 rounded-lg inline-block break-all">
                                  {order.licenseKey}
                                </code>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  navigator.clipboard.writeText(order.licenseKey || '');
                                  showNotification('คัดลอกข้อมูลบัญชี Steam แล้ว!', 'success');
                                }}
                                className="smooth-btn bg-white/[0.06] hover:bg-yellow-500/15 border border-white/10 hover:border-yellow-500/35 text-white px-4 py-2 rounded-xl text-xs font-bold shrink-0 w-fit"
                              >
                                คัดลอกไอดี
                              </button>
                            </div>

                            {/* Steam Guard */}
                            <div className="bg-black/50 border border-white/[0.06] p-3.5 sm:p-4 rounded-xl mt-3.5">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div>
                                  <span className="text-white font-bold text-xs sm:text-sm flex items-center gap-1.5">
                                    <ShieldCheck size={15} className="text-emerald-400" /> Steam Guard Code
                                  </span>
                                  <span className="text-gray-500 text-[11px] block mt-0.5">หาก Steam ถามหาโค้ด กดปุ่มเพื่อรับโค้ดเข้าใช้งาน</span>
                                </div>

                                <div className="flex flex-wrap items-center gap-3">
                                  {steamCodes[order._id] && (
                                    <div className="bg-emerald-500/10 border border-emerald-500/25 px-4 py-1.5 rounded-lg text-center">
                                      <span className="text-[10px] text-emerald-400 block">โค้ดของคุณ</span>
                                      <span className="text-xl font-black text-emerald-300 tracking-widest eng-num">{steamCodes[order._id]}</span>
                                    </div>
                                  )}
                                  <button
                                    onClick={() => handleGetSteamGuard(order._id)}
                                    disabled={guardCooldowns[order._id] > 0 || fetchingCode[order._id]}
                                    className={`smooth-btn px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap ${
                                      guardCooldowns[order._id] > 0
                                        ? 'bg-white/5 text-gray-500 border border-white/10 cursor-not-allowed'
                                        : 'bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-700 hover:from-amber-400 hover:via-yellow-500 hover:to-amber-600 text-white border border-yellow-300/25 shadow-lg disabled:opacity-50'
                                    }`}
                                  >
                                    {fetchingCode[order._id]
                                      ? 'กำลังดึงโค้ด...'
                                      : guardCooldowns[order._id] > 0
                                        ? `รอ ${guardCooldowns[order._id]} วิ`
                                        : 'ขอโค้ด Steam Guard'}
                                  </button>
                                </div>
                              </div>
                            </div>

                            {order.expiresAt || (order.productName || '').includes('เช่า') ? (
                              <div className="bg-yellow-500/[0.07] border border-yellow-500/20 p-3 rounded-xl mt-3.5">
                                <p className="text-yellow-400 text-xs font-bold mb-1 flex items-center gap-1.5"><AlertCircle size={13} /> กฎสำหรับไอดีเช่า (เล่นออนไลน์ได้)</p>
                                <p className="text-gray-400 text-[11px] leading-relaxed">
                                  ✓ สามารถเข้าเล่นโหมดออนไลน์ (Online Mode) ร่วมกับผู้อื่นได้ตามปกติ<br />
                                  ❌ ห้ามเปลี่ยน รหัสผ่าน / อีเมล / ชื่อโปรไฟล์ เด็ดขาด<br />
                                  ⚠️ กรุณา <b>ออกจากระบบ (Log out) ก่อนเวลาหมด 5 นาที</b> เพื่อป้องกันปัญหาไอดีค้าง
                                </p>
                              </div>
                            ) : (
                              <div className="bg-red-500/[0.07] border border-red-500/20 p-3 rounded-xl mt-3.5">
                                <p className="text-red-400 text-xs font-bold mb-1 flex items-center gap-1.5"><AlertCircle size={13} /> กฎสำหรับเกมซื้อขาด (Steam Offline)</p>
                                <p className="text-gray-400 text-[11px] leading-relaxed">
                                  ❌ <b>ห้ามเล่นโหมดออนไลน์เด็ดขาด</b> ให้ปรับ Steam เป็น &quot;Go Offline&quot; ทุกครั้งก่อนเข้าเล่น<br />
                                  ⚠️ กรณีลง Windows ใหม่ กรุณาแจ้งแอดมินและออกจากระบบก่อน มิฉะนั้นจะต้องสั่งซื้อใหม่
                                </p>
                              </div>
                            )}

                            <RentalTimer startAt={order.startAt} expiresAt={order.expiresAt} />
                          </div>
                        </div>
                      )}

                      {productType === 'download_only' && (
                        <div className="bg-[#0e0c07] p-4 sm:p-5 rounded-xl border border-yellow-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <p className="text-white font-bold text-sm sm:text-base">ไฟล์ของคุณพร้อมดาวน์โหลดแล้ว</p>
                            <p className="text-gray-400 text-xs sm:text-sm mt-0.5">ดาวน์โหลด แตกไฟล์ และสามารถเปิดใช้งานได้ทันที</p>
                          </div>
                          <a
                            href={dLink}
                            target="_blank"
                            rel="noreferrer"
                            className="smooth-btn flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-700 hover:from-amber-400 hover:via-yellow-500 hover:to-amber-600 text-white border border-yellow-300/25 px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap shadow-[0_6px_20px_rgba(212,175,55,0.28)]"
                          >
                            <Download size={16} /> ดาวน์โหลดไฟล์
                          </a>
                        </div>
                      )}

                      {productType === 'key_and_download' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                          <div className="bg-[#0c0c11] p-4 rounded-xl border border-yellow-500/20 flex flex-col justify-between gap-2.5">
                            <span className="text-gray-400 text-xs font-bold">License Key ของคุณ</span>
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <code className="text-yellow-300 font-bold eng-num text-base sm:text-lg select-all bg-yellow-500/10 border border-yellow-500/20 px-3.5 py-2 rounded-lg break-all">
                                {order.licenseKey || 'ติดต่อแอดมินเพื่อรับสินค้า'}
                              </code>
                              {order.licenseKey && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    navigator.clipboard.writeText(order.licenseKey);
                                    showNotification('คัดลอก License Key แล้ว!', 'success');
                                  }}
                                  className="smooth-btn bg-white/[0.06] hover:bg-yellow-500/15 border border-white/10 hover:border-yellow-500/35 text-white px-3.5 py-2 rounded-lg text-xs font-bold"
                                >
                                  คัดลอกคีย์
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-col justify-between gap-2.5">
                            <a
                              href={dLink}
                              target="_blank"
                              rel="noreferrer"
                              className="smooth-btn flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-700 hover:from-amber-400 hover:via-yellow-500 hover:to-amber-600 text-white border border-yellow-300/25 p-3 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-[0_6px_20px_rgba(212,175,55,0.28)]"
                            >
                              <Download size={16} /> โหลดไฟล์โปรแกรม
                            </a>
                            <div className="bg-black/40 border border-white/[0.06] p-3 rounded-xl text-xs text-gray-400 flex items-center justify-between px-4">
                              <span>พบปัญหาการใช้งาน?</span>
                              <a href={STORE_LINKS.discord} target="_blank" rel="noreferrer" className="text-yellow-400 hover:text-yellow-300 font-bold transition-all flex items-center gap-1">
                                แจ้ง Admin →
                              </a>
                            </div>
                          </div>
                        </div>
                      )}
                      </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        
        {currentPage === 'profile' && !isGuest && (
          <div className="fade-in max-w-5xl mx-auto">
            {/* Header */}
            <div className="flex items-center gap-3.5 mb-7 pb-5 border-b border-yellow-500/15">
              <div className="w-1.5 h-10 rounded-full bg-gradient-to-b from-yellow-300 via-yellow-500 to-amber-700 shadow-[0_0_14px_rgba(245,197,66,0.45)] shrink-0"></div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">ข้อมูลผู้ใช้งาน</h2>
                <p className="text-xs sm:text-sm text-gray-400 mt-0.5">จัดการบัญชี ตรวจสอบยอดคงเหลือ และความปลอดภัยของรหัสผ่าน</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left: Identity & Balance Card */}
              <div className="lg:col-span-6 bg-[#0a0a0f]/95 border border-yellow-500/20 rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
                <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-yellow-500/60 to-transparent"></div>
                <div className="p-5 sm:p-7 space-y-6">
                  <div className="flex items-center gap-4 pb-5 border-b border-white/[0.08]">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.username}
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-yellow-500/50 shadow-[0_0_24px_rgba(245,197,66,0.2)] shrink-0"
                      />
                    ) : (
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-700 rounded-2xl flex items-center justify-center text-black font-black text-2xl sm:text-3xl shadow-[0_0_24px_rgba(245,197,66,0.25)] shrink-0">
                        {user.username.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="text-xl sm:text-2xl font-black text-white truncate">
                        {user.username}
                        {user.tag && <span className="text-gray-500 text-base font-bold ml-1 eng-num">#{user.tag}</span>}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <span className="bg-yellow-500/10 text-yellow-400 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-yellow-500/25 inline-flex items-center gap-1">
                          {user.isAdmin ? <><ShieldCheck size={12} /> ผู้ดูแลระบบ</> : 'สมาชิกระบบ'}
                        </span>
                        {user.discordId && (
                          <span className="bg-[#5865F2]/15 text-[#99aab5] text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-[#5865F2]/40">
                            Discord Connected
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Balance Highlight */}
                  <div className="bg-gradient-to-br from-yellow-500/12 via-[#110f09] to-black/60 border border-yellow-500/25 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-gray-400 font-medium">ยอดเงินคงเหลือปัจจุบัน</p>
                      <p className="text-yellow-400 text-2xl sm:text-3xl font-black eng-num mt-1">฿{Number(user.balance || 0).toFixed(2)}</p>
                    </div>
                    <button
                      onClick={() => { setCurrentPage('refill'); loadRefillHistory(); }}
                      className="btn-soc-primary px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold shrink-0"
                    >
                      + เติมเงิน
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <p className="text-gray-500 text-xs mb-1.5">อีเมลติดต่อ (Email)</p>
                      <p className="font-bold text-sm text-white bg-black/50 px-4 py-3 rounded-xl border border-white/[0.08] eng-num break-all">{user.email}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div className="bg-black/45 border border-white/[0.07] p-4 rounded-xl">
                        <p className="text-gray-500 text-xs mb-1">ซื้อไปแล้วทั้งหมด</p>
                        <p className="font-black text-2xl text-white eng-num">{orders.length} <span className="text-xs text-gray-400 font-normal">รายการ</span></p>
                      </div>
                      <div className="bg-black/45 border border-white/[0.07] p-4 rounded-xl">
                        <p className="text-gray-500 text-xs mb-1">เป็นสมาชิกเมื่อ</p>
                        <p className="font-bold text-sm sm:text-base text-white mt-1.5 eng-num">{new Date(user.createdAt).toLocaleDateString('th-TH')}</p>
                      </div>
                    </div>

                    {/* 📅 Daily Login Rewards Card inside Profile */}
                    {(() => {
                      const daysDone = Number(checkInStatus?.checkInDays ?? user.checkInDays ?? 0);
                      const cycleNum = Number(checkInStatus?.checkInCycle ?? user.checkInCycle ?? 1);
                      const checkedToday = Boolean(checkInStatus?.checkedInToday);
                      const pct = Math.min(100, Math.round((daysDone / 7) * 100));
                      return (
                        <div className="bg-gradient-to-br from-[#131008] via-[#0c0c11] to-black/70 border border-yellow-500/30 rounded-2xl p-4 space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <p className="text-xs font-extrabold text-yellow-400 tracking-wide flex items-center gap-1.5">
                                <Calendar size={14} className="text-yellow-400 shrink-0" />
                                <span>เช็กอินรายวัน (LOGIN REWARDS)</span>
                              </p>
                              <p className="text-[11px] text-gray-400 mt-0.5">
                                รับสะสมแล้ว <b className="text-white eng-num">{daysDone}/7</b> วัน • รอบที่ <b className="text-yellow-300 eng-num">{cycleNum}</b>
                              </p>
                            </div>
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border inline-flex items-center gap-1 ${
                              checkedToday
                                ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                                : 'bg-yellow-500/15 text-yellow-300 border-yellow-500/40 animate-pulse'
                            }`}>
                              {checkedToday ? (
                                <><CheckCircle size={11} /> เช็กอินวันนี้แล้ว</>
                              ) : (
                                <><Sparkles size={11} /> รอเช็กอินวันนี้</>
                              )}
                            </span>
                          </div>

                          <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 transition-all duration-500"
                              style={{ width: `${pct}%` }}
                            ></div>
                          </div>

                          <div className="grid grid-cols-7 gap-1.5">
                            {DEFAULT_CHECKIN_REWARDS.map((item) => {
                              const done = item.day <= daysDone;
                              return (
                                <div
                                  key={item.day}
                                  className={`py-1.5 rounded-lg text-center border text-[10px] font-bold eng-num ${
                                    done
                                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                                      : 'bg-black/50 border-white/10 text-gray-500'
                                  }`}
                                >
                                  <div>D{item.day}</div>
                                  <div className="text-[9px] mt-0.5">{done ? '✓' : (item.reward > 0 ? `+฿${item.reward}` : '•')}</div>
                                </div>
                              );
                            })}
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              loadCheckInStatus(false);
                              setShowCheckInModal(true);
                            }}
                            className="smooth-btn w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-700 hover:brightness-110 text-white border border-yellow-300/25 font-bold text-xs shadow-md flex items-center justify-center gap-1.5"
                          >
                            <Calendar size={14} />
                            <span>{checkedToday ? 'ดูตารางเช็กอิน 7 วัน' : 'เช็กอินรับเครดิตวันนี้เลย'}</span>
                          </button>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </div>

              {/* Right: Change Password Card */}
              <div className="lg:col-span-6 bg-[#0a0a0f]/95 border border-white/[0.08] rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
                <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-yellow-500/40 to-transparent"></div>
                <div className="p-5 sm:p-7">
                  <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/[0.08]">
                    <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/25 flex items-center justify-center text-yellow-400">
                      <Key size={18} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">เปลี่ยนรหัสผ่าน</h3>
                      <p className="text-xs text-gray-400">อัปเดตรหัสผ่านใหม่เพื่อความปลอดภัยของบัญชีคุณ</p>
                    </div>
                  </div>

                  <form onSubmit={handlePasswordChange} className="space-y-3.5">
                    <div>
                      <label className="text-xs text-gray-400 block mb-1.5">รหัสผ่านเดิม</label>
                      <input
                        type="password"
                        placeholder="กรอกรหัสผ่านเดิม"
                        value={passForm.oldPassword}
                        onChange={e => setPassForm({ ...passForm, oldPassword: e.target.value })}
                        className="w-full px-4 py-3 bg-black/55 border border-white/10 rounded-xl text-white text-sm focus:border-yellow-500 transition-all outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 block mb-1.5">รหัสผ่านใหม่</label>
                      <input
                        type="password"
                        placeholder="กรอกรหัสผ่านใหม่"
                        value={passForm.newPassword}
                        onChange={e => setPassForm({ ...passForm, newPassword: e.target.value })}
                        className="w-full px-4 py-3 bg-black/55 border border-white/10 rounded-xl text-white text-sm focus:border-yellow-500 transition-all outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 block mb-1.5">ยืนยันรหัสผ่านใหม่</label>
                      <input
                        type="password"
                        placeholder="กรอกรหัสผ่านใหม่อีกครั้ง"
                        value={passForm.confirmPassword}
                        onChange={e => setPassForm({ ...passForm, confirmPassword: e.target.value })}
                        className="w-full px-4 py-3 bg-black/55 border border-white/10 rounded-xl text-white text-sm focus:border-yellow-500 transition-all outline-none"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="smooth-btn w-full py-3.5 bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-700 hover:from-amber-400 hover:via-yellow-500 hover:to-amber-600 text-white border border-yellow-300/25 font-bold text-sm sm:text-base rounded-xl shadow-[0_6px_22px_rgba(212,175,55,0.28)] mt-2"
                    >
                      บันทึกรหัสผ่านใหม่
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentPage === 'reviews' && (
          <div className="fade-in space-y-8 pb-12">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-3xl md:text-4xl font-black mb-3">ความประทับใจจาก <span className="text-yellow-500">ลูกค้าจริง</span></h2>
              <p className="text-gray-400 text-sm md:text-base">เสียงยืนยันความนิ่ง ความคุ้มค่า และบริการหลังการขายจากผู้ใช้งานจริงใน Discord</p>
              <div className="w-20 h-1 bg-yellow-500 rounded-full mx-auto mt-4"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="glass-panel p-6 rounded-3xl border-white/5 flex flex-col justify-between smooth-hover">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-bold text-white">Panama2</span>
                    <span className="text-yellow-400 text-xs bg-yellow-500/10 px-2.5 py-1 rounded-full border border-yellow-500/20">⭐⭐⭐⭐⭐</span>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-6">"เจ้านี้ดีสุด มาโครนิ่งมาก ดีกว่าอีกเจ้าที่ V5 อะ"</p>
                </div>
                <div className="border-t border-white/5 pt-3 text-[11px] text-gray-500 flex justify-between">
                  <span>รีวิวจาก Discord</span>
                  <span>11/8/2569</span>
                </div>
              </div>

              <div className="glass-panel p-6 rounded-3xl border-white/5 flex flex-col justify-between smooth-hover">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-bold text-white">Itameow [RLG]</span>
                    <span className="text-yellow-400 text-xs bg-yellow-500/10 px-2.5 py-1 rounded-full border border-yellow-500/20">⭐⭐⭐⭐⭐</span>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-6">"นึ่งจัดอย่างกะโปร5555"</p>
                </div>
                <div className="border-t border-white/5 pt-3 text-[11px] text-gray-500 flex justify-between">
                  <span>รีวิวจาก Discord</span>
                  <span>9/9/2569</span>
                </div>
              </div>

              <div className="glass-panel p-6 rounded-3xl border-white/5 flex flex-col justify-between smooth-hover">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-bold text-white">รักในดิส คิดได้ไง.</span>
                    <span className="text-yellow-400 text-xs bg-yellow-500/10 px-2.5 py-1 rounded-full border border-yellow-500/20">⭐⭐⭐⭐⭐</span>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-6">"ใช้ง่าย คลิปสอนครบ มาโครนิ่งกริ๊บบ"</p>
                </div>
                <div className="border-t border-white/5 pt-3 text-[11px] text-gray-500 flex justify-between">
                  <span>รีวิวจาก Discord</span>
                  <span>10/8/2569</span>
                </div>
              </div>

              <div className="glass-panel p-6 rounded-3xl border-white/5 flex flex-col justify-between smooth-hover">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-bold text-white">Thug</span>
                    <span className="text-yellow-400 text-xs bg-yellow-500/10 px-2.5 py-1 rounded-full border border-yellow-500/20">⭐⭐⭐⭐⭐</span>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-6">"ซื้อตัว200มาคุ้มมากครับ"</p>
                </div>
                <div className="border-t border-white/5 pt-3 text-[11px] text-gray-500 flex justify-between">
                  <span>รีวิวจาก Discord</span>
                  <span>30/3/2569</span>
                </div>
              </div>

              <div className="glass-panel p-6 rounded-3xl border-white/5 flex flex-col justify-between smooth-hover">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-bold text-white">YIMWAN</span>
                    <span className="text-yellow-400 text-xs bg-yellow-500/10 px-2.5 py-1 rounded-full border border-yellow-500/20">⭐⭐⭐⭐⭐</span>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-6">"ครับแอดใจดีคุยง่ายและของดีมากครับ"</p>
                </div>
                <div className="border-t border-white/5 pt-3 text-[11px] text-gray-500 flex justify-between">
                  <span>รีวิวจาก Discord</span>
                  <span>29/5/2569</span>
                </div>
              </div>

              <div className="glass-panel p-6 rounded-3xl border-white/5 flex flex-col justify-between smooth-hover">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-bold text-white">Gino Matilda</span>
                    <span className="text-yellow-400 text-xs bg-yellow-500/10 px-2.5 py-1 rounded-full border border-yellow-500/20">⭐⭐⭐⭐⭐</span>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-6">"คุมเม้าส์นิ่งมาก บริการดีมากๆครับ"</p>
                </div>
                <div className="border-t border-white/5 pt-3 text-[11px] text-gray-500 flex justify-between">
                  <span>รีวิวจาก Discord</span>
                  <span>28/8/2569</span>
                </div>
              </div>
            </div>

            <div className="glass-panel p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border-yellow-500/20 text-center max-w-xl mx-auto mt-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 rounded-full blur-2xl"></div>
              <h3 className="text-xl font-bold text-white mb-2">อยากดูรีวิวเพิ่มเติมหรือพูดคุยกับเพื่อนๆ?</h3>
              <p className="text-gray-400 text-sm mb-6">สามารถเข้าไปดูฟีดแบ็กสดๆ และพูดคุยในคอมมูนิตี้ของเราได้ที่ Discord เลยครับ</p>
              <a 
                href={STORE_LINKS.discord} 
                target="_blank" 
                rel="noreferrer" 
                className="smooth-btn inline-flex items-center gap-2 bg-[#5865F2] hover:bg-[#4752C4] text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-lg"
              >
                💬 เข้าร่วม Discord ของเรา
              </a>
            </div>
          </div>
        )}

        {currentPage === 'admin' && user?.isAdmin && (
          <div className="fade-in space-y-6 pb-10">

            {/* 👑 Admin Header + Quick Actions */}
            <div className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-yellow-500/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-10 rounded-full bg-gradient-to-b from-yellow-300 to-amber-600 shrink-0"></div>
                <div>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white flex items-center gap-2">
                    👑 ระบบจัดการหลังบ้าน
                  </h2>
                  <p className="text-xs text-gray-400 mt-0.5">เพิ่ม/แก้ไข/ลบสินค้า • จัดการผู้ใช้ • โปรโมชัน & ประกาศ • เติมคีย์</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={openCreateProductModal}
                  className="smooth-btn flex-1 sm:flex-none bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-700 text-white border border-yellow-300/30 px-4 sm:px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-[0_6px_20px_rgba(217,119,6,0.3)]"
                >
                  <PlusCircle size={17} />
                  <span>เพิ่มสินค้าใหม่</span>
                </button>

                <button
                  onClick={async () => {
                    setLoading(true);
                    try {
                      const res = await fetch(`${API_URL}/admin/sync-499k`, {
                        method: 'POST',
                        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
                      });
                      const data = await res.json();
                      if (res.ok) {
                        showNotification(`✓ ${data.message}`, 'success');
                        loadProducts();
                      } else {
                        showNotification(`❌ ${data.message}`, 'error');
                      }
                    } catch (err) {
                      showNotification('❌ เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ', 'error');
                    }
                    setLoading(false);
                  }}
                  disabled={loading}
                  className="smooth-btn flex-1 sm:flex-none bg-[#12101a] hover:bg-purple-600/20 text-purple-300 border border-purple-500/35 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                  <span>{loading ? 'กำลังซิงค์...' : 'ซิงค์ 499K'}</span>
                </button>

                <button
                  onClick={async () => {
                    setLoading(true);
                    try {
                      const res = await fetch(`${API_URL}/admin/sync-xtraxia`, {
                        method: 'POST',
                        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
                      });
                      const data = await res.json();
                      if (res.ok) {
                        showNotification(`✓ ${data.message}`, 'success');
                        loadProducts();
                      } else {
                        showNotification(`❌ ${data.message}`, 'error');
                      }
                    } catch (err) {
                      showNotification('❌ เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ', 'error');
                    }
                    setLoading(false);
                  }}
                  disabled={loading}
                  className="smooth-btn flex-1 sm:flex-none bg-[#0c1418] hover:bg-cyan-600/20 text-cyan-300 border border-cyan-500/35 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                  <span>{loading ? 'กำลังซิงค์...' : 'ซิงค์ XTRAXIA'}</span>
                </button>
              </div>
            </div>

            {/* 📊 Admin KPI Summary (3 Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-yellow-500/20 flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-xs">ยอดขายรวมในระบบ</p>
                  <p className="text-2xl font-black text-yellow-400 font-mono-num mt-1">฿{(adminStats?.totalSales || 0).toLocaleString()}</p>
                </div>
                <div className="w-11 h-11 rounded-xl bg-yellow-500/15 border border-yellow-500/30 flex items-center justify-center text-yellow-400">
                  <Wallet size={20} />
                </div>
              </div>

              <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-xs">สมาชิกทั้งหมด</p>
                  <p className="text-2xl font-black text-white font-mono-num mt-1">{adminStats?.usersCount || 0} <span className="text-xs font-normal text-gray-400">คน</span></p>
                </div>
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-amber-300">
                  <User size={20} />
                </div>
              </div>

              <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-xs">สินค้าทั้งหมดในร้าน</p>
                  <p className="text-2xl font-black text-amber-300 font-mono-num mt-1">{products.length} <span className="text-xs font-normal text-gray-400">รายการ</span></p>
                </div>
                <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <ShoppingBag size={20} />
                </div>
              </div>
            </div>

            {/* 🧭 Clean Admin Sub-Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {[
                { id: 'pending499k', label: `⏳ คิวรอส่ง API (${pending499kOrders.length})` },
                { id: 'history', label: `📊 ประวัติออเดอร์ & เติมเงิน` },
                { id: 'products', label: `📦 จัดการสินค้า (${products.length})` },
                { id: 'users', label: `👥 ผู้ใช้งาน (${adminUsers.length})` },
                { id: 'marketing', label: '🎁 โค้ด & Popup ประกาศ' },
                { id: 'keys', label: '🔑 เติมคีย์สินค้า' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setAdminTab(tab.id);
                    if (tab.id === 'pending499k') loadPending499kOrders();
                    if (tab.id === 'history') loadAdminHistory();
                  }}
                  className={`smooth-btn px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                    adminTab === tab.id
                      ? 'bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-700 text-white border border-yellow-300/30 shadow-[0_4px_16px_rgba(217,119,6,0.3)]'
                      : tab.id === 'pending499k' && pending499kOrders.length > 0
                        ? 'bg-red-500/15 text-red-300 border border-red-500/45 animate-pulse'
                        : 'glass-panel text-gray-300 hover:text-yellow-300 border border-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* ==================== TAB 0: คิวรอส่ง API (499K / XTRAXIA) ==================== */}
            {adminTab === 'pending499k' && (
              <div className="glass-panel p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-yellow-500/25 space-y-5 fade-in">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-white flex items-center gap-2">
                      ⏳ คิวออเดอร์ API รอเติมเงินจัดส่ง (499K / XTRAXIA)
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                      เติมเงินเข้าเว็บผู้ขายตามยอดสีทองด้านล่าง แล้วกดปุ่ม <b className="text-yellow-400">🚀 ส่งของอัตโนมัติ</b> ระบบจะดึงไอดี/คีย์ส่งให้ลูกค้าทันที
                    </p>
                  </div>
                  <button
                    onClick={loadPending499kOrders}
                    className="smooth-btn bg-white/5 hover:bg-yellow-500/15 border border-white/10 hover:border-yellow-500/40 text-gray-200 hover:text-yellow-300 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 w-fit"
                  >
                    <RefreshCw size={14} /> รีเฟรชคิว
                  </button>
                </div>

                {pending499kOrders.length === 0 ? (
                  <div className="text-center py-12 text-gray-400">
                    <CheckCircle size={40} className="mx-auto mb-3 text-emerald-400/70" />
                    <p className="font-bold text-white">ไม่มีออเดอร์ API ค้างส่งในขณะนี้</p>
                    <p className="text-xs text-gray-500 mt-1">เมื่อมีลูกค้าซื้อสินค้า API ตอนยอดเงินใน 499K หรือ XTRAXIA ไม่พอ รายการจะเด้งขึ้นมาที่นี่พร้อมยอดที่ต้องเติมทันที</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {pending499kOrders.map((ord) => {
                      const isX = Boolean(ord.isXtraxia || ord.status === 'pending_xtraxia' || ord.provider === 'XTRAXIA');
                      const providerName = isX ? 'XTRAXIA' : '499K';
                      return (
                      <div key={ord._id} className="bg-[#0b0a07] border border-yellow-500/30 rounded-2xl p-4 sm:p-5 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={`font-mono text-[11px] font-black px-2 py-0.5 rounded-md border ${isX ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/35' : 'bg-purple-500/15 text-purple-300 border-purple-500/35'}`}>
                                {providerName}
                              </span>
                              <span className="font-mono text-xs font-black px-2.5 py-0.5 rounded-md bg-yellow-500/15 text-yellow-400 border border-yellow-500/30">
                                #{ord.orderCode}
                              </span>
                              <h4 className="font-extrabold text-base sm:text-lg text-white">{ord.productName}</h4>
                            </div>
                            <p className="text-xs text-gray-400 mt-1">
                              ลูกค้า: <b className="text-white">{ord.buyerUsername}{ord.buyerTag ? `#${ord.buyerTag}` : ''}</b> • เวลา: {new Date(ord.createdAt).toLocaleString('th-TH')}
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div className="bg-black/50 border border-white/10 rounded-xl p-3">
                            <p className="text-[11px] text-gray-400">💵 ลูกค้าจ่ายแล้ว</p>
                            <p className="text-xl font-black text-white font-mono-num mt-0.5">฿{Number(ord.price || 0).toFixed(2)}</p>
                          </div>
                          <div className="bg-yellow-500/10 border border-yellow-500/40 rounded-xl p-3">
                            <p className="text-[11px] text-yellow-300 font-bold">
                              🏦 {isX ? 'ยอดซองที่ต้องเติมเข้า XTRAXIA' : `ยอดที่ต้องเติมเข้า ${providerName}`}
                            </p>
                            <p className="text-xl font-black text-yellow-400 font-mono-num mt-0.5">฿{Number(ord.topupNeeded || 0).toFixed(2)}</p>
                            {isX && Number(ord.topupFee || 0) > 0 && (
                              <p className="text-[10px] text-yellow-200/80 mt-0.5 font-mono-num">
                                รวมค่าธรรมเนียม 2.9% (~฿{Number(ord.topupFee).toFixed(2)}) • ต้นทุน ฿{Number(ord.baseCost ?? ord.costPrice ?? 0).toFixed(2)}
                              </p>
                            )}
                          </div>
                          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3">
                            <p className="text-[11px] text-emerald-300 font-bold">💰 กำไรสุทธิของคุณ</p>
                            <p className="text-xl font-black text-emerald-400 font-mono-num mt-0.5">+฿{Number(ord.expectedProfit || 0).toFixed(2)}</p>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                          <button
                            type="button"
                            disabled={fulfillingOrderId === ord._id}
                            onClick={() => handleFulfill499k(ord._id, ord.orderCode, isX)}
                            className="smooth-btn flex-1 py-3 px-5 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-700 hover:brightness-110 text-white border border-yellow-300/25 font-bold text-sm shadow-lg disabled:opacity-50"
                          >
                            {fulfillingOrderId === ord._id
                              ? `กำลังยิงส่งของจาก ${providerName}...`
                              : isX && ord.xtraxiaRef
                                ? '🔄 เช็กสถานะ & รับคีย์จาก XTRAXIA'
                                : `🚀 เติมเงิน ${providerName} แล้ว — กดส่งของอัตโนมัติ`}
                          </button>
                          <button
                            type="button"
                            disabled={fulfillingOrderId === ord._id}
                            onClick={() => handleRefund499k(ord._id, ord.orderCode, ord.price, isX)}
                            className="smooth-btn py-3 px-4 rounded-xl bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/30 font-bold text-xs sm:text-sm disabled:opacity-50"
                          >
                            ↩️ ยกเลิก &amp; คืนเงินลูกค้า
                          </button>
                        </div>
                      </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* ==================== TAB 0.5: ประวัติออเดอร์ & เติมเงินทั้งร้าน ==================== */}
            {adminTab === 'history' && (() => {
              const q = adminHistorySearch.trim().toLowerCase();
              const filteredOrders = adminAllOrders.filter((o) =>
                !q ||
                String(o.orderCode || '').toLowerCase().includes(q) ||
                String(o.productName || '').toLowerCase().includes(q) ||
                String(o.buyerUsername || '').toLowerCase().includes(q)
              );
              const filteredRefills = adminAllRefills.filter((r) =>
                !q ||
                String(r.username || '').toLowerCase().includes(q) ||
                String(r.amount || '').includes(q) ||
                String(r.status || '').toLowerCase().includes(q)
              );

              return (
                <div className="glass-panel p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-white/10 space-y-5 fade-in">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setAdminHistoryType('orders')}
                        className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                          adminHistoryType === 'orders'
                            ? 'bg-yellow-500/20 border-yellow-500/60 text-yellow-300'
                            : 'bg-black/40 border-white/10 text-gray-400 hover:text-white'
                        }`}
                      >
                        🛒 รายการสั่งซื้อทั้งหมด ({adminAllOrders.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setAdminHistoryType('refills')}
                        className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                          adminHistoryType === 'refills'
                            ? 'bg-emerald-500/20 border-emerald-500/60 text-emerald-300'
                            : 'bg-black/40 border-white/10 text-gray-400 hover:text-white'
                        }`}
                      >
                        💰 รายการเติมเงินทั้งหมด ({adminAllRefills.length})
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="relative flex-1 sm:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
                        <input
                          type="text"
                          value={adminHistorySearch}
                          onChange={(e) => setAdminHistorySearch(e.target.value)}
                          placeholder="ค้นหาชื่อผู้ใช้ / #SOC-... / สินค้า..."
                          className="w-full pl-9 pr-3 py-2 bg-[#0b0a07] border border-white/10 focus:border-yellow-500/50 rounded-xl text-xs text-white outline-none"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={loadAdminHistory}
                        className="smooth-btn bg-white/5 hover:bg-yellow-500/15 border border-white/10 text-gray-300 hover:text-yellow-300 p-2 rounded-xl"
                        title="รีเฟรชประวัติ"
                      >
                        <RefreshCw size={15} />
                      </button>
                    </div>
                  </div>

                  {adminHistoryType === 'orders' ? (
                    <div className="overflow-x-auto custom-scrollbar">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-white/10 text-gray-400 text-[11px] uppercase">
                            <th className="py-3 px-2.5">รหัสออเดอร์</th>
                            <th className="py-3 px-2.5">ลูกค้า</th>
                            <th className="py-3 px-2.5">สินค้า</th>
                            <th className="py-3 px-2.5 text-right">ราคา</th>
                            <th className="py-3 px-2.5 text-center">สถานะ</th>
                            <th className="py-3 px-2.5 text-right">เวลา</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.06]">
                          {filteredOrders.map((o) => (
                            <tr key={o._id} className="hover:bg-white/[0.02]">
                              <td className="py-3 px-2.5 font-mono text-yellow-400 font-bold whitespace-nowrap">
                                #{o.orderCode || String(o._id).slice(-6)}
                              </td>
                              <td className="py-3 px-2.5 text-white font-semibold whitespace-nowrap">
                                {o.buyerUsername}{o.buyerTag ? <span className="text-gray-500">#{o.buyerTag}</span> : ''}
                              </td>
                              <td className="py-3 px-2.5 text-gray-200 max-w-[240px] truncate" title={o.productName}>
                                {o.productName}
                              </td>
                              <td className="py-3 px-2.5 text-right font-mono-num font-black text-yellow-400 whitespace-nowrap">
                                ฿{Number(o.price || 0).toLocaleString()}
                              </td>
                              <td className="py-3 px-2.5 text-center whitespace-nowrap">
                                {o.status === 'pending_499k' ? (
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">⏳ รอส่ง 499K</span>
                                ) : o.status === 'pending_xtraxia' ? (
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">⏳ รอส่ง XTRAXIA</span>
                                ) : o.status === 'refunded' ? (
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-500/15 text-red-400 border border-red-500/30">↩️ คืนเงินแล้ว</span>
                                ) : (
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">✓ สำเร็จ</span>
                                )}
                              </td>
                              <td className="py-3 px-2.5 text-right text-gray-400 text-[11px] whitespace-nowrap eng-num">
                                {new Date(o.createdAt).toLocaleString('th-TH', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                              </td>
                            </tr>
                          ))}
                          {filteredOrders.length === 0 && (
                            <tr>
                              <td colSpan={6} className="py-8 text-center text-gray-500 text-xs">ไม่พบรายการสั่งซื้อ</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="overflow-x-auto custom-scrollbar">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-white/10 text-gray-400 text-[11px] uppercase">
                            <th className="py-3 px-2.5">ลูกค้า</th>
                            <th className="py-3 px-2.5 text-right">ยอดเติม</th>
                            <th className="py-3 px-2.5 text-center">สถานะ</th>
                            <th className="py-3 px-2.5 text-right">เวลา</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.06]">
                          {filteredRefills.map((r) => (
                            <tr key={r._id} className="hover:bg-white/[0.02]">
                              <td className="py-3 px-2.5 text-white font-semibold">
                                {r.username}{r.tag ? <span className="text-gray-500">#{r.tag}</span> : ''}
                              </td>
                              <td className="py-3 px-2.5 text-right font-mono-num font-black text-emerald-400">
                                +฿{Number(r.amount || 0).toFixed(2)}
                              </td>
                              <td className="py-3 px-2.5 text-center">
                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                                  r.status === 'verified'
                                    ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                                    : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                                }`}>
                                  {r.status === 'verified' ? '✓ ผ่านแล้ว' : r.status}
                                </span>
                              </td>
                              <td className="py-3 px-2.5 text-right text-gray-400 text-[11px] eng-num">
                                {new Date(r.date).toLocaleString('th-TH', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                              </td>
                            </tr>
                          ))}
                          {filteredRefills.length === 0 && (
                            <tr>
                              <td colSpan={4} className="py-8 text-center text-gray-500 text-xs">ไม่พบรายการเติมเงิน</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* ==================== TAB 1: จัดการสินค้า ==================== */}
            {adminTab === 'products' && (
              <div className="space-y-4 fade-in">
                {/* ⭐ ตั้งค่าสินค้ายอดฮิตหน้า Home (4 ช่อง เลือกเองได้อิสระ) */}
                <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-yellow-500/25">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-yellow-500/15 border border-yellow-500/35 flex items-center justify-center text-yellow-400 shrink-0">
                        <Flame size={18} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm sm:text-base font-bold text-white leading-tight">สินค้าแนะนำยอดนิยมหน้า Home</h3>
                        <p className="text-[11px] text-gray-400 mt-0.5">
                          {homeFeaturedIds.length > 0
                            ? `กำหนดเองอยู่ ${homeFeaturedIds.length} รายการ (เรียงตามลำดับที่เลือก)`
                            : 'แสดงสินค้าปักหมุดอัตโนมัติ (กดตั้งค่าเพื่อเลือกเองได้)'}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowHomeFeaturedManager(v => !v)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all shrink-0 ${
                        showHomeFeaturedManager
                          ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/45'
                          : 'bg-white/5 hover:bg-white/10 text-gray-200 border-white/15'
                      }`}
                    >
                      {showHomeFeaturedManager ? 'พับเก็บ' : 'เลือกสินค้าหน้า Home'}
                    </button>
                  </div>

                  {showHomeFeaturedManager && (
                    <div className="mt-4 pt-4 border-t border-white/10 space-y-4">
                      {/* Active Selected Slots */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-yellow-300">ลำดับสินค้าที่เลือกไว้ ({draftHomeFeaturedIds.length}/8 ช่อง • แนะนำ 4 ช่อง)</span>
                          {draftHomeFeaturedIds.length > 0 && (
                            <button
                              type="button"
                              onClick={() => setDraftHomeFeaturedIds([])}
                              className="text-[11px] text-gray-400 hover:text-red-300"
                            >
                              ล้างทั้งหมด
                            </button>
                          )}
                        </div>
                        {draftHomeFeaturedIds.length === 0 ? (
                          <div className="bg-[#0b0a07] border border-dashed border-white/15 rounded-xl p-4 text-center text-xs text-gray-400">
                            ยังไม่ได้เลือกสินค้าเอง — กดเลือกจากรายการด้านล่างเพื่อกำหนดหน้า Home (หากบันทึกว่างไว้ ระบบจะใช้สินค้าปักหมุดอัตโนมัติ)
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                            {draftHomeFeaturedIds.map((id, idx) => {
                              const p = products.find(item => String(item._id) === String(id));
                              if (!p) return null;
                              return (
                                <div key={id} className="bg-[#0b0a07] border border-yellow-500/35 rounded-xl p-2.5 flex items-center gap-2.5">
                                  <span className="w-5 h-5 rounded-full bg-yellow-500/20 border border-yellow-400/50 text-yellow-300 text-[10px] font-black flex items-center justify-center shrink-0">
                                    {idx + 1}
                                  </span>
                                  <img
                                    src={p.image || '/images/5.jpg'}
                                    alt={p.name}
                                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/5.jpg'; }}
                                    className="w-10 h-7 rounded object-cover border border-white/10 shrink-0"
                                  />
                                  <div className="flex-1 min-w-0">
                                    <p className="text-[11px] font-bold text-white truncate">{p.name}</p>
                                    <p className="text-[10px] text-gray-500 truncate">{p.category}</p>
                                  </div>
                                  <div className="flex items-center gap-1 shrink-0">
                                    {idx > 0 && (
                                      <button
                                        type="button"
                                        title="เลื่อนซ้าย"
                                        onClick={() => {
                                          const next = [...draftHomeFeaturedIds];
                                          [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                                          setDraftHomeFeaturedIds(next);
                                        }}
                                        className="w-5 h-5 rounded bg-white/5 hover:bg-white/15 text-gray-300 text-[10px]"
                                      >
                                        ‹
                                      </button>
                                    )}
                                    {idx < draftHomeFeaturedIds.length - 1 && (
                                      <button
                                        type="button"
                                        title="เลื่อนขวา"
                                        onClick={() => {
                                          const next = [...draftHomeFeaturedIds];
                                          [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
                                          setDraftHomeFeaturedIds(next);
                                        }}
                                        className="w-5 h-5 rounded bg-white/5 hover:bg-white/15 text-gray-300 text-[10px]"
                                      >
                                        ›
                                      </button>
                                    )}
                                    <button
                                      type="button"
                                      title="เอาออก"
                                      onClick={() => setDraftHomeFeaturedIds(draftHomeFeaturedIds.filter(x => String(x) !== String(id)))}
                                      className="w-5 h-5 rounded bg-red-500/15 hover:bg-red-500 text-red-400 hover:text-white text-[10px]"
                                    >
                                      ✕
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      {/* Search & Add Picker */}
                      <div className="space-y-2">
                        <div className="relative max-w-md">
                          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-yellow-400/75" />
                          <input
                            type="text"
                            placeholder="พิมพ์ค้นหาสินค้าที่ต้องการขึ้นหน้า Home..."
                            value={homeFeaturedSearch}
                            onChange={(e) => setHomeFeaturedSearch(e.target.value)}
                            className="w-full pl-9 pr-3 py-2 bg-[#0b0a07] border border-white/10 focus:border-yellow-500/60 rounded-xl text-white text-xs outline-none"
                          />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
                          {products
                            .filter(p => {
                              const q = homeFeaturedSearch.trim().toLowerCase();
                              if (!q) return true;
                              return (p.name || '').toLowerCase().includes(q) || (p.category || '').toLowerCase().includes(q);
                            })
                            .slice(0, 30)
                            .map((p) => {
                              const isSelected = draftHomeFeaturedIds.some(x => String(x) === String(p._id));
                              return (
                                <button
                                  key={p._id}
                                  type="button"
                                  disabled={!isSelected && draftHomeFeaturedIds.length >= 8}
                                  onClick={() => {
                                    if (isSelected) {
                                      setDraftHomeFeaturedIds(draftHomeFeaturedIds.filter(x => String(x) !== String(p._id)));
                                    } else {
                                      setDraftHomeFeaturedIds([...draftHomeFeaturedIds, String(p._id)]);
                                    }
                                  }}
                                  className={`p-2 rounded-xl border flex items-center gap-2 text-left transition-all disabled:opacity-40 ${
                                    isSelected
                                      ? 'bg-yellow-500/15 border-yellow-500/50 text-yellow-200'
                                      : 'bg-[#0b0a07] border-white/10 hover:border-yellow-500/35 text-gray-200'
                                  }`}
                                >
                                  <img
                                    src={p.image || '/images/5.jpg'}
                                    alt={p.name}
                                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/5.jpg'; }}
                                    className="w-9 h-6 rounded object-cover border border-white/10 shrink-0"
                                  />
                                  <div className="flex-1 min-w-0">
                                    <p className="text-[11px] font-bold truncate">{p.name}</p>
                                    <p className="text-[10px] text-gray-500 truncate">{p.category} • ฿{p.price}</p>
                                  </div>
                                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                                    isSelected ? 'bg-yellow-500 text-black' : 'bg-white/10 text-gray-300'
                                  }`}>
                                    {isSelected ? 'เลือกแล้ว' : '+ เพิ่ม'}
                                  </span>
                                </button>
                              );
                            })}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => handleSaveHomeFeatured(draftHomeFeaturedIds)}
                          className="btn-soc-primary px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold"
                        >
                          บันทึกสินค้ายอดฮิตหน้า Home
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSaveHomeFeatured([])}
                          className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-gray-300"
                        >
                          รีเซ็ตเป็นอัตโนมัติ
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="glass-panel p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-white/10 space-y-5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div className="relative flex-1 max-w-md">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400/80" />
                    <input
                      type="text"
                      placeholder="ค้นหาชื่อสินค้า หรือหมวดหมู่..."
                      value={adminProductSearch}
                      onChange={(e) => setAdminProductSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-[#0b0a07] border border-white/10 focus:border-yellow-500/60 rounded-full text-white text-xs sm:text-sm outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
                    {['ทั้งหมด', ...new Set(products.map(p => p.category || 'ทั่วไป'))].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setAdminProductCat(cat)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                          adminProductCat === cat
                            ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/45'
                            : 'bg-white/5 text-gray-400 border border-white/5 hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="overflow-x-auto max-h-[560px] overflow-y-auto custom-scrollbar">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-gray-400 text-xs uppercase tracking-wider">
                        <th className="pb-3 px-2 font-semibold">สินค้า</th>
                        <th className="pb-3 px-2 font-semibold">หมวดหมู่</th>
                        <th className="pb-3 px-2 font-semibold text-right">ราคา</th>
                        <th className="pb-3 px-2 font-semibold text-center">จัดการ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products
                        .filter(p => {
                          if (adminProductCat !== 'ทั้งหมด' && (p.category || 'ทั่วไป') !== adminProductCat) return false;
                          const q = adminProductSearch.toLowerCase();
                          return (p.name || '').toLowerCase().includes(q) || (p.category || '').toLowerCase().includes(q);
                        })
                        .map((p) => (
                          <tr key={p._id} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors">
                            <td className="py-3.5 px-2">
                              <div className="flex items-center gap-3 min-w-[200px]">
                                <img
                                  src={p.image || '/images/5.jpg'}
                                  alt=""
                                  onError={(e) => { e.target.src = '/images/5.jpg'; }}
                                  className="w-11 h-11 object-cover rounded-xl border border-white/10 shrink-0"
                                />
                                <div className="min-w-0">
                                  <div className="font-bold text-white text-sm truncate max-w-[240px]">{p.name}</div>
                                  <div className="flex items-center gap-2 mt-0.5">
                                    {p.badge && <span className="text-[10px] bg-yellow-500/15 text-yellow-300 px-2 py-0.5 rounded-full">{p.badge}</span>}
                                    {p.isCustomPrice && <span className="text-[10px] text-emerald-400">🔒 ล็อคราคา</span>}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-2 text-gray-400 text-xs whitespace-nowrap">{p.category}</td>
                            <td className="py-3.5 px-2 text-right whitespace-nowrap">
                              <span className="text-yellow-400 font-bold font-mono-num text-sm">฿{p.price}</span>
                            </td>
                            <td className="py-3.5 px-2 whitespace-nowrap">
                              <div className="flex items-center justify-center gap-1.5">
                                <button
                                  onClick={() => handleUpdatePrice(p._id, p.name, p.price)}
                                  className="smooth-btn bg-yellow-500/10 hover:bg-yellow-500 text-yellow-300 hover:text-black border border-yellow-500/25 px-2.5 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1"
                                  title="แก้ราคาเร็ว"
                                >
                                  ฿ ราคา
                                </button>
                                <button
                                  onClick={() => openEditProductModal(p)}
                                  className="smooth-btn bg-blue-500/10 hover:bg-blue-500 text-blue-300 hover:text-white border border-blue-500/25 px-2.5 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1"
                                  title="แก้ไขข้อมูลสินค้าทั้งหมด"
                                >
                                  <Edit size={13} /> แก้ไข
                                </button>
                                <button
                                  onClick={() => handleTogglePin(p._id, p.name)}
                                  className={`smooth-btn px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                                    p.isPinned
                                      ? 'bg-amber-500 text-white shadow'
                                      : 'bg-white/5 text-gray-400 border border-white/10 hover:text-white'
                                  }`}
                                  title="ปักหมุดเกมฮิต"
                                >
                                  {p.isPinned ? '⭐ ปักอยู่' : 'ปักหมุด'}
                                </button>
                                <button
                                  onClick={() => handleDeleteProduct(p._id, p.name)}
                                  className="smooth-btn bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/25 p-1.5 rounded-lg"
                                  title="ลบสินค้า"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
                </div>
              </div>
            )}

            {/* ==================== TAB 2: ผู้ใช้งาน ==================== */}
            {adminTab === 'users' && (
              <div className="glass-panel p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-white/10 space-y-5 fade-in">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2"><User size={18} className="text-yellow-400" /> จัดการผู้ใช้งาน • ยอดเงิน • รีเซ็ตรหัสผ่าน</h3>
                  <div className="relative w-full sm:w-72">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400/80" />
                    <input
                      type="text"
                      placeholder="ค้นหาชื่อ, Tag หรืออีเมล..."
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-[#0b0a07] border border-white/10 focus:border-yellow-500/60 rounded-full text-white text-xs sm:text-sm outline-none"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto max-h-[540px] overflow-y-auto custom-scrollbar">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-gray-400 text-xs uppercase tracking-wider">
                        <th className="pb-3 px-2 font-semibold">ชื่อผู้ใช้งาน (Tag)</th>
                        <th className="pb-3 px-2 font-semibold">อีเมล</th>
                        <th className="pb-3 px-2 font-semibold text-right">ยอดเงินคงเหลือ</th>
                        <th className="pb-3 px-2 font-semibold text-center">จัดการ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredAdminUsers.map((u) => (
                        <tr key={u._id} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors">
                          <td className="py-3.5 px-2 font-bold text-white whitespace-nowrap text-sm">
                            {u.username} <span className="text-gray-500 font-normal">#{u.tag || '0000'}</span>
                            {u.isAdmin && <span className="ml-2 text-[10px] bg-yellow-500/20 text-yellow-300 border border-yellow-500/35 px-2 py-0.5 rounded-full">Admin</span>}
                          </td>
                          <td className="py-3.5 px-2 text-gray-400 text-xs">{u.email}</td>
                          <td className="py-3.5 px-2 text-right text-yellow-400 font-bold font-mono-num text-sm whitespace-nowrap">฿{u.balance.toFixed(2)}</td>
                          <td className="py-3.5 px-2 whitespace-nowrap">
                            <div className="flex items-center justify-center gap-1.5">
                              <button
                                onClick={() => handleUpdateBalance(u._id, u.username, u.tag || '0000', u.balance, 'subtract')}
                                className="bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white p-2 rounded-lg transition-colors border border-red-500/20"
                                title="หักเงิน"
                              >
                                <Minus size={15} />
                              </button>
                              <button
                                onClick={() => handleUpdateBalance(u._id, u.username, u.tag || '0000', u.balance, 'add')}
                                className="bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-white p-2 rounded-lg transition-colors border border-emerald-500/20"
                                title="เพิ่มเงิน"
                              >
                                <Plus size={15} />
                              </button>
                              <button
                                onClick={() => handleAdminResetPassword(u._id, u.username, u.tag || '0000')}
                                className="bg-yellow-500/10 hover:bg-yellow-500 text-yellow-400 hover:text-black p-2 rounded-lg transition-colors border border-yellow-500/25"
                                title="รีเซ็ตรหัสผ่านลูกค้า"
                              >
                                <Key size={15} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {filteredAdminUsers.length === 0 && (
                        <tr><td colSpan="4" className="text-center py-8 text-gray-500 text-sm">ไม่พบรายชื่อผู้ใช้งานนี้</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ==================== TAB 3: โค้ดเติมเงิน & ประกาศ ==================== */}
            {adminTab === 'marketing' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 fade-in">
                {/* Left: Promo Code */}
                <div className="glass-panel p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-white/10">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-white">🎁 สร้างโค้ดเติมเงิน (Promo Code)</h3>
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    const codeVal = e.target.promoCode.value;
                    const bonus = e.target.bonusAmount.value;
                    const uses = e.target.maxUses.value;
                    const expiresAt = e.target.expiresAt.value;

                    try {
                      const res = await fetch(`${API_URL}/admin/promo-codes`, {
                        method: 'POST',
                        headers: {
                          'Content-Type': 'application/json',
                          'Authorization': `Bearer ${localStorage.getItem('token')}`
                        },
                        body: JSON.stringify({ code: codeVal, bonusAmount: bonus, maxUses: uses, expiresAt })
                      });
                      const data = await res.json();
                      if (res.ok) {
                        setLastCreatedPromo({
                          code: codeVal.trim().toUpperCase(),
                          bonusAmount: bonus,
                          maxUses: uses,
                          expiresAt
                        });
                        showNotification(`✓ ${data.message}`, 'success');
                        e.target.reset();
                      } else {
                        showNotification(data.message || 'สร้างโค้ดไม่สำเร็จ', 'error');
                      }
                    } catch (err) {
                      showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
                    }
                  }} className="space-y-3.5">
                    <input type="text" name="promoCode" placeholder="ชื่อโค้ด (เช่น FREE50)" className="w-full bg-[#0b0a07] border border-white/10 p-3 rounded-xl text-white uppercase text-sm outline-none focus:border-yellow-500" required />
                    <div className="grid grid-cols-2 gap-3">
                      <input type="number" name="bonusAmount" placeholder="โบนัส (บาท)" className="w-full bg-[#0b0a07] border border-white/10 p-3 rounded-xl text-white text-sm outline-none focus:border-yellow-500" required />
                      <input type="number" name="maxUses" placeholder="จำนวนครั้ง" defaultValue="100" className="w-full bg-[#0b0a07] border border-white/10 p-3 rounded-xl text-white text-sm outline-none focus:border-yellow-500" required />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">วันหมดอายุ (ไม่ใส่ = ไม่หมดอายุ)</label>
                      <input type="datetime-local" name="expiresAt" className="w-full bg-[#0b0a07] border border-white/10 p-3 rounded-xl text-white text-sm outline-none focus:border-yellow-500" />
                    </div>
                    <button type="submit" className="smooth-btn w-full py-3 bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-700 text-white font-bold text-sm rounded-xl shadow-lg">
                      ยืนยันการสร้างโค้ด
                    </button>
                  </form>
                  {lastCreatedPromo && (
                    <div className="mt-3 bg-[#0b0a07] border border-yellow-500/30 rounded-xl p-3 flex items-center justify-between gap-2">
                      <span className="text-xs text-gray-300 truncate">
                        พร้อมประกาศโค้ด <b className="text-yellow-400 font-mono">{lastCreatedPromo.code}</b> (฿{lastCreatedPromo.bonusAmount})
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const expText = lastCreatedPromo.expiresAt
                            ? new Date(lastCreatedPromo.expiresAt).toLocaleString('th-TH', { day: '2-digit', month: 'short', year: '2-digit', hour: '2-digit', minute: '2-digit' }) + ' น.'
                            : 'จนกว่าสิทธิ์จะหมด';
                          const text = [
                            `## 🎁 แจกโค้ดเครดิตฟรี — SOCIETY×SHOP 👑`,
                            ``,
                            `🎉 แจกเครดิตฟรีเข้ากระเป๋าเอาไว้ช้อปในเว็บได้เลยทันที!`,
                            ``,
                            `> 🎟️ **รหัสโค้ด:** \`${lastCreatedPromo.code}\``,
                            `> 💰 **รับฟรีทันที:** \`${lastCreatedPromo.bonusAmount} บาท\``,
                            `> 👥 **จำกัดสิทธิ์:** \`${lastCreatedPromo.maxUses}\` คนแรกเท่านั้น (1 คน / 1 สิทธิ์)`,
                            `> ⏰ **หมดเขต:** \`${expText}\``,
                            ``,
                            `📌 **วิธีรับเครดิตฟรี:**`,
                            `1. เข้าเว็บ 👉 https://www.societyxshop.in.th/`,
                            `2. ล็อกอิน → กดเมนู **เติมเงิน**`,
                            `3. กรอกโค้ดในช่อง **"แลกโค้ดโบนัส & โค้ดส่วนลด"** → กด **ใช้โค้ด** เงินเข้าทันที!`,
                            ``,
                            `🔥 **ใครไวได้ก่อน หมดแล้วหมดเลย!**`,
                            `@everyone`
                          ].join('\n');
                          navigator.clipboard.writeText(text);
                          showNotification(`✓ คัดลอกประกาศ Discord โค้ด ${lastCreatedPromo.code} แล้ว!`, 'success');
                        }}
                        className="smooth-btn bg-yellow-500/15 hover:bg-yellow-500/25 border border-yellow-500/40 text-yellow-300 px-3 py-1.5 rounded-lg text-xs font-bold shrink-0"
                      >
                        📋 Copy Prompt
                      </button>
                    </div>
                  )}
                </div>

                {/* Right: Announcements */}
                <div className="glass-panel p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-white/10">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-white">📢 จัดการประกาศหน้าเว็บ</h3>
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    const message = e.target.announceMessage.value;
                    try {
                      const res = await fetch(`${API_URL}/admin/announcements`, {
                        method: 'POST',
                        headers: {
                          'Content-Type': 'application/json',
                          'Authorization': `Bearer ${localStorage.getItem('token')}`
                        },
                        body: JSON.stringify({ message })
                      });
                      const data = await res.json();
                      if (res.ok) {
                        showNotification(`✓ ${data.message}`, 'success');
                        e.target.reset();
                        loadAnnouncements();
                      } else {
                        showNotification(data.message || 'สร้างประกาศไม่สำเร็จ', 'error');
                      }
                    } catch (err) {
                      showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
                    }
                  }} className="space-y-3 mb-5">
                    <textarea name="announceMessage" placeholder="พิมพ์ข้อความประกาศหน้าเว็บ..." className="w-full h-24 bg-[#0b0a07] border border-white/10 p-3.5 rounded-xl text-white text-sm outline-none focus:border-yellow-500" required></textarea>
                    <button type="submit" className="smooth-btn w-full py-3 bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-700 text-white font-bold text-sm rounded-xl shadow-lg">
                      โพสต์ประกาศหน้าเว็บ
                    </button>
                  </form>

                  <div className="space-y-2.5 max-h-56 overflow-y-auto custom-scrollbar">
                    {announcements.map((item) => (
                      <div key={item._id} className="bg-[#0b0a07] border border-white/10 p-3.5 rounded-xl flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-white font-medium text-xs sm:text-sm truncate">{item.message}</p>
                          <span className="text-[11px] text-gray-500">{new Date(item.createdAt).toLocaleString('th-TH')}</span>
                        </div>
                        <button
                          onClick={async () => {
                            if (!window.confirm('ต้องการลบประกาศนี้ใช่หรือไม่?')) return;
                            try {
                              const res = await fetch(`${API_URL}/admin/announcements/${item._id}`, {
                                method: 'DELETE',
                                headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
                              });
                              if (res.ok) {
                                showNotification('✓ ลบประกาศสำเร็จ', 'success');
                                loadAnnouncements();
                              } else {
                                showNotification('ลบประกาศไม่สำเร็จ', 'error');
                              }
                            } catch (err) {
                              showNotification('เกิดข้อผิดพลาด', 'error');
                            }
                          }}
                          className="bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold border border-red-500/20 shrink-0"
                        >
                          ลบ
                        </button>
                      </div>
                    ))}
                    {announcements.length === 0 && (
                      <p className="text-center py-4 text-gray-500 text-xs">ยังไม่มีประกาศในระบบ</p>
                    )}
                  </div>
                </div>

                {/* Bottom Full-Width: 🎟️ โค้ดส่วนลดสินค้า (ไม่รวม Steam Offline / ไอดีเช่า) */}
                <div className="lg:col-span-2 glass-panel p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-yellow-500/20">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">🎟️ สร้าง &amp; จัดการโค้ดส่วนลดสินค้า (Discount Coupon)</h3>
                      <p className="text-xs text-gray-400 mt-0.5">ใช้ได้กับสินค้าของร้านทุกชิ้น (ระบบบล็อก Steam Offline และ ไอดีเช่า อัตโนมัติ)</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        const f = e.target;
                        try {
                          const res = await fetch(`${API_URL}/admin/coupons`, {
                            method: 'POST',
                            headers: {
                              'Content-Type': 'application/json',
                              'Authorization': `Bearer ${localStorage.getItem('token')}`
                            },
                            body: JSON.stringify({
                              code: f.couponCode.value,
                              discountType: f.discountType.value,
                              discountValue: Number(f.discountValue.value),
                              minPurchase: Number(f.minPurchase.value) || 0,
                              maxUses: Number(f.maxUses.value) || 100,
                              expiresAt: f.expiresAt.value
                            })
                          });
                          const data = await res.json();
                          if (res.ok && data.success) {
                            showNotification(`✓ ${data.message}`, 'success');
                            f.reset();
                            loadAdminCoupons();
                          } else {
                            showNotification(data.message || 'สร้างโค้ดส่วนลดไม่สำเร็จ', 'error');
                          }
                        } catch (err) {
                          showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
                        }
                      }}
                      className="lg:col-span-5 space-y-3"
                    >
                      <div>
                        <label className="text-xs text-gray-400 block mb-1">ชื่อรหัสโค้ด (ลูกค้าเอาไปกรอก)</label>
                        <input type="text" name="couponCode" placeholder="เช่น SOC20, SALE10" className="w-full bg-[#0b0a07] border border-white/10 p-3 rounded-xl text-white uppercase text-sm outline-none focus:border-yellow-500" required />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs text-gray-400 block mb-1">รูปแบบการลด</label>
                          <select name="discountType" defaultValue="percent" className="w-full bg-[#0b0a07] border border-white/10 p-3 rounded-xl text-white text-sm outline-none focus:border-yellow-500">
                            <option value="percent">ลดเป็นเปอร์เซ็นต์ (%)</option>
                            <option value="fixed">ลดเป็นบาท (฿)</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-xs text-gray-400 block mb-1">มูลค่าที่ลด (% หรือ ฿)</label>
                          <input type="number" name="discountValue" placeholder="เช่น 10 หรือ 20" min="1" className="w-full bg-[#0b0a07] border border-white/10 p-3 rounded-xl text-white text-sm outline-none focus:border-yellow-500" required />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs text-gray-400 block mb-1">ยอดซื้อขั้นต่ำ (บาท) • 0 = ไม่มีขั้นต่ำ</label>
                          <input type="number" name="minPurchase" placeholder="0" defaultValue="0" min="0" className="w-full bg-[#0b0a07] border border-white/10 p-3 rounded-xl text-white text-sm outline-none focus:border-yellow-500" />
                        </div>
                        <div>
                          <label className="text-xs text-gray-400 block mb-1">จำนวนสิทธิ์ที่ใช้ได้ (คน)</label>
                          <input type="number" name="maxUses" placeholder="100" defaultValue="100" min="1" className="w-full bg-[#0b0a07] border border-white/10 p-3 rounded-xl text-white text-sm outline-none focus:border-yellow-500" required />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs text-gray-400 block mb-1">วันและเวลาหมดเขตส่วนลด (บังคับระบุเพื่อโชว์กระตุ้นลูกค้า)</label>
                        <input type="datetime-local" name="expiresAt" className="w-full bg-[#0b0a07] border border-white/10 p-3 rounded-xl text-white text-sm outline-none focus:border-yellow-500" required />
                      </div>
                      <button type="submit" className="smooth-btn w-full py-3 bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-700 text-white border border-yellow-300/25 font-bold text-sm rounded-xl shadow-lg">
                        + สร้างโค้ดส่วนลดสินค้า
                      </button>
                    </form>

                    <div className="lg:col-span-7 space-y-2.5 max-h-80 overflow-y-auto custom-scrollbar">
                      {adminCoupons.map((cp) => {
                        const isExpired = cp.expiresAt && new Date(cp.expiresAt) <= new Date();
                        return (
                          <div key={cp._id} className="bg-[#0b0a07] border border-white/10 p-3.5 rounded-xl flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-mono font-black text-yellow-400 text-sm">{cp.code}</span>
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-500/15 text-red-400 border border-red-500/30">
                                  {cp.discountType === 'percent' ? `ลด ${cp.discountValue}%` : `ลด ฿${cp.discountValue}`}
                                </span>
                                {isExpired && (
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-gray-600/30 text-gray-400">หมดอายุแล้ว</span>
                                )}
                              </div>
                              <p className="text-[11px] text-gray-400 mt-1 eng-num">
                                ใช้ไปแล้ว {cp.usedCount}/{cp.maxUses} สิทธิ์ • ขั้นต่ำ ฿{cp.minPurchase || 0} • หมดเขต {new Date(cp.expiresAt).toLocaleString('th-TH', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  const discText = cp.discountType === 'percent' ? `${cp.discountValue}%` : `${cp.discountValue} บาท`;
                                  const expText = new Date(cp.expiresAt).toLocaleString('th-TH', { day: '2-digit', month: 'short', year: '2-digit', hour: '2-digit', minute: '2-digit' }) + ' น.';
                                  const minLine = cp.minPurchase > 0 ? `\n> 🛒 **ซื้อขั้นต่ำ:** \`${cp.minPurchase} บาท\`` : '';
                                  const text = [
                                    `## 🎟️ แจกโค้ดส่วนลดพิเศษ — SOCIETY×SHOP 👑`,
                                    ``,
                                    `🔥 **ลดทันที \`${discText}\`** สำหรับสินค้าภายในร้านทุกชิ้น *(ยกเว้นหมวด Steam)*`,
                                    `กรอกโค้ดแล้วราคาหน้าร้านลดให้เห็นทันที!`,
                                    ``,
                                    `> 🎫 **รหัสโค้ด:** \`${cp.code}\``,
                                    `> 💸 **ส่วนลด:** ลดทันที \`${discText}\`${minLine}`,
                                    `> 👥 **จำนวนจำกัด:** เพียง \`${cp.maxUses}\` สิทธิ์แรกเท่านั้น!`,
                                    `> ⏰ **หมดเขต:** \`${expText}\``,
                                    ``,
                                    `📌 **วิธีใช้โค้ดง่ายๆ:**`,
                                    `1. เข้าเว็บ 👉 https://www.societyxshop.in.th/`,
                                    `2. ไปที่หน้า **เติมเงิน** → กรอกโค้ดในช่อง **"แลกโค้ดโบนัส & โค้ดส่วนลด"** *(หรือกรอกตอนกดซื้อสินค้าได้เลย)*`,
                                    `3. กดสั่งซื้อ รับสินค้าอัตโนมัติทันที 24 ชม.!`,
                                    ``,
                                    `⚡ **ช้าหมด อดลดนะครับ รีบใช้ก่อนหมดเวลา!**`,
                                    `@everyone`
                                  ].join('\n');
                                  navigator.clipboard.writeText(text);
                                  showNotification(`✓ คัดลอกประกาศ Discord โค้ด ${cp.code} แล้ว!`, 'success');
                                }}
                                className="bg-yellow-500/15 hover:bg-yellow-500/25 text-yellow-300 px-3 py-1.5 rounded-lg text-xs font-bold border border-yellow-500/35 shrink-0"
                              >
                                📋 Copy Prompt
                              </button>
                              <button
                                onClick={async () => {
                                  if (!window.confirm(`ต้องการลบโค้ด ${cp.code} ใช่หรือไม่?`)) return;
                                  try {
                                    const res = await fetch(`${API_URL}/admin/coupons/${cp._id}`, {
                                      method: 'DELETE',
                                      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
                                    });
                                    if (res.ok) {
                                      showNotification('✓ ลบโค้ดส่วนลดสำเร็จ', 'success');
                                      loadAdminCoupons();
                                    }
                                  } catch (err) {}
                                }}
                                className="bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold border border-red-500/20 shrink-0"
                              >
                                ลบ
                              </button>
                            </div>
                          </div>
                        );
                      })}
                      {adminCoupons.length === 0 && (
                        <p className="text-center py-8 text-gray-500 text-xs">ยังไม่มีโค้ดส่วนลดสินค้าในระบบ</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Bottom Full-Width: จัดการโปสเตอร์ต้อนรับหน้าแรก (รองรับหลายสไลด์) */}
                <div className="lg:col-span-2 glass-panel p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-yellow-500/20">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Sparkles size={18} className="text-yellow-400" />
                        จัดการโปสเตอร์ต้อนรับหน้าแรก (Multi-Slide)
                      </h3>
                      <p className="text-xs text-gray-400 mt-0.5">
                        แสดงทุกครั้งที่ลูกค้าเข้าเว็บ (รองรับหลายสไลด์ + ปุ่มปิด 1 ชม. เหมือนร้านใหญ่)
                      </p>
                    </div>
                    <label className="inline-flex items-center gap-2.5 bg-[#0b0a07] border border-white/10 px-3.5 py-2 rounded-xl cursor-pointer w-fit">
                      <input
                        type="checkbox"
                        checked={popupForm.enabled}
                        onChange={(e) => setPopupForm({ ...popupForm, enabled: e.target.checked })}
                        className="w-4 h-4 accent-yellow-500"
                      />
                      <span className={`text-xs font-bold ${popupForm.enabled ? 'text-emerald-400' : 'text-gray-400'}`}>
                        {popupForm.enabled ? 'เปิดแสดงโปสเตอร์อยู่' : 'ปิดการใช้งาน'}
                      </span>
                    </label>
                  </div>

                  {(() => {
                    const slides = Array.isArray(popupForm.slides) && popupForm.slides.length > 0
                      ? popupForm.slides
                      : [{ ...EMPTY_POPUP_SLIDE }];
                    const safeIdx = Math.min(editingPopupSlideIdx, slides.length - 1);
                    const curSlide = slides[safeIdx] || EMPTY_POPUP_SLIDE;
                    const updateCurSlide = (patch) => {
                      const next = slides.map((s, i) => (i === safeIdx ? { ...s, ...patch } : s));
                      setPopupForm({ ...popupForm, slides: next });
                    };
                    const isKnownTarget = (t) => (
                      t === 'shop' || t === 'refill' || t === 'landing' ||
                      categories.filter((c) => c !== 'ทั้งหมด').some((c) => `category:${c}` === t)
                    );

                    return (
                      <form
                        onSubmit={async (e) => {
                          e.preventDefault();
                          try {
                            const res = await fetch(`${API_URL}/admin/popup`, {
                              method: 'POST',
                              headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${localStorage.getItem('token')}`
                              },
                              body: JSON.stringify({ enabled: popupForm.enabled, slides })
                            });
                            const data = await res.json();
                            if (res.ok && data.success) {
                              const savedSlides = Array.isArray(data.popup?.slides) ? data.popup.slides : slides;
                              setSitePopup({ enabled: Boolean(data.popup?.enabled), slides: savedSlides });
                              showNotification(`✓ ${data.message}`, 'success');
                            } else {
                              showNotification(data.message || 'บันทึกโปสเตอร์ไม่สำเร็จ', 'error');
                            }
                          } catch (err) {
                            showNotification('เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
                          }
                        }}
                        className="space-y-4"
                      >
                        {/* Slide Selector Tabs */}
                        <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-white/10">
                          {slides.map((_, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setEditingPopupSlideIdx(idx)}
                              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                                safeIdx === idx
                                  ? 'btn-soc-pill-active'
                                  : 'bg-[#0b0a07] text-gray-400 hover:text-white border border-white/10'
                              }`}
                            >
                              โปสเตอร์ {idx + 1}
                            </button>
                          ))}
                          {slides.length < 10 && (
                            <button
                              type="button"
                              onClick={() => {
                                const next = [...slides, { ...EMPTY_POPUP_SLIDE }];
                                setPopupForm({ ...popupForm, slides: next });
                                setEditingPopupSlideIdx(next.length - 1);
                              }}
                              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white/5 hover:bg-white/10 border border-dashed border-yellow-500/40 text-yellow-300 flex items-center gap-1"
                            >
                              <Plus size={13} /> เพิ่มสไลด์
                            </button>
                          )}
                          {slides.length > 1 && (
                            <button
                              type="button"
                              onClick={() => {
                                const next = slides.filter((_, i) => i !== safeIdx);
                                setPopupForm({ ...popupForm, slides: next });
                                setEditingPopupSlideIdx(Math.max(0, safeIdx - 1));
                              }}
                              className="ml-auto px-3 py-1.5 rounded-xl text-xs font-bold bg-red-500/10 hover:bg-red-500/25 text-red-400 border border-red-500/25 flex items-center gap-1"
                            >
                              <Trash2 size={12} /> ลบสไลด์นี้
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                          {/* Left: Poster Image Upload & Preview */}
                          <div className="md:col-span-4 space-y-2.5">
                            <label className="text-xs text-gray-400 block">รูปโปสเตอร์ (แนะนำ 1:1 หรือ 4:5)</label>
                            {curSlide.imageUrl ? (
                              <ImagePositionPicker
                                src={curSlide.imageUrl}
                                posX={curSlide.imagePosX}
                                posY={curSlide.imagePosY}
                                zoom={curSlide.imageZoom}
                                aspectClass="aspect-square"
                                label="ลากรูปโปสเตอร์จัดมุม"
                                onChange={(patch) => updateCurSlide(patch)}
                              />
                            ) : (
                              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#0b0a07] border border-white/10 flex items-center justify-center">
                                <div className="text-center p-4 text-gray-500 text-xs space-y-1">
                                  <Download size={22} className="mx-auto text-yellow-400/60" />
                                  <p>ยังไม่ได้เลือกรูปโปสเตอร์</p>
                                </div>
                              </div>
                            )}
                            <label className="smooth-btn w-full py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-yellow-500/30 text-yellow-300 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer">
                              <PlusCircle size={14} /> อัปโหลดรูปจากเครื่อง
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={async (e) => {
                                  const file = e.target.files?.[0];
                                  if (!file) return;
                                  try {
                                    const dataUrl = await compressPosterImage(file);
                                    updateCurSlide({ imageUrl: dataUrl });
                                    showNotification('✓ อัปโหลดรูปโปสเตอร์พร้อมบันทึกแล้ว', 'success');
                                  } catch (err) {
                                    showNotification('อ่านไฟล์รูปไม่สำเร็จ', 'error');
                                  }
                                  e.target.value = '';
                                }}
                              />
                            </label>
                            <input
                              type="text"
                              value={curSlide.imageUrl?.startsWith('data:') ? '' : (curSlide.imageUrl || '')}
                              onChange={(e) => updateCurSlide({ imageUrl: e.target.value })}
                              placeholder="หรือวางลิงก์รูป https://..."
                              className="w-full bg-[#0b0a07] border border-white/10 p-2.5 rounded-xl text-white text-xs font-mono outline-none focus:border-yellow-500"
                            />
                          </div>

                          {/* Right: Text, Bullets, CTA, Target */}
                          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 content-start">
                            <div className="sm:col-span-2">
                              <label className="text-xs text-gray-400 block mb-1">หัวข้อโปสเตอร์</label>
                              <input
                                type="text"
                                value={curSlide.title}
                                onChange={(e) => updateCurSlide({ title: e.target.value })}
                                placeholder='เช่น โปรแกรมมาโคร External ครบจบในตัวเดียว!'
                                className="w-full bg-[#0b0a07] border border-white/10 p-3 rounded-xl text-white text-sm outline-none focus:border-yellow-500"
                              />
                            </div>
                            <div className="sm:col-span-2">
                              <label className="text-xs text-gray-400 block mb-1">จุดเด่น / รายละเอียด (ขึ้นบรรทัดใหม่เพื่อสร้างจุดเขียวแต่ละข้อ)</label>
                              <textarea
                                rows={3}
                                value={curSlide.message}
                                onChange={(e) => updateCurSlide({ message: e.target.value })}
                                placeholder={"รองรับ Windows 10 และ Windows 11 ทุกเวอร์ชัน\nส่งคีย์อัตโนมัติ 24 ชม. ใช้งานง่าย ย้ายเครื่องได้"}
                                className="w-full bg-[#0b0a07] border border-white/10 p-3 rounded-xl text-white text-sm outline-none focus:border-yellow-500"
                              ></textarea>
                            </div>
                            <div>
                              <label className="text-xs text-gray-400 block mb-1">ข้อความบนปุ่ม</label>
                              <input
                                type="text"
                                value={curSlide.ctaText}
                                onChange={(e) => updateCurSlide({ ctaText: e.target.value })}
                                placeholder="ดูหมวดหมู่"
                                className="w-full bg-[#0b0a07] border border-white/10 p-3 rounded-xl text-white text-sm outline-none focus:border-yellow-500"
                              />
                            </div>
                            <div>
                              <label className="text-xs text-gray-400 block mb-1">กดปุ่มแล้วพาไปหน้า / หมวดหมู่</label>
                              <select
                                value={isKnownTarget(curSlide.ctaTarget) ? curSlide.ctaTarget : 'custom_url'}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  updateCurSlide({ ctaTarget: val === 'custom_url' ? 'https://' : val });
                                }}
                                className="w-full bg-[#0b0a07] border border-white/10 p-3 rounded-xl text-white text-sm outline-none focus:border-yellow-500"
                              >
                                <option value="shop">หน้าร้านค้าทั้งหมด</option>
                                {categories.filter((c) => c !== 'ทั้งหมด').map((cat) => (
                                  <option key={cat} value={`category:${cat}`}>หมวดหมู่: {cat}</option>
                                ))}
                                <option value="refill">หน้าเติมเงิน / ใส่โค้ด</option>
                                <option value="custom_url">เปิดลิงก์ภายนอก (Discord / URL)</option>
                              </select>
                            </div>
                            {!isKnownTarget(curSlide.ctaTarget) && (
                              <div className="sm:col-span-2">
                                <label className="text-xs text-gray-400 block mb-1">ลิงก์ปลายทาง (URL)</label>
                                <input
                                  type="text"
                                  value={curSlide.ctaTarget}
                                  onChange={(e) => updateCurSlide({ ctaTarget: e.target.value })}
                                  placeholder="https://discord.gg/..."
                                  className="w-full bg-[#0b0a07] border border-white/10 p-3 rounded-xl text-white text-xs font-mono outline-none focus:border-yellow-500"
                                />
                              </div>
                            )}
                            <div className="sm:col-span-2">
                              <label className="text-xs text-gray-400 block mb-1">โค้ดส่วนลดในโปสเตอร์นี้ (ใส่หรือไม่ใส่ก็ได้)</label>
                              <input
                                type="text"
                                value={curSlide.couponCode}
                                onChange={(e) => updateCurSlide({ couponCode: e.target.value.toUpperCase() })}
                                placeholder="เช่น SOC20"
                                className="w-full bg-[#0b0a07] border border-white/10 p-3 rounded-xl text-white uppercase font-mono text-sm outline-none focus:border-yellow-500"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3 pt-2">
                          <button
                            type="submit"
                            className="btn-soc-primary flex-1 py-3 font-bold text-sm rounded-xl"
                          >
                            บันทึกโปสเตอร์ทั้งหมด ({slides.length} สไลด์)
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSitePopup({ enabled: popupForm.enabled, slides });
                              setPopupSlideIdx(safeIdx);
                              setShowSitePopup(true);
                            }}
                            className="smooth-btn px-5 py-3 bg-white/5 hover:bg-white/10 border border-white/15 text-gray-200 font-bold text-sm rounded-xl"
                          >
                            ดูตัวอย่างจริง
                          </button>
                        </div>
                      </form>
                    );
                  })()}
                </div>
              </div>
            )}

            {/* ==================== TAB 4: เติมคีย์สินค้า ==================== */}
            {adminTab === 'keys' && (
              <div className="glass-panel p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-white/10 max-w-2xl fade-in">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-white"><PlusCircle size={18} className="text-yellow-400" /> เติมคีย์สินค้า (Bulk Add)</h3>
                <div className="space-y-4">
                  <select
                    className="w-full bg-[#0b0a07] border border-white/10 p-3 rounded-xl text-white text-sm outline-none focus:border-yellow-500"
                    value={selectedAdminProduct}
                    onChange={(e) => setSelectedAdminProduct(e.target.value)}
                  >
                    {products.filter(p => p.name.includes('CMD')).map(p => (
                      <option key={p._id} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                  <textarea
                    placeholder="ก๊อปคีย์มาวางที่นี่ บรรทัดละ 1 คีย์..."
                    className="w-full h-44 bg-[#0b0a07] border border-white/10 p-4 rounded-xl text-white font-mono text-xs sm:text-sm outline-none focus:border-yellow-500"
                    value={bulkKeys}
                    onChange={(e) => setBulkKeys(e.target.value)}
                  ></textarea>
                  <button
                    onClick={async () => {
                      if (!bulkKeys.trim()) return showNotification('กรุณากรอกคีย์', 'warning');
                      setLoading(true);
                      try {
                        const res = await fetch(`${API_URL}/admin/add-keys`, {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` },
                          body: JSON.stringify({ productName: selectedAdminProduct, keysString: bulkKeys })
                        });
                        const data = await res.json();
                        if (res.ok) {
                          showNotification('✓ เพิ่มคีย์เข้าสต็อกสำเร็จ!', 'success');
                          setBulkKeys('');
                          loadProducts();
                          loadAdminData();
                        } else {
                          showNotification(`❌ ${data.message || 'เพิ่มคีย์ไม่สำเร็จ'}`, 'error');
                        }
                      } catch (err) {
                        showNotification('❌ เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ', 'error');
                      }
                      setLoading(false);
                    }}
                    disabled={loading}
                    className="smooth-btn w-full py-3.5 bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-700 text-white font-bold text-sm rounded-xl shadow-lg disabled:opacity-50"
                  >
                    {loading ? 'กำลังเพิ่มคีย์...' : 'บันทึกคีย์เข้าสู่ระบบ'}
                  </button>
                </div>
              </div>
            )}

          </div>
        )}
      </main>

      {/* 🌟 Footer (สไตล์ Gummyx.store + Discord Card) */}
      <footer className="border-t border-white/10 bg-[#050509] relative z-10 mt-12">
        <div className="max-w-[1320px] mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2">
              <span className="w-8 h-1 rounded-full bg-gradient-to-r from-yellow-400 to-amber-500"></span>
              <span className="text-[11px] font-bold uppercase tracking-widest text-yellow-400">CONTACT US</span>
            </div>
            <h3 className="text-lg sm:text-2xl md:text-3xl font-black text-white leading-tight">
              มีคำถามเพิ่มเติม?<br />
              <span className="brand-gradient-text">ติดต่อเราได้เลย</span>
            </h3>
            <p className="text-xs text-gray-400 max-w-sm">ทีมงาน SOCIETY×SHOP พร้อมดูแลและช่วยเหลือผ่าน Discord และช่องทางติดต่อตลอดเวลา</p>
          </div>

          <div className="w-full md:w-[300px] bg-[#0b0a07] border border-yellow-500/30 rounded-3xl p-5 space-y-4 shadow-[0_12px_40px_rgba(0,0,0,0.65)] relative overflow-hidden">
            {/* Subtle crosshair watermark top-right */}
            <svg viewBox="0 0 100 100" className="absolute -top-4 -right-4 w-28 h-28 text-yellow-500/10 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="50" cy="50" r="38" />
              <circle cx="50" cy="50" r="24" />
              <line x1="50" y1="2" x2="50" y2="98" />
              <line x1="2" y1="50" x2="98" y2="50" />
            </svg>

            <div className="relative z-10 space-y-2">
              <div className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-yellow-400/90 uppercase">
                <MessageSquare size={15} className="text-yellow-400" />
                <span>DISCORD</span>
              </div>
              <div className="flex items-baseline gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 shadow-[0_0_10px_rgba(245,197,66,0.9)] mb-1 shrink-0"></span>
                <span className="text-3xl font-black text-white font-mono-num leading-none">
                  {discordWidget?.presence_count ?? '1,000+'}
                </span>
                <span className="text-xs text-gray-400 font-medium">
                  {discordWidget ? 'Members Online' : 'สมาชิกทั้งหมด'}
                </span>
              </div>
            </div>

            {discordWidget?.members && discordWidget.members.length > 0 ? (
              <div className="relative z-10 space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">MEMBERS ONLINE</p>
                <div className="max-h-36 overflow-y-auto custom-scrollbar space-y-2 pr-1">
                  {discordWidget.members.slice(0, 12).map((m) => (
                    <div key={m.id} className="flex items-center gap-2.5">
                      <div className="relative shrink-0">
                        <img src={m.avatar_url} alt={m.username} className="w-7 h-7 rounded-full object-cover border border-yellow-500/20" />
                        <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-[#0b0a07] ${m.status === 'online' ? 'bg-emerald-400' : m.status === 'dnd' ? 'bg-rose-500' : 'bg-amber-400'}`}></span>
                      </div>
                      <span className="text-xs text-gray-200 font-medium truncate">{m.username}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="relative z-10 bg-white/[0.03] border border-white/5 rounded-xl px-3.5 py-2.5 text-[11px] text-gray-400">
                พูดคุย แจ้งปัญหา และติดตามอัปเดตข่าวสารกับทีมงานได้ตลอด 24 ชม.
              </div>
            )}

            <a
              href={STORE_LINKS.discord}
              target="_blank"
              rel="noreferrer"
              className="relative z-10 smooth-btn w-full py-3 rounded-xl bg-gradient-to-r from-yellow-300 via-yellow-500 to-amber-600 text-black font-black text-xs flex items-center justify-center gap-2 shadow-[0_6px_20px_rgba(212,175,55,0.3)]"
            >
              เข้าร่วม Discord
            </a>
          </div>
        </div>

        <div className="border-t border-white/5 bg-black/40">
          <div className="max-w-[1320px] mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
            <div className="flex items-center gap-3">
              <button onClick={() => setCurrentPage('landing')} className="hover:text-white transition-colors">หน้าหลัก</button>
              <span>•</span>
              <button onClick={() => setCurrentPage('shop')} className="hover:text-white transition-colors">ร้านค้า</button>
              <span>•</span>
              <button onClick={() => setShowTermsModal(true)} className="hover:text-white transition-colors">Terms of Service</button>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-yellow-400 font-bold">
                <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></span> ONLINE
              </span>
              <span>SOCIETY×SHOP ♥</span>
              <span>© 2026</span>
            </div>
          </div>
        </div>
      </footer>

      {/* 📱 Mobile Fixed Bottom Navigation */}
      <nav className="xl:hidden fixed bottom-0 inset-x-0 z-50 bg-[#0a0a10]/95 backdrop-blur-xl border-t border-white/10 px-1.5 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] flex items-center justify-around">
        <button onClick={() => setCurrentPage('landing')} className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-bold ${currentPage === 'landing' ? 'text-yellow-400 bg-yellow-500/10' : 'text-gray-400'}`}>
          <Home size={18} /> หน้าหลัก
        </button>
        <button onClick={() => setCurrentPage('shop')} className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-bold ${currentPage === 'shop' ? 'text-yellow-400 bg-yellow-500/10' : 'text-gray-400'}`}>
          <ShoppingBag size={18} /> ร้านค้า
        </button>
        <button onClick={() => { if (activeIsGuest) { setAuthMode('login'); setCurrentPage('auth'); } else { setCurrentPage('refill'); loadRefillHistory(); } }} className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-bold ${currentPage === 'refill' ? 'text-yellow-400 bg-yellow-500/10' : 'text-gray-400'}`}>
          <Wallet size={18} /> เติมเงิน
        </button>
        <button onClick={() => { if (activeIsGuest) { setAuthMode('login'); setCurrentPage('auth'); } else { setCurrentPage('orders'); loadOrders(); } }} className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-bold ${currentPage === 'orders' ? 'text-yellow-400 bg-yellow-500/10' : 'text-gray-400'}`}>
          <Clock size={18} /> ประวัติ
        </button>
        <button onClick={() => { if (activeIsGuest) { setCurrentPage('contact'); } else { setCurrentPage('profile'); } }} className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-bold ${(currentPage === 'profile' || currentPage === 'contact') ? 'text-yellow-400 bg-yellow-500/10' : 'text-gray-400'}`}>
          <User size={18} /> {activeIsGuest ? 'ติดต่อ' : 'บัญชี'}
        </button>
      </nav>

      {/* 🔥 Floating Bottom-Right HOTSALE Widget (สไตล์ Gummyx.store) */}
      {showHotsale && currentHotsale && currentPage === 'landing' && (
        <div className="hidden md:block fixed bottom-20 xl:bottom-5 right-5 z-40 w-[210px] bg-[#0c0c14]/95 backdrop-blur-xl border border-yellow-500/35 rounded-2xl p-3 shadow-[0_10px_35px_rgba(212,175,55,0.22)] fade-in">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black bg-gradient-to-r from-yellow-400 to-amber-500 text-black px-2.5 py-0.5 rounded-full">
              ♥ HOTSALE
            </span>
            <button onClick={() => setShowHotsale(false)} className="text-gray-400 hover:text-white text-xs p-0.5">
              <X size={14} />
            </button>
          </div>
          <div onClick={() => setCurrentPage('shop')} className="cursor-pointer group">
            <div className="relative h-28 rounded-xl overflow-hidden bg-black/40 mb-2 border border-white/10">
              <img src={currentHotsale.image || '/images/5.jpg'} alt={currentHotsale.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              <span className="absolute bottom-1.5 left-1.5 bg-black/80 text-[10px] text-white font-bold px-2 py-0.5 rounded-md">
                ขายแล้ว {currentHotsale.soldCount || 0} ชิ้น
              </span>
            </div>
            <p className="text-xs font-bold text-white truncate">{currentHotsale.name}</p>
            <p className="text-sm font-black text-yellow-400 font-mono-num">฿{currentHotsale.price.toFixed(2)}</p>
          </div>
          <div className="flex items-center justify-center gap-1 mt-2">
            {hotsalePool.map((_, i) => (
              <span key={i} className={`h-1 rounded-full transition-all ${(hotsaleIdx % hotsalePool.length) === i ? 'w-4 bg-yellow-400' : 'w-1.5 bg-white/20'}`}></span>
            ))}
          </div>
        </div>
      )}

      {/* 🪟 Modal: เพิ่มสินค้าใหม่ / แก้ไขข้อมูลสินค้าครบทุกช่อง (วางระดับ root เพื่อไม่ให้ติด transform ของ fade-in) */}
      {productModalMode && (
        <div
          onClick={() => setProductModalMode(null)}
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-[150] flex items-center justify-center p-3 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-panel border border-yellow-500/35 rounded-2xl sm:rounded-3xl p-5 sm:p-6 max-w-lg w-full max-h-[90vh] flex flex-col overflow-hidden shadow-[0_0_50px_rgba(212,175,55,0.18)]"
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10 shrink-0">
              <h3 className="text-lg sm:text-xl font-black text-white flex items-center gap-2">
                {productModalMode === 'edit' ? 'แก้ไขข้อมูลสินค้า' : 'เพิ่มสินค้าใหม่เข้าร้าน'}
              </h3>
              <button type="button" onClick={() => setProductModalMode(null)} className="text-gray-400 hover:text-white p-1">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveProductForm} className="space-y-3.5 text-xs sm:text-sm overflow-y-auto pr-1 flex-1 min-h-0">
              <div>
                <label className="text-gray-400 text-xs block mb-1">ชื่อสินค้า *</label>
                <input
                  type="text"
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  placeholder="เช่น APEX Macro (ทุกเมาส์)"
                  className="w-full bg-[#0b0a07] border border-white/10 focus:border-yellow-500 rounded-xl px-3.5 py-2.5 text-white outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-400 text-xs block mb-1">ราคา (บาท) *</label>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    placeholder="100"
                    className="w-full bg-[#0b0a07] border border-white/10 focus:border-yellow-500 rounded-xl px-3.5 py-2.5 text-white font-mono-num outline-none"
                    required
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-gray-400 text-xs">หมวดหมู่</label>
                    {isCreatingCategory && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsCreatingCategory(false);
                          const existingCats = [...new Set(products.map(p => (p.category || '').trim()).filter(Boolean))];
                          if (!existingCats.includes(productForm.category)) {
                            setProductForm({ ...productForm, category: existingCats[0] || 'ทั่วไป' });
                          }
                        }}
                        className="text-[10px] text-yellow-400 hover:text-yellow-300 font-bold"
                      >
                        ← เลือกหมวดหมู่เดิม
                      </button>
                    )}
                  </div>
                  {isCreatingCategory ? (
                    <input
                      type="text"
                      autoFocus
                      value={productForm.category}
                      onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                      placeholder="พิมพ์ชื่อหมวดหมู่ใหม่..."
                      className="w-full bg-[#0b0a07] border border-yellow-500/70 rounded-xl px-3.5 py-2.5 text-white outline-none"
                    />
                  ) : (
                    <select
                      value={productForm.category}
                      onChange={(e) => {
                        if (e.target.value === '__NEW_CAT__') {
                          setIsCreatingCategory(true);
                          setProductForm({ ...productForm, category: '' });
                        } else {
                          setProductForm({ ...productForm, category: e.target.value });
                        }
                      }}
                      className="w-full bg-[#0b0a07] border border-white/10 focus:border-yellow-500 rounded-xl px-3.5 py-2.5 text-white outline-none cursor-pointer"
                    >
                      {[...new Set([
                        ...products.map(p => (p.category || '').trim()).filter(Boolean),
                        ...(productForm.category && productForm.category.trim() ? [productForm.category.trim()] : [])
                      ])].map((cat) => (
                        <option key={cat} value={cat} className="bg-[#0d0d12] text-white">{cat}</option>
                      ))}
                      <option value="__NEW_CAT__" className="bg-[#0d0d12] text-yellow-400 font-bold">+ สร้างหมวดหมู่ใหม่...</option>
                    </select>
                  )}
                </div>
              </div>

              {productForm.isXtraxia && Array.isArray(productForm.xtraxiaVariants) && productForm.xtraxiaVariants.length > 0 && (
                <div className="bg-[#0b0a07] border border-cyan-500/30 rounded-xl p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-cyan-300 text-xs font-bold">ปรับราคาแต่ละแพ็กเกจ (XTRAXIA)</label>
                    <span className="text-[10px] text-gray-400">ล็อคราคาอัตโนมัติเมื่อบันทึก</span>
                  </div>
                  <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                    {productForm.xtraxiaVariants.map((v, idx) => (
                      <div key={v.id} className="flex items-center justify-between gap-2 bg-black/50 border border-white/10 rounded-lg px-2.5 py-1.5">
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white truncate">{v.label}</p>
                          <p className="text-[10px] text-gray-400 font-mono-num">ต้นทุน ฿{v.costPrice}</p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="text-xs text-gray-400">฿</span>
                          <input
                            type="number"
                            min="0"
                            step="any"
                            value={v.price}
                            onChange={(e) => {
                              const nextVars = productForm.xtraxiaVariants.map((item, i) =>
                                i === idx ? { ...item, price: e.target.value } : item
                              );
                              const activeNums = nextVars
                                .filter(item => item.available !== false)
                                .map(item => parseFloat(item.price))
                                .filter(n => !isNaN(n) && n >= 0);
                              const minPrice = activeNums.length > 0 ? String(Math.min(...activeNums)) : productForm.price;
                              setProductForm({ ...productForm, xtraxiaVariants: nextVars, price: minPrice });
                            }}
                            className="w-24 bg-[#121218] border border-white/15 focus:border-cyan-400 rounded-lg px-2.5 py-1 text-right text-yellow-400 font-bold font-mono-num text-xs outline-none"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-400 text-xs block mb-1">ป้ายกำกับ (Badge)</label>
                  <input
                    type="text"
                    value={productForm.badge}
                    onChange={(e) => setProductForm({ ...productForm, badge: e.target.value })}
                    placeholder="HOT / NEW / ถาวร"
                    className="w-full bg-[#0b0a07] border border-white/10 focus:border-yellow-500 rounded-xl px-3.5 py-2.5 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-xs block mb-1">รูปภาพสินค้า (อัปโหลดไฟล์ หรือใส่ลิงก์ URL)</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={productForm.image?.startsWith('data:') ? '' : (productForm.image || '')}
                      onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                      placeholder={productForm.image?.startsWith('data:') ? 'อัปโหลดรูปแล้ว (วางลิงก์เพื่อแทนที่)' : '/images/apex.jpg หรือ https://...'}
                      className="flex-1 min-w-0 bg-[#0b0a07] border border-white/10 focus:border-yellow-500 rounded-xl px-3 py-2.5 text-white font-mono text-xs outline-none"
                    />
                    <label className="smooth-btn shrink-0 px-3 py-2.5 rounded-xl bg-yellow-500/15 hover:bg-yellow-500/25 border border-yellow-500/40 text-yellow-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap">
                      <PlusCircle size={14} />
                      <span>อัปโหลด</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          try {
                            const dataUrl = await compressPosterImage(file);
                            setProductForm((prev) => ({ ...prev, image: dataUrl }));
                            showNotification('✓ อัปโหลดรูปสินค้าพร้อมบันทึกแล้ว (รูปถาวรไม่หาย)', 'success');
                          } catch (err) {
                            showNotification('อ่านไฟล์รูปไม่สำเร็จ', 'error');
                          }
                          e.target.value = '';
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>

              {productForm.image && (
                <ImagePositionPicker
                  src={productForm.image}
                  posX={productForm.imagePosX}
                  posY={productForm.imagePosY}
                  zoom={productForm.imageZoom}
                  aspectClass="aspect-[16/9]"
                  label="ลากรูปสินค้าจัดมุม (ตามสัดส่วนหน้าร้าน)"
                  onChange={(patch) => setProductForm({ ...productForm, ...patch })}
                />
              )}

              <div>
                <label className="text-gray-400 text-xs block mb-1">ลิงก์ดาวน์โหลดโปรแกรม (Download URL — แสดงปุ่มโหลดในหน้าประวัติคำสั่งซื้อ)</label>
                <input
                  type="text"
                  value={productForm.downloadUrl || ''}
                  onChange={(e) => setProductForm({ ...productForm, downloadUrl: e.target.value })}
                  placeholder="https://... (ใส่แล้วลูกค้าที่ซื้อไปแล้วก็จะเห็นปุ่มโหลดทันที)"
                  className="w-full bg-[#0b0a07] border border-white/10 focus:border-yellow-500 rounded-xl px-3.5 py-2.5 text-white font-mono text-xs outline-none"
                />
              </div>

              <div>
                <label className="text-gray-400 text-xs block mb-1">ลิงก์คลิปรีวิว YouTube (ใส่หรือไม่ใส่ก็ได้)</label>
                <input
                  type="text"
                  value={productForm.videoUrl || ''}
                  onChange={(e) => setProductForm({ ...productForm, videoUrl: e.target.value })}
                  placeholder="https://www.youtube.com/watch?v=... หรือ https://youtu.be/..."
                  className="w-full bg-[#0b0a07] border border-white/10 focus:border-yellow-500 rounded-xl px-3.5 py-2.5 text-white font-mono text-xs outline-none"
                />
                {extractYouTubeId(productForm.videoUrl) && (
                  <div className="mt-2 flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/25 p-2 rounded-xl">
                    <img
                      src={`https://img.youtube.com/vi/${extractYouTubeId(productForm.videoUrl)}/hqdefault.jpg`}
                      alt="YouTube preview"
                      className="w-16 h-10 object-cover rounded-lg border border-white/10 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-emerald-400">✓ ตรวจพบคลิป YouTube แล้ว</p>
                      <p className="text-[10px] text-gray-400 truncate">ลูกค้าจะกดสลับดูคลิปรีวิวในหน้ารายละเอียดสินค้าได้ทันที</p>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="text-gray-400 text-xs block mb-1">รายละเอียดสินค้า (ขึ้นบรรทัดใหม่เพื่อแบ่งเป็นข้อๆ)</label>
                <textarea
                  rows={3}
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  placeholder="คำอธิบายจุดเด่นหรือวิธีรับสินค้า..."
                  className="w-full bg-[#0b0a07] border border-white/10 focus:border-yellow-500 rounded-xl p-3 text-white text-xs sm:text-sm outline-none"
                ></textarea>
              </div>

              <label className="flex items-center gap-2.5 bg-[#0b0a07] border border-white/10 rounded-xl px-3.5 py-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={productForm.isPinned}
                  onChange={(e) => setProductForm({ ...productForm, isPinned: e.target.checked })}
                  className="w-4 h-4 accent-yellow-500"
                />
                <span className="text-xs text-gray-200 font-medium">ปักหมุดเป็นสินค้าแนะนำอันดับแรกหน้าร้าน</span>
              </label>

              <div className="flex gap-3 pt-2 pb-1">
                <button
                  type="button"
                  onClick={() => setProductModalMode(null)}
                  className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 font-bold text-sm"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-soc-primary flex-1 py-3 rounded-xl font-bold text-sm disabled:opacity-50"
                >
                  {loading ? 'กำลังบันทึก...' : (productModalMode === 'edit' ? 'บันทึกการแก้ไข' : 'เพิ่มสินค้าเลย')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 📅 หน้าต่าง Daily Login Rewards (เช็กอิน 7 วัน รับเครดิตฟรี — ธีม Black & Gold) */}
      {showCheckInModal && (() => {
        const rewardsList = (checkInStatus && Array.isArray(checkInStatus.rewards) && checkInStatus.rewards.length === 7)
          ? checkInStatus.rewards
          : DEFAULT_CHECKIN_REWARDS;
        const daysDone = !isGuest && checkInStatus ? Number(checkInStatus.checkInDays || 0) : 0;
        const cycleNum = !isGuest && checkInStatus ? Number(checkInStatus.checkInCycle || 1) : 1;
        const checkedToday = !isGuest && checkInStatus ? Boolean(checkInStatus.checkedInToday) : false;
        const nextDay = !isGuest && checkInStatus ? Number(checkInStatus.nextDay || 1) : 1;
        const pct = Math.min(100, Math.round((daysDone / 7) * 100));

        const dismissCheckIn = () => {
          try { sessionStorage.setItem('dismissedCheckInModal', '1'); } catch (e) {}
          setShowCheckInModal(false);
        };

        return (
          <div
            onClick={dismissCheckIn}
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-[125] flex items-center justify-center p-3 sm:p-4 fade-in overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-[#09090d] border border-yellow-500/40 rounded-2xl sm:rounded-3xl max-w-2xl w-full shadow-[0_0_70px_rgba(245,197,66,0.2)] overflow-hidden my-auto relative"
            >
              <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>

              {/* Header */}
              <div className="px-5 sm:px-6 py-4 border-b border-white/[0.08] flex items-center justify-between gap-3 bg-gradient-to-r from-yellow-500/[0.07] via-transparent to-amber-600/[0.05]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-yellow-500/15 border border-yellow-500/35 flex items-center justify-center text-yellow-400 shrink-0">
                    <Calendar size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-white tracking-wide">LOGIN REWARDS</h3>
                    <p className="text-[11px] sm:text-xs text-gray-400 mt-0.5">
                      เช็กอินสะสมวัน (ไม่ต้องต่อเนื่อง) • รับเครดิตฟรีรวม <b className="text-yellow-400">฿10</b> ทุกๆ 7 วัน
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={dismissCheckIn}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-gray-300 hover:text-white flex items-center justify-center shrink-0"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Body */}
              <div className="p-5 sm:p-6 space-y-5">
                {/* Tier & Progress */}
                <div className="bg-black/50 border border-yellow-500/20 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-yellow-400/20 via-amber-500/10 to-black border border-yellow-400/45 flex items-center justify-center text-yellow-400 shadow-[0_0_20px_rgba(245,197,66,0.2)]">
                        <Award size={22} />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-yellow-400">SOCIETY×SHOP MEMBER</span>
                        <h4 className="text-base sm:text-lg font-black text-white leading-tight">แพ็กเช็กอินฟรี 7 วัน</h4>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-gray-300 eng-num">
                      {isGuest ? 'สมัครสมาชิกเพื่อเริ่มสะสม' : `รับสะสมแล้ว ${daysDone}/7 วัน (รอบ ${cycleNum})`}
                    </span>
                  </div>

                  <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-600 shadow-[0_0_12px_rgba(245,197,66,0.5)] transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    ></div>
                  </div>
                </div>

                {/* 7-Day Reward Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                  {rewardsList.map((item) => {
                    const isClaimed = !isGuest && item.day <= daysDone;
                    const isTodayTarget = !isGuest && !checkedToday && item.day === nextDay;
                    const hasCredit = Number(item.reward) > 0;

                    return (
                      <div
                        key={item.day}
                        className={`rounded-2xl border p-3 text-center flex flex-col justify-between gap-2 transition-all relative ${
                          item.day === 7 ? 'col-span-2 sm:col-span-2' : ''
                        } ${
                          isTodayTarget
                            ? 'bg-gradient-to-b from-yellow-500/20 via-[#171307] to-black/70 border-yellow-400 shadow-[0_0_24px_rgba(245,197,66,0.28)]'
                            : isClaimed
                              ? 'bg-emerald-500/[0.08] border-emerald-500/35'
                              : hasCredit
                                ? 'bg-[#110f09] border-yellow-500/25'
                                : 'bg-black/45 border-white/10'
                        }`}
                      >
                        <div className={`text-[11px] font-extrabold rounded-lg py-0.5 ${
                          isTodayTarget
                            ? 'bg-yellow-400 text-black'
                            : isClaimed
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-white/5 text-gray-300'
                        }`}>
                          วันที่ {item.day}
                        </div>

                        <div className="py-1.5 flex flex-col items-center">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 border ${
                            isClaimed
                              ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-400'
                              : item.day === 7
                                ? 'bg-yellow-500/15 border-yellow-400/45 text-yellow-400'
                                : hasCredit
                                  ? 'bg-amber-500/15 border-amber-500/35 text-yellow-400'
                                  : isTodayTarget
                                    ? 'bg-yellow-500/15 border-yellow-400/40 text-yellow-300'
                                    : 'bg-white/[0.04] border-white/10 text-gray-400'
                          }`}>
                            {isClaimed ? (
                              <CheckCircle size={20} />
                            ) : item.day === 7 ? (
                              <Gift size={20} />
                            ) : hasCredit ? (
                              <Coins size={20} />
                            ) : (
                              <Calendar size={18} />
                            )}
                          </div>
                          <div className={`text-xs sm:text-sm font-black ${
                            hasCredit ? 'text-yellow-400' : 'text-gray-200'
                          }`}>
                            {item.label}
                          </div>
                        </div>

                        <div className={`text-[10px] font-bold ${
                          isClaimed
                            ? 'text-emerald-400'
                            : isTodayTarget
                              ? 'text-yellow-300'
                              : 'text-gray-500'
                        }`}>
                          {isClaimed ? (hasCredit ? 'รับแล้ว' : 'เช็กอินแล้ว') : isTodayTarget ? 'รอเช็กอินวันนี้' : 'ยังไม่ถึงวัน'}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Action Button */}
                {isGuest ? (
                  <button
                    type="button"
                    onClick={handleClaimCheckIn}
                    className="smooth-btn w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-700 hover:brightness-110 text-white border border-yellow-300/25 font-black text-sm sm:text-base shadow-[0_8px_28px_rgba(217,119,6,0.35)] flex items-center justify-center gap-2"
                  >
                    <Lock size={17} />
                    <span>สมัครสมาชิก / เข้าสู่ระบบเพื่อรับเครดิตฟรี</span>
                  </button>
                ) : checkedToday ? (
                  <button
                    type="button"
                    disabled
                    className="w-full py-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-bold text-sm cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <CheckCircle size={16} />
                    <span>เช็กอินวันนี้เรียบร้อยแล้ว • กลับมาเช็กอินใหม่พรุ่งนี้ (เวลาไทย)</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={claimingCheckIn}
                    onClick={handleClaimCheckIn}
                    className="smooth-btn w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-700 hover:brightness-110 text-white border border-yellow-300/25 font-black text-sm sm:text-base shadow-[0_8px_28px_rgba(217,119,6,0.35)] disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    <Calendar size={17} />
                    <span>{claimingCheckIn ? 'กำลังเช็กอิน...' : `เช็กอินวันนี้ (วันที่ ${nextDay}/7)`}</span>
                  </button>
                )}

                <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1">
                  <span>กดรับได้วันละ 1 ครั้ง (รีเซ็ต 00:00 น. เวลาไทย) • ดูวันสะสมได้ที่หน้าโปรไฟล์</span>
                  <button
                    type="button"
                    onClick={dismissCheckIn}
                    className="text-gray-400 hover:text-white font-bold px-2 py-1"
                  >
                    ไว้ทีหลัง
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* โปสเตอร์ต้อนรับหน้าแรก (Multi-Slide Carousel — ขึ้นทุกครั้งที่เข้าเว็บ / ปิด 1 ชม.) */}
      {showSitePopup && sitePopup && (() => {
        const slides = Array.isArray(sitePopup.slides) && sitePopup.slides.length > 0
          ? sitePopup.slides
          : (sitePopup.title || sitePopup.message || sitePopup.imageUrl ? [sitePopup] : []);
        if (slides.length === 0) return null;
        const safeIdx = ((popupSlideIdx % slides.length) + slides.length) % slides.length;
        const slide = slides[safeIdx];
        const bulletLines = String(slide.message || '')
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean);

        const handleSlideCta = () => {
          const target = slide.ctaTarget || slide.ctaPage || 'shop';
          setShowSitePopup(false);
          if (target.startsWith('http://') || target.startsWith('https://')) {
            window.open(target, '_blank', 'noopener,noreferrer');
          } else if (target.startsWith('category:')) {
            const cat = target.slice('category:'.length);
            setSelectedCategory(cat);
            setShopPage(1);
            setCurrentPage('shop');
          } else if (target === 'refill' && !isGuest) {
            setCurrentPage('refill');
            loadRefillHistory();
          } else {
            setCurrentPage(target === 'landing' ? 'landing' : 'shop');
          }
        };

        return (
          <div
            onClick={() => setShowSitePopup(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[135] flex items-center justify-center p-3 sm:p-4 fade-in"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-[#08080c] border border-white/15 rounded-2xl sm:rounded-3xl max-w-[400px] sm:max-w-[420px] w-full overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.85)] relative flex flex-col max-h-[92vh]"
            >
              {/* Top Poster Image + Circular Close Button */}
              <div className="p-2 pb-0 relative shrink-0">
                <button
                  type="button"
                  onClick={() => setShowSitePopup(false)}
                  aria-label="ปิดโปสเตอร์"
                  className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/75 hover:bg-black border border-white/40 text-white flex items-center justify-center transition-all"
                >
                  <X size={15} />
                </button>
                {slide.imageUrl ? (
                  <div className="w-full aspect-square max-h-[370px] rounded-xl sm:rounded-2xl overflow-hidden bg-black">
                    <img
                      src={slide.imageUrl}
                      alt={slide.title || 'Poster'}
                      className="w-full h-full object-cover"
                      style={getImageFrameStyle(slide)}
                    />
                  </div>
                ) : (
                  <div className="w-full h-24 rounded-xl bg-gradient-to-br from-yellow-500/15 via-[#101016] to-black border border-white/5 flex items-center justify-center">
                    <span className="text-lg font-black tracking-wider brand-gradient-text font-poppins">SOCIETY×SHOP</span>
                  </div>
                )}
              </div>

              {/* Middle Details + CTA */}
              <div className="px-4 sm:px-5 pt-3.5 pb-3 space-y-3 overflow-y-auto">
                {slide.title && (
                  <h3 className="text-base sm:text-[17px] font-extrabold text-white leading-snug">
                    {slide.title}
                  </h3>
                )}

                {bulletLines.length > 0 && (
                  <ul className="space-y-1.5">
                    {bulletLines.map((line, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-[13px] text-gray-200 leading-relaxed">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0 mt-1 shadow-[0_0_8px_rgba(52,211,153,0.45)]"></span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {slide.couponCode && (
                  <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-[10px] text-yellow-300/80 block">โค้ดส่วนลดพิเศษ</span>
                      <span className="font-mono font-black text-base text-yellow-400">{slide.couponCode}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(slide.couponCode);
                        showNotification(`✓ คัดลอกโค้ด ${slide.couponCode} แล้ว!`, 'success');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-yellow-500/20 hover:bg-yellow-500/30 border border-yellow-400/40 text-yellow-200 text-xs font-bold shrink-0"
                    >
                      คัดลอก
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleSlideCta}
                  className="btn-soc-primary w-full py-2.5 sm:py-3 rounded-full font-bold text-sm flex items-center justify-center gap-1.5"
                >
                  <span>{slide.ctaText || 'ดูหมวดหมู่'}</span>
                  <ArrowRight size={15} />
                </button>
              </div>

              {/* Bottom Bar: Carousel Dots/Arrows + Dismiss 1 Hr + Close */}
              <div className="px-4 py-3 border-t border-white/[0.07] bg-black/40 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2">
                  {slides.length > 1 ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setPopupSlideIdx((prev) => (prev - 1 + slides.length) % slides.length)}
                        className="w-7 h-7 rounded-full border border-white/15 hover:border-white/35 text-gray-300 hover:text-white flex items-center justify-center text-xs transition-colors"
                      >
                        ‹
                      </button>
                      <div className="flex items-center gap-1.5">
                        {slides.map((_, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setPopupSlideIdx(idx)}
                            aria-label={`สไลด์ ${idx + 1}`}
                            className={`h-1.5 rounded-full transition-all ${
                              idx === safeIdx ? 'w-5 bg-yellow-400' : 'w-1.5 bg-white/25 hover:bg-white/50'
                            }`}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setPopupSlideIdx((prev) => (prev + 1) % slides.length)}
                        className="w-7 h-7 rounded-full border border-white/15 hover:border-white/35 text-gray-300 hover:text-white flex items-center justify-center text-xs transition-colors"
                      >
                        ›
                      </button>
                    </>
                  ) : (
                    <span className="text-[11px] text-gray-500 font-medium">SOCIETY×SHOP</span>
                  )}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      try { localStorage.setItem('dismissedPopupUntil', String(Date.now() + 60 * 60 * 1000)); } catch (e) {}
                      setShowSitePopup(false);
                    }}
                    className="text-xs text-gray-400 hover:text-white transition-colors px-1"
                  >
                    ปิด 1 ชม.
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSitePopup(false)}
                    className="px-4 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/15 border border-white/15 text-xs font-bold text-white transition-colors"
                  >
                    ปิด
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* 🎬 หน้าต่างรายละเอียดสินค้า + สลับดูคลิปรีวิว YouTube (Black & Gold Luxury) */}
      {detailProduct && (() => {
        const ytId = extractYouTubeId(detailProduct.videoUrl);
        const disc = getCardDiscountPreview(detailProduct);
        const origPrice = Number(detailProduct.price || 0);
        const displayPrice = disc ? disc.finalPrice : origPrice;
        const rawDesc = String(detailProduct.description || 'สินค้าดิจิทัลพร้อมจัดส่งอัตโนมัติ 24 ชม.').trim();
        const descLines = rawDesc
          .split(/\r?\n/)
          .map((l) => l.replace(/^[•\-*]\s*/, '').trim())
          .filter(Boolean);
        const visibleDescLines = detailExpandedDesc ? descLines : descLines.slice(0, 4);
        const hiddenCount = Math.max(0, descLines.length - 4);
        const rentalSt = detailProduct.badge === 'ไอดีเช่า' ? rentalStatuses[detailProduct._id] : null;
        const planLabel = detailProduct.badge === 'ไอดีเช่า'
          ? 'เช่าออนไลน์ (เลือกจำนวนวัน)'
          : detailProduct.badge === 'STEAM OFFLINE'
            ? 'ซื้อขาด (Steam Offline)'
            : 'ถาวร / แพ็กเกจตามรายการ';

        return (
          <div
            onClick={() => setDetailProduct(null)}
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-[105] flex items-center justify-center p-3 sm:p-5 fade-in overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-[#09090d] border border-yellow-500/30 rounded-2xl sm:rounded-3xl max-w-5xl w-full shadow-[0_0_60px_rgba(212,175,55,0.16)] overflow-hidden my-auto max-h-[92vh] flex flex-col"
            >
              {/* Top Gold Hairline */}
              <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-yellow-500/70 to-transparent shrink-0"></div>

              {/* Breadcrumb + Back Header */}
              <div className="px-4 sm:px-6 py-3.5 border-b border-white/[0.08] flex items-center justify-between gap-3 shrink-0 bg-black/30">
                <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-gray-400 truncate">
                  <span>หน้าหลัก</span>
                  <span className="text-gray-600">/</span>
                  <span>หมวดหมู่สินค้า</span>
                  <span className="text-gray-600">/</span>
                  <span className="text-gray-300">{detailProduct.category}</span>
                  <span className="text-gray-600">/</span>
                  <span className="text-yellow-400 font-bold truncate">{detailProduct.name}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setDetailProduct(null)}
                  className="px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/10 border border-white/10 text-gray-200 hover:text-white text-xs font-bold shrink-0 transition-colors"
                >
                  ← ย้อนกลับ
                </button>
              </div>

              {/* Main 2-Column Content */}
              <div className="p-4 sm:p-6 lg:p-7 overflow-y-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left: Media Stage + Image/Video Switcher */}
                  <div className="lg:col-span-6 space-y-3.5">
                    <div className="relative rounded-2xl overflow-hidden bg-black/70 border border-white/10 aspect-[4/3] flex items-center justify-center">
                      {detailMediaTab === 'video' && ytId ? (
                        <div className="relative w-full h-full flex flex-col items-center justify-center p-3 sm:p-4">
                          <img
                            src={detailProduct.image || '/images/5.jpg'}
                            alt=""
                            className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-30 scale-110 pointer-events-none"
                          />
                          <div className="relative z-10 w-full aspect-video rounded-xl overflow-hidden border border-yellow-500/30 shadow-2xl bg-black">
                            <iframe
                              src={`https://www.youtube.com/embed/${ytId}?rel=0`}
                              title={`รีวิว ${detailProduct.name}`}
                              className="w-full h-full"
                              frameBorder="0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              allowFullScreen
                            ></iframe>
                          </div>
                          <a
                            href={`https://www.youtube.com/watch?v=${ytId}`}
                            target="_blank"
                            rel="noreferrer"
                            className="relative z-10 mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-red-600/20 hover:bg-red-600/35 border border-red-500/40 text-red-300 text-xs font-bold transition-colors"
                          >
                            <Video size={13} /> เปิดดูเต็มจอใน YouTube ↗
                          </a>
                        </div>
                      ) : (
                        <>
                          <img
                            src={detailProduct.image || '/images/5.jpg'}
                            alt={detailProduct.name}
                            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/5.jpg'; }}
                            className="w-full h-full object-cover"
                            style={getImageFrameStyle(detailProduct)}
                          />
                          {disc && (
                            <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-red-600/95 border border-red-300/40 text-white text-xs font-black shadow-lg eng-num">
                              ลด {disc.discountPercent}%
                            </span>
                          )}
                        </>
                      )}
                    </div>

                    {/* Media Switcher Tabs */}
                    <div className={`grid gap-3 ${ytId ? 'grid-cols-2' : 'grid-cols-1'}`}>
                      <button
                        type="button"
                        onClick={() => setDetailMediaTab('image')}
                        className={`flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all ${
                          detailMediaTab === 'image'
                            ? 'bg-yellow-500/10 border-yellow-400/80 shadow-[0_0_16px_rgba(245,197,66,0.18)]'
                            : 'bg-black/45 border-white/10 hover:border-yellow-500/40'
                        }`}
                      >
                        <img
                          src={detailProduct.image || '/images/5.jpg'}
                          alt="cover"
                          className="w-12 h-10 rounded-lg object-cover border border-white/10 shrink-0"
                          style={getImageFrameStyle(detailProduct)}
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white truncate">รูปภาพสินค้า</p>
                          <p className="text-[10px] text-gray-400 truncate">ภาพหน้าปกหลัก</p>
                        </div>
                      </button>

                      {ytId && (
                        <button
                          type="button"
                          onClick={() => setDetailMediaTab('video')}
                          className={`flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all ${
                            detailMediaTab === 'video'
                              ? 'bg-yellow-500/10 border-yellow-400/80 shadow-[0_0_16px_rgba(245,197,66,0.18)]'
                              : 'bg-black/45 border-white/10 hover:border-yellow-500/40'
                          }`}
                        >
                          <img
                            src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                            alt="video thumb"
                            className="w-12 h-10 rounded-lg object-cover border border-white/10 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-yellow-300 truncate flex items-center gap-1">▶ วิดีโอรีวิว</p>
                            <p className="text-[10px] text-gray-400 truncate">คลิกสลับดูคลิป</p>
                          </div>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Right: Product Info, Plan, Bullets, CTA */}
                  <div className="lg:col-span-6 bg-[#0d0d13] border border-white/[0.08] rounded-2xl p-5 sm:p-6 space-y-5">
                    {/* Category / Sold / Stock Header */}
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-yellow-400">
                        {detailProduct.category} • ขายไปแล้ว {detailProduct.soldCount || 0} ชิ้น
                      </span>
                      {detailProduct.badge === 'ไอดีเช่า' ? (
                        rentalSt ? (
                          <span className={`text-xs font-bold flex items-center gap-1.5 ${rentalSt.isRentedNow ? 'text-red-400' : 'text-emerald-400'}`}>
                            <span className={`w-2 h-2 rounded-full ${rentalSt.isRentedNow ? 'bg-red-500' : 'bg-emerald-400'}`}></span>
                            {rentalSt.isRentedNow ? `มีคนเช่าอยู่ (0/${rentalSt.totalAccounts})` : `พร้อมให้เช่า (${rentalSt.availableNowCount}/${rentalSt.totalAccounts})`}
                          </span>
                        ) : (
                          <span className="text-xs font-bold text-yellow-400">• กดสั่งซื้อดูตารางเช่า</span>
                        )
                      ) : detailProduct.stock === 'unlimited' ? (
                        <span className="text-xs font-bold text-emerald-400">• สต็อก ไม่จำกัด</span>
                      ) : detailProduct.stock > 0 ? (
                        <span className="text-xs font-bold text-emerald-400">
                          {(detailProduct.is499k || detailProduct.category === 'Steam Offline' || detailProduct.badge === 'STEAM OFFLINE')
                            ? '• พร้อมขาย'
                            : `• สต็อก ${detailProduct.stock} ชิ้น`}
                        </span>
                      ) : (
                        <span className="text-xs font-bold text-red-400">• สินค้าหมดชั่วคราว</span>
                      )}
                    </div>

                    {/* Title & Price */}
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">{detailProduct.name}</h2>
                      <div className="flex items-baseline gap-3 mt-2.5 flex-wrap">
                        <span className="text-3xl font-black text-yellow-400 font-mono-num">
                          ฿{displayPrice.toFixed(2)}
                        </span>
                        {disc && (
                          <span className="text-base text-gray-500 line-through font-mono-num">
                            ฿{origPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Plan Box */}
                    <div>
                      <p className="text-xs font-bold text-gray-400 mb-2">แพลน</p>
                      <div className="inline-flex items-center justify-between gap-6 min-w-[200px] bg-yellow-500/[0.08] border border-yellow-500/50 rounded-xl px-4 py-3">
                        <div>
                          <p className="text-xs font-bold text-white">{planLabel}</p>
                          <p className="text-sm font-black text-yellow-400 font-mono-num mt-0.5">฿{displayPrice.toFixed(2)}</p>
                        </div>
                        <span className="w-5 h-5 rounded-full bg-yellow-500 text-black flex items-center justify-center text-xs font-black shrink-0">✓</span>
                      </div>
                    </div>

                    {/* Description Bullets */}
                    <div className="pt-2 border-t border-white/[0.08]">
                      <div className="flex items-center justify-between mb-2.5">
                        <h4 className="text-sm font-bold text-white">รายละเอียดสินค้า</h4>
                        <span className="text-[11px] text-gray-400">ทั้งหมด ({descLines.length} ข้อ)</span>
                      </div>
                      <ul className="space-y-2">
                        {visibleDescLines.map((line, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-2 shrink-0"></span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                      {hiddenCount > 0 && (
                        <button
                          type="button"
                          onClick={() => setDetailExpandedDesc(!detailExpandedDesc)}
                          className="w-full mt-3 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-bold text-gray-300 transition-colors"
                        >
                          {detailExpandedDesc ? 'ย่อรายละเอียด ▲' : `ดูรายละเอียดเพิ่มเติม (เหลือ ${hiddenCount} ข้อ) ∨`}
                        </button>
                      )}
                    </div>

                    {/* Buy CTA */}
                    <button
                      type="button"
                      disabled={detailProduct.stock === 0}
                      onClick={() => {
                        const chosen = detailProduct;
                        setDetailProduct(null);
                        handleBuy(chosen);
                      }}
                      className={`smooth-btn w-full py-3.5 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all ${
                        detailProduct.stock === 0
                          ? 'bg-white/5 text-gray-500 border border-white/10 cursor-not-allowed'
                          : 'bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-700 hover:from-amber-400 hover:via-yellow-500 hover:to-amber-600 text-white border border-yellow-300/25 shadow-[0_8px_28px_rgba(212,175,55,0.32)]'
                      }`}
                    >
                      <ShoppingBag size={18} />
                      <span>
                        {detailProduct.stock === 0
                          ? 'สินค้าหมดชั่วคราว'
                          : detailProduct.badge === 'ไอดีเช่า'
                            ? 'ดูตารางเช่า & เช่าไอดีนี้'
                            : `สั่งซื้อสินค้า • ฿${displayPrice.toFixed(2)}`}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {showBuyModal && (() => {
        const isSteamExcluded = Boolean(
          showBuyModal.is499k ||
          showBuyModal.isXtraxia ||
          showBuyModal.badge === 'ไอดีเช่า' ||
          String(showBuyModal.badge || '').toUpperCase().includes('STEAM') ||
          String(showBuyModal.category || '').toUpperCase().includes('STEAM')
        );
        const xVariants = showBuyModal.isXtraxia && Array.isArray(showBuyModal.xtraxiaVariants)
          ? showBuyModal.xtraxiaVariants.filter(v => {
              const lbl = String(v?.label || '').replace(/\s+/g, '').toLowerCase();
              return !lbl.includes('50เครื่อง') && !lbl.includes('เอาไว้แจก');
            })
          : [];
        const origPrice = showBuyModal.isXtraxia && selectedXtraxiaVariant
          ? Number(selectedXtraxiaVariant.price || 0)
          : Number(showBuyModal.price || 0);
        const finalPay = appliedCoupon ? appliedCoupon.finalPrice : origPrice;
        const expiryText = appliedCoupon?.expiresAt
          ? new Date(appliedCoupon.expiresAt).toLocaleString('th-TH', { day: '2-digit', month: 'short', year: '2-digit', hour: '2-digit', minute: '2-digit' })
          : null;

        return (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-4 fade-in overflow-y-auto">
            <div className="bg-[#0a0a0f] border border-yellow-500/40 rounded-2xl sm:rounded-3xl p-5 sm:p-7 max-w-md w-full shadow-[0_0_50px_rgba(212,175,55,0.18)] relative overflow-hidden my-auto">
              <div className="h-[2px] absolute top-0 left-0 right-0 bg-gradient-to-r from-transparent via-yellow-500/70 to-transparent"></div>

              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">ยืนยันการสั่งซื้อ</h3>
                  <div className="w-12 h-1 bg-yellow-500 rounded-full mt-1.5"></div>
                </div>
                <button
                  onClick={() => { setShowBuyModal(null); setSelectedXtraxiaVariant(null); setAppliedCoupon(null); setCouponInput(''); setCouponError(''); }}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              {/* 🔥 กล่องเตือน Denuvo */}
              {showBuyModal.denuvo && (
                <div className="mb-4 bg-red-500/10 border border-red-500/30 p-3 rounded-xl fade-in">
                  <p className="text-red-400 text-xs font-bold flex items-center gap-1.5 mb-1">
                    <AlertCircle size={14} /> คำเตือน: เกมนี้มีระบบป้องกัน Denuvo
                  </p>
                  <p className="text-gray-400 text-[11px] leading-relaxed">
                    ตัวเกมจำกัดการเข้าใช้งานครั้งแรก 5 เครื่อง/วัน หากคิวเต็มอาจจะต้องรอ 1-3 วันในการเข้าเกมครั้งแรก
                  </p>
                </div>
              )}

              {/* 🔑 เลือกแพ็กเกจ / ระยะเวลา (สำหรับสินค้า XTRAXIA) */}
              {showBuyModal.isXtraxia && xVariants.length > 0 && (
                <div className="mb-4">
                  <p className="text-xs font-bold text-gray-300 mb-2">เลือกแพ็กเกจ / ระยะเวลา</p>
                  <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto scrollbar-hide pr-0.5">
                    {xVariants.map((v) => {
                      const isSoldOut = v.available === false || (v.stock !== null && v.stock !== undefined && v.stock <= 0);
                      const isSelected = selectedXtraxiaVariant && String(selectedXtraxiaVariant.id) === String(v.id);
                      return (
                        <button
                          key={v.id}
                          type="button"
                          disabled={isSoldOut}
                          onClick={() => setSelectedXtraxiaVariant(v)}
                          className={`text-left p-3 rounded-xl border transition-all ${
                            isSoldOut
                              ? 'bg-white/[0.02] border-white/5 text-gray-600 cursor-not-allowed opacity-50'
                              : isSelected
                                ? 'bg-yellow-500/15 border-yellow-400 text-white shadow-[0_0_16px_rgba(234,179,8,0.2)]'
                                : 'bg-black/50 border-white/10 hover:border-yellow-500/40 text-gray-200'
                          }`}
                        >
                          <div className="font-bold text-xs sm:text-sm truncate">{v.label}</div>
                          <div className="flex items-center justify-between mt-1 gap-1">
                            <span className={`font-black text-sm eng-num ${isSelected ? 'text-yellow-400' : 'text-amber-300'}`}>฿{v.price}</span>
                            <span className="text-[10px] text-gray-400">
                              {isSoldOut ? 'หมด' : v.stock === null || v.stock === undefined ? 'พร้อมขาย' : `เหลือ ${v.stock}`}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Product & Price Summary */}
              <div className="bg-black/50 border border-white/[0.08] rounded-2xl p-4 mb-4">
                <p className="text-xs text-gray-400 mb-1">สินค้าที่เลือก</p>
                <p className="text-base sm:text-lg font-extrabold text-white mb-3">{showBuyModal.name}</p>

                {appliedCoupon ? (
                  <div className="space-y-2 pt-2.5 border-t border-white/[0.08]">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-gray-500 line-through text-base font-bold eng-num">฿{origPrice}</span>
                        <span className="text-yellow-400 font-black text-3xl eng-num">฿{finalPay}</span>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-red-500/15 border border-red-500/35 text-red-400 text-xs font-black eng-num">
                        ลด -{appliedCoupon.discountPercent}% (ประหยัด ฿{appliedCoupon.discountAmount})
                      </span>
                    </div>
                    {expiryText && (
                      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl px-3 py-2 flex items-center gap-2 text-[11px] text-amber-300 font-bold">
                        <Clock size={13} className="shrink-0 text-amber-400" />
                        <span>โปรโมชั่นโค้ด {appliedCoupon.code} หมดเขต {expiryText} น. รีบใช้ก่อนหมดสิทธิ์!</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-baseline justify-between pt-2.5 border-t border-white/[0.08]">
                    <span className="text-xs text-gray-400">ยอดชำระสุทธิ</span>
                    <span className="text-yellow-400 font-black text-2xl sm:text-3xl eng-num">฿{origPrice}</span>
                  </div>
                )}
              </div>

              {/* 🎟️ ช่องกรอกโค้ดส่วนลด (เฉพาะสินค้าของร้าน ไม่รวม Steam Offline / ไอดีเช่า) */}
              {!isSteamExcluded && (
                <div className="mb-5">
                  <label className="block text-xs font-bold text-gray-300 mb-1.5">🎟️ มีโค้ดส่วนลดสินค้าไหม?</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      placeholder="กรอกโค้ดส่วนลด (เช่น SAVE20)"
                      disabled={Boolean(appliedCoupon)}
                      className="flex-1 px-3.5 py-2.5 bg-black/60 border border-white/15 focus:border-yellow-500 rounded-xl text-white text-sm uppercase outline-none disabled:opacity-60"
                    />
                    {appliedCoupon ? (
                      <button
                        type="button"
                        onClick={() => {
                          setAppliedCoupon(null);
                          setCouponInput('');
                          setCouponError('');
                          setSavedCoupon(null);
                          try { localStorage.removeItem('savedDiscountCoupon'); } catch (e) {}
                        }}
                        className="px-3.5 py-2.5 rounded-xl bg-red-500/15 border border-red-500/35 text-red-400 hover:bg-red-500 hover:text-white text-xs font-bold transition-colors shrink-0"
                      >
                        ยกเลิกโค้ด
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleApplyCoupon(showBuyModal)}
                        disabled={validatingCoupon}
                        className="smooth-btn px-4 py-2.5 rounded-xl bg-yellow-500/15 hover:bg-yellow-500/25 border border-yellow-500/40 text-yellow-300 font-bold text-xs shrink-0 disabled:opacity-50"
                      >
                        {validatingCoupon ? 'กำลังเช็ก...' : 'ใช้โค้ด'}
                      </button>
                    )}
                  </div>
                  {couponError && (
                    <p className="text-red-400 text-[11px] font-medium mt-1.5">{couponError}</p>
                  )}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => { setShowBuyModal(null); setAppliedCoupon(null); setCouponInput(''); setCouponError(''); }}
                  className="smooth-btn flex-1 py-3 bg-white/5 border border-white/10 text-gray-300 font-bold text-sm rounded-xl hover:text-white"
                >
                  ยกเลิก
                </button>
                <button
                  onClick={confirmPurchase}
                  className="smooth-btn flex-1 py-3 bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-700 hover:from-amber-400 hover:via-yellow-500 hover:to-amber-600 text-white border border-yellow-300/25 font-bold text-sm rounded-xl shadow-[0_6px_22px_rgba(212,175,55,0.28)]"
                >
                  ยืนยันซื้อ (฿{finalPay})
                </button>
              </div>
            </div>
          </div>
        );
      })()}

{/* 🔥 หน้าต่างเช่าไอดีพร้อมตารางเช่า 30 วัน & สถานะคิวว่างแบบเรียลไทม์ */}
      {showRentalModal && (() => {
        const activeAccount = selectedRentalAccount || rentalAccounts[0] || null;
        const busySlots = activeAccount?.busy || [];
        const chosenStart = rentalStartInput ? new Date(rentalStartInput) : getNowHalfHourSlot();
        const chosenStartMs = !isNaN(chosenStart.getTime()) ? chosenStart.getTime() : getNowHalfHourSlot().getTime();
        const chosenEndMs = selectedRate ? chosenStartMs + selectedRate.days * 24 * 60 * 60 * 1000 : chosenStartMs;
        const hasOverlap = selectedRate
          ? busySlots.some((b) => new Date(b.start).getTime() < chosenEndMs && new Date(b.end).getTime() > chosenStartMs)
          : false;
        const minInput = formatLocalDateTimeInput(getNowHalfHourSlot());
        const maxDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
        const maxInput = formatLocalDateTimeInput(maxDate);
        const endsAtText = activeAccount?.currentRentalEndsAt
          ? new Date(activeAccount.currentRentalEndsAt).toLocaleString('th-TH', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
          : null;

        return (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-3 sm:p-4 fade-in overflow-y-auto">
            <div className="bg-[#0a0a0f] border border-yellow-500/35 rounded-2xl sm:rounded-3xl max-w-2xl w-full shadow-[0_0_50px_rgba(212,175,55,0.18)] overflow-hidden my-auto max-h-[92vh] flex flex-col">
              {/* Top Gold Hairline */}
              <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-yellow-500/70 to-transparent shrink-0"></div>

              {/* Modal Header */}
              <div className="px-4 sm:px-6 py-4 border-b border-white/[0.08] flex items-center justify-between gap-3 shrink-0">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-lg sm:text-xl font-black text-white">
                      รายละเอียด{activeAccount ? activeAccount.label : 'บัญชีเช่า'}
                    </h3>
                    {rentalSummary && (
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                        rentalSummary.availableNowCount > 0
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : 'bg-red-500/10 text-red-400 border-red-500/30'
                      }`}>
                        {rentalSummary.availableNowCount > 0
                          ? `ว่างตอนนี้ ${rentalSummary.availableNowCount}/${rentalSummary.totalAccounts} บัญชี`
                          : `กำลังถูกเช่าอยู่ทั้งหมด (${rentalSummary.totalAccounts}/${rentalSummary.totalAccounts})`}
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 text-xs sm:text-sm truncate mt-0.5">
                    เกม: <span className="text-yellow-400 font-bold">{showRentalModal.name}</span>
                  </p>
                </div>
                <button
                  onClick={() => setShowRentalModal(null)}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors shrink-0"
                  aria-label="ปิดหน้าต่าง"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="p-4 sm:p-6 space-y-4 overflow-y-auto">
                {/* Account Switcher (when multiple accounts exist) */}
                {rentalAccounts.length > 1 && (
                  <div>
                    <p className="text-xs font-bold text-gray-400 mb-2">เลือกบัญชีที่ต้องการเช็กคิว ({rentalAccounts.length} บัญชี)</p>
                    <div className="flex flex-wrap gap-2">
                      {rentalAccounts.map((acc) => {
                        const isSelected = activeAccount && String(activeAccount.accountId) === String(acc.accountId);
                        return (
                          <button
                            key={acc.accountId}
                            type="button"
                            onClick={() => {
                              setSelectedRentalAccount(acc);
                              if (acc.rates && acc.rates.length > 0) {
                                setRentalRates(acc.rates);
                                const keepDays = selectedRate && acc.rates.find((r) => r.days === selectedRate.days);
                                setSelectedRate(keepDays || acc.rates[0]);
                              }
                            }}
                            className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-2 ${
                              isSelected
                                ? 'bg-yellow-500/15 border-yellow-500 text-white shadow-md'
                                : 'bg-black/40 border-white/10 text-gray-300 hover:border-yellow-500/40'
                            }`}
                          >
                            <span className={`w-2 h-2 rounded-full ${acc.isRentedNow ? 'bg-red-500' : 'bg-emerald-400 animate-pulse'}`}></span>
                            <span>{acc.label}</span>
                            <span className={`text-[10px] ${acc.isRentedNow ? 'text-red-400' : 'text-emerald-400'}`}>
                              {acc.isRentedNow ? 'มีคนเช่าอยู่' : 'พร้อมให้เช่า'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Live Rental Status Banner */}
                {activeAccount && (
                  activeAccount.isRentedNow ? (
                    <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3.5 flex items-start gap-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500 mt-1.5 shrink-0 animate-pulse"></span>
                      <div className="text-xs sm:text-sm">
                        <p className="text-red-400 font-bold">บัญชีนี้กำลังมีคนเช่าอยู่ในขณะนี้</p>
                        <p className="text-gray-300 text-xs mt-0.5">
                          {endsAtText
                            ? `คาดว่าจะว่างอีกครั้งประมาณ ${endsAtText} น. (คุณสามารถเลือกวัน-เวลาจองคิวล่วงหน้าด้านล่างได้)`
                            : 'คุณสามารถตรวจสอบแถบสีแดงในตาราง 30 วัน แล้วเลือกเวลาจองคิวล่วงหน้าได้'}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3.5 flex items-center gap-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0 animate-pulse"></span>
                      <div className="text-xs sm:text-sm">
                        <p className="text-emerald-400 font-bold">พร้อมให้เช่าตอนนี้ — ไม่มีคนใช้งานอยู่</p>
                        <p className="text-gray-400 text-xs mt-0.5">สามารถกดเช่าและรับไอดีเข้าเล่นได้ทันที หรือจองล่วงหน้าได้สูงสุด 7 วัน</p>
                      </div>
                    </div>
                  )
                )}

                {/* 30-Day Rental Schedule */}
                <RentalScheduleTimeline
                  busySlots={busySlots}
                  selectedStartMs={chosenStartMs}
                  selectedEndMs={chosenEndMs}
                />

                {/* Start Date & Time Picker */}
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-white mb-2">เลือกวันและเวลาเริ่มเช่า</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="datetime-local"
                      value={rentalStartInput}
                      min={minInput}
                      max={maxInput}
                      step={1800}
                      onChange={(e) => setRentalStartInput(snapDateTimeLocalHalfHour(e.target.value))}
                      className="w-full px-3.5 py-2.5 bg-black/60 border border-white/15 focus:border-yellow-500 rounded-xl text-white text-sm outline-none eng-num"
                    />
                    <button
                      type="button"
                      onClick={() => setRentalStartInput(formatLocalDateTimeInput(getNowHalfHourSlot()))}
                      className="smooth-btn w-full py-2.5 px-4 bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-700 hover:from-amber-400 hover:via-yellow-500 hover:to-amber-600 text-white border border-yellow-300/25 font-bold text-sm rounded-xl shadow-md"
                    >
                      เลือกเวลาตอนนี้
                    </button>
                  </div>
                  <p className="text-[11px] text-gray-400 mt-1.5">
                    เช่าเป็นช่วงครึ่งชั่วโมง (XX:00 / XX:30) จองล่วงหน้าได้ไม่เกิน 7 วัน และระบบเว้น 30 นาทีระหว่างคิวเพื่อเตรียมไอดี
                  </p>
                </div>

                {/* Overlap Warning */}
                {hasOverlap && (
                  <div className="bg-amber-500/10 border border-amber-500/35 rounded-xl p-3 flex items-center gap-2.5 text-amber-300 text-xs font-bold">
                    <AlertCircle size={16} className="shrink-0 text-amber-400" />
                    <span>เวลาที่เลือกซ้อนทับกับคิวที่มีคนเช่าแล้ว กรุณาเปลี่ยนเวลาเริ่มเช่า หรือสลับไปบัญชีอื่น</span>
                  </div>
                )}

                {/* Rental Rate Cards */}
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-white mb-2">ราคาค่าเช่า</label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {rentalRates.map((rate, idx) => {
                      const isActive = selectedRate && selectedRate.days === rate.days;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSelectedRate(rate)}
                          className={`p-3 sm:p-3.5 rounded-xl border text-center transition-all ${
                            isActive
                              ? 'bg-yellow-500/15 border-yellow-400 shadow-[0_0_16px_rgba(245,197,66,0.2)]'
                              : 'bg-black/50 border-white/10 hover:border-yellow-500/40'
                          }`}
                        >
                          <div className="text-xs sm:text-sm font-bold text-gray-200">{rate.days} วัน</div>
                          <div className="text-base sm:text-lg font-black text-yellow-400 eng-num mt-0.5">฿{rate.price}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Sticky Footer */}
              <div className="px-4 sm:px-6 py-4 border-t border-white/[0.08] bg-black/50 flex gap-3 shrink-0">
                <button
                  onClick={() => setShowRentalModal(null)}
                  className="smooth-btn px-5 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 font-bold text-sm rounded-xl hover:text-white"
                >
                  ยกเลิก
                </button>
                <button
                  onClick={confirmRentalPurchase}
                  disabled={loading || hasOverlap || !selectedRate}
                  className="smooth-btn flex-1 py-3 bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-700 hover:from-amber-400 hover:via-yellow-500 hover:to-amber-600 text-white border border-yellow-300/25 font-bold text-sm sm:text-base rounded-xl shadow-[0_6px_24px_rgba(212,175,55,0.28)] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {loading
                    ? 'กำลังดำเนินการ...'
                    : hasOverlap
                      ? 'ช่วงเวลานี้ไม่ว่าง (ซ้อนทับคิว)'
                      : selectedRate
                        ? `เช่าไอดี (${selectedRate.days} วัน • ฿${selectedRate.price})`
                        : 'เช่าไอดี'}
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {notification && (
        <div className="fixed bottom-20 lg:bottom-6 left-3 right-3 sm:left-auto sm:right-6 z-[110] flex items-center gap-3 px-4 sm:px-6 py-3 sm:py-4 rounded-xl text-sm font-bold glass-panel fade-in border border-white/10 shadow-2xl">
          {notification.type === 'success' ? <CheckCircle size={20} className="text-green-400" /> : notification.type === 'warning' ? <AlertCircle size={20} className="text-yellow-400"/> : <AlertCircle size={20} className="text-red-400" />}
          <span className={notification.type === 'success' ? 'text-green-400' : notification.type === 'warning' ? 'text-yellow-400' : 'text-red-400'}>
            {notification.msg}
          </span>
        </div>
      )}

      {recentPurchase && (
        <div className="fixed bottom-20 lg:bottom-6 left-3 right-3 sm:right-auto sm:left-6 z-[110] flex items-center gap-3 sm:gap-4 p-2.5 sm:p-3 sm:pr-6 rounded-2xl glass-panel border border-yellow-500/30 shadow-[0_0_20px_rgba(212,175,55,0.15)] fade-in sm:max-w-sm">
          {recentPurchase.productImage ? (
            <img src={recentPurchase.productImage} alt="product" className="w-16 h-16 object-cover rounded-xl border border-white/10" />
          ) : (
            <div className="w-16 h-16 bg-black/40 rounded-xl flex items-center justify-center border border-white/10">
              <ShoppingBag className="text-yellow-500" size={24} />
            </div>
          )}
          
          <div className="flex flex-col">
            <span className="text-[10px] bg-green-500 text-black font-black px-2 py-0.5 rounded-md w-fit mb-1 animate-pulse">
              การสั่งซื้อล่าสุด
            </span>
            <p className="text-xs text-gray-400">ผู้ใช้: {recentPurchase.buyerName}</p>
            <p className="text-sm font-bold text-yellow-400 line-clamp-1">{recentPurchase.productName}</p>
            <p className="text-[10px] text-gray-500 mt-0.5">{recentPurchase.time}</p>
          </div>
        </div>
      )}

      {showTermsModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[200] flex items-center justify-center p-4 fade-in">
          <div className="glass-panel border border-yellow-500/40 rounded-3xl p-6 md:p-8 max-w-2xl w-full shadow-[0_0_50px_rgba(212,175,55,0.2)] flex flex-col max-h-[90vh]">
            
            <div className="text-center mb-6">
              <h3 className="text-2xl font-black text-white mb-1">ข้อกำหนดและเงื่อนไขการให้บริการ</h3>
              <p className="text-yellow-500 text-xs tracking-widest font-poppins uppercase">SOCIETY×SHOP - TERMS OF SERVICE</p>
              <div className="w-16 h-1 bg-yellow-500 rounded-full mx-auto mt-3"></div>
            </div>

            <div className="overflow-y-auto space-y-4 pr-2 text-gray-300 text-sm leading-relaxed mb-6 custom-scrollbar bg-black/40 p-5 rounded-2xl border border-white/5">
              <div>
                <h4 className="text-white font-bold mb-1 flex items-center gap-2">⚠️ 1. นโยบายการห้ามจำหน่ายต่อ (No Resell)</h4>
                <p className="text-gray-400 text-xs">ห้ามมิให้นำผลิตภัณฑ์หรือบริการฟรีภายในร้านไปจำหน่ายต่อในทุกกรณี หากตรวจพบการละเมิด ทางร้านจะดำเนินการระงับบัญชีถาวรทันที</p>
              </div>

              <div>
                <h4 className="text-white font-bold mb-1 flex items-center gap-2">🛡️ 2. การยอมรับความเสี่ยง (Accept Risk)</h4>
                <p className="text-gray-400 text-xs">ผลิตภัณฑ์และซอฟต์แวร์ทั้งหมดภายในร้าน (ทั้งประเภทไม่มีค่าใช้จ่ายและมีค่าใช้จ่าย) อาจมีความเสี่ยงที่เกี่ยวข้องกับการใช้งาน ผู้ใช้ต้องยอมรับความเสี่ยงด้วยตนเองก่อนตัดสินใจใช้งาน</p>
              </div>

              <div>
                <h4 className="text-white font-bold mb-1 flex items-center gap-2">⚖️ 3. การปฏิเสธความรับผิดชอบกรณีถูกแบน (No Responsibility)</h4>
                <p className="text-gray-400 text-xs">ทางร้านจะไม่รับผิดชอบต่อความเสียหายใดๆ ทั้งสิ้น หากบัญชีเกมของท่านถูกระงับหรือถูกแบนจากการใช้งานทุกกรณี</p>
              </div>

              <div>
                <h4 className="text-white font-bold mb-1 flex items-center gap-2">🚫 4. กฎระเบียบภายในชุมชน (No Drama & Spam)</h4>
                <p className="text-gray-400 text-xs">ห้ามก่อความวุ่นวาย สร้างความเดือดร้อน สแปมข้อความ หรือแท็กผู้ดูแลระบบโดยไม่จำเป็นภายในช่องทาง Discord ของร้าน</p>
              </div>

              <div>
                <h4 className="text-white font-bold mb-1 flex items-center gap-2">🤝 5. มาตรการป้องกันการฉ้อโกง (Scam Protection)</h4>
                <p className="text-gray-400 text-xs">การทำธุรกรรมซื้อขายใดๆ ที่ไม่ผ่านระบบคนกลาง (Middleman) ของทางร้าน ทางร้านจะไม่รับผิดชอบต่อความเสียหายหากเกิดกรณีถูกฉ้อโกง</p>
              </div>

              <div>
                <h4 className="text-white font-bold mb-1 flex items-center gap-2">🔄 6. เงื่อนไขการรีเซ็ตคีย์ (Reset Key & Support)</h4>
                <p className="text-gray-400 text-xs">หากมีความประสงค์ต้องการรีเซ็ตคีย์ กรุณาเปิด Ticket ผ่านช่องทาง Discord เท่านั้น (อาจมีค่าธรรมเนียมตามประเภทของสินค้า)</p>
              </div>

              <div>
                <h4 className="text-white font-bold mb-1 flex items-center gap-2">🕒 7. เวลาทำการและแหล่งที่มาของบริการ (Service Time & Provider)</h4>
                <p className="text-gray-400 text-xs">ร้านเปิดให้บริการเวลา 07:00 น. - 21:00 น. สินค้าบางรายการเป็นบริการที่เราจัดหาจากผู้ให้บริการภายนอก ซึ่งบางกรณีอาจไม่สามารถแก้ไขโค้ดต้นฉบับได้โดยตรง</p>
              </div>
            </div>

            <button 
              onClick={handleAcceptTerms}
              className="smooth-btn w-full py-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold text-base rounded-xl shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:brightness-110"
            >
              ข้าพเจ้าได้อ่านและยอมรับเงื่อนไขการให้บริการทั้งหมด
            </button>

          </div>
        </div>
      )}
    </div> 
  ); 
}