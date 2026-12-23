import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  MapPin,
  CalendarPlus,
  Download,
  Copy,
  Check,
  Heart,
  Send,
  Gift,
  BookOpen,
  Images,
  Sparkles,
  Share2,
  QrCode,
  Package,
  Users,
  CheckCircle2,
} from 'lucide-react';
import { GuestWish, StationId, WEDDING_DATA } from '../../config/weddingData';
import { CountdownTimer } from '../CountdownTimer';
import { Gallery25D } from '../Gallery25D';
import { buildGoogleCalendarUrl, downloadWeddingIcs } from '../../utils/calendar';
import { oasisAudio } from '../../utils/audioEngine';
import { PixelGamerText } from '../PixelGamerText';

export type ActiveModalType = StationId | 'share' | null;

interface StationModalsProps {
  activeModal: ActiveModalType;
  onClose: () => void;
  guestName: string;
  wishes: GuestWish[];
  onAddWish: (wish: Omit<GuestWish, 'id' | 'createdAt'>) => void;
  rsvpSubmitted: { name: string; guests: number; status: 'hadir' | 'ragu' | 'tidak' } | null;
  onSubmitRsvp: (data: { name: string; guests: number; status: 'hadir' | 'ragu' | 'tidak' }) => void;
  isPhoneFrame?: boolean;
}

const formatRupiah = (amount: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);

export const StationModals: React.FC<StationModalsProps> = ({
  activeModal,
  onClose,
  guestName,
  wishes,
  onAddWish,
  rsvpSubmitted,
  onSubmitRsvp,
  isPhoneFrame = false,
}) => {
  // Gallery/Story tabs
  const [storyTab, setStoryTab] = useState<'gallery' | 'story'>('gallery');

  // Event / RSVP form state
  const [showRsvpForm, setShowRsvpForm] = useState(false);
  const [rsvpName, setRsvpName] = useState(guestName === 'Tamu Undangan' ? '' : guestName);
  const [rsvpGuests, setRsvpGuests] = useState(2);
  const [rsvpStatus, setRsvpStatus] = useState<'hadir' | 'ragu' | 'tidak'>('hadir');

  // Gift sheet state
  const [giftTab, setGiftTab] = useState<'semua' | 'patungan' | 'amplop' | 'kado'>('semua');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showQris, setShowQris] = useState(false);

  // Wishes form state
  const [wishName, setWishName] = useState(guestName === 'Tamu Undangan' ? '' : guestName);
  const [wishLoc, setWishLoc] = useState('');
  const [wishMsg, setWishMsg] = useState('');
  const [wishAttendance, setWishAttendance] = useState<'hadir' | 'ragu' | 'tidak'>('hadir');
  const [wishSentToast, setWishSentToast] = useState(false);

  // Share link generator state
  const [customInviteName, setCustomInviteName] = useState('');

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    oasisAudio.playChime('success');
    setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 2000);
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim()) return;
    onSubmitRsvp({ name: rsvpName.trim(), guests: rsvpGuests, status: rsvpStatus });
    oasisAudio.playChime('success');
    setShowRsvpForm(false);
  };

  const handleWishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishName.trim() || !wishMsg.trim()) return;
    onAddWish({
      name: wishName.trim(),
      location: wishLoc.trim() || 'Indonesia',
      message: wishMsg.trim(),
      attendance: wishAttendance,
    });
    oasisAudio.playChime('heart');
    setWishMsg('');
    setWishSentToast(true);
    setTimeout(() => setWishSentToast(false), 3000);
  };

  const generatedInviteUrl = (() => {
    if (typeof window === 'undefined') return '';
    const base = `${window.location.origin}${window.location.pathname}`;
    const trimmed = customInviteName.trim();
    return trimmed ? `${base}?to=${encodeURIComponent(trimmed)}` : base;
  })();

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `Assalamu'alaikum Warahmatullahi Wabarakatuh.\n\nDengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i${
      customInviteName.trim() ? ` *${customInviteName.trim()}*` : ''
    } untuk menghadiri pernikahan *Bara & Setiani*.\n\nBuka undangan interaktif 2.5D di sini:\n${generatedInviteUrl}\n\nTerima kasih atas doa restunya.`
  )}`;

  const modalTitleMap: Record<Exclude<ActiveModalType, null>, { badge: string; title: string }> = {
    mailbox: { badge: 'Stasiun 1 · Kotak Surat', title: 'Undangan & Doa' },
    pets: { badge: 'Sahabat Desa', title: 'Sahabat Oasis' },
    gallery: { badge: 'Stasiun 3 · Papan Desa', title: 'Kisah & Galeri 2.5D' },
    event: { badge: 'Stasiun 4 · Kru Acara', title: 'Jadwal & Konfirmasi RSVP' },
    gift: { badge: 'Stasiun 5 · Peti Hadiah', title: 'Kado & Amplop Digital' },
    couple: { badge: 'Stasiun 6 · Paviliun', title: 'Mempelai Bara & Setiani' },
    wishes: { badge: 'Stasiun 7 · Dinding Doa', title: 'Doa & Ucapan Tamu' },
    share: { badge: 'Utilitas Pengantin', title: 'Generator Link Tamu' },
  };

  return (
    <AnimatePresence>
      {activeModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-[90] bg-[#06121A]/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-2.5 sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 40, scale: 0.95, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 30, scale: 0.96, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full ${
              isPhoneFrame
                ? 'max-w-[356px] max-h-[84%]'
                : activeModal === 'gallery'
                  ? 'max-w-3xl max-h-[90%]'
                  : 'max-w-lg max-h-[88%]'
            } flex flex-col rounded-2xl border-2 border-[#E8B858]/75 bg-gradient-to-b from-[#132C39] to-[#0D1F29] text-[#F7F2E7] shadow-[0_28px_70px_rgba(0,0,0,0.75)] overflow-hidden`}
          >
            {/* Header Bar */}
            <div className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-[#E8B858]/30 bg-[#0D202A]/90 arabesque-pattern">
              <div className="min-w-0">
                <p className="font-pixel text-[9px] uppercase tracking-widest text-[#E8B858] truncate">
                  {modalTitleMap[activeModal].badge}
                </p>
                <h3 className="gamer-text-3d-sm text-lg sm:text-xl truncate">
                  {modalTitleMap[activeModal].title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup dialog"
                className="w-8 h-8 rounded-full bg-[#173342] border border-[#E8B858]/50 text-[#FFE29A] flex items-center justify-center hover:bg-[#E8B858] hover:text-[#11222B] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto custom-scroll p-4 sm:p-5">
              {/* 1. MAILBOX MODAL (Formal Invitation + Arabic Verse) */}
              {activeModal === 'mailbox' && (
                <div className="flex flex-col items-center text-center gap-4">
                  <p className="font-arabic text-2xl text-[#FFE29A]">
                    {WEDDING_DATA.quote.bismillah}
                  </p>
                  <div className="w-full rounded-xl border border-[#E8B858]/40 bg-[#0A1A23]/75 px-4 py-3">
                    <p className="text-xs text-[#9CC0CA]">Kepada Yth. Bapak/Ibu/Saudara/i</p>
                    <p className="text-lg font-bold text-[#FFE8A3] mt-0.5">{guestName}</p>
                  </div>

                  <div className="rounded-xl border border-[#E8B858]/30 bg-[#173442]/60 p-4 space-y-3">
                    <p className="font-arabic text-lg sm:text-xl leading-loose text-[#FFF3D1]" dir="rtl">
                      {WEDDING_DATA.quote.arabic}
                    </p>
                    <p className="text-xs sm:text-sm text-[#D7E8EC] leading-relaxed italic">
                      {WEDDING_DATA.quote.translation}
                    </p>
                    <p className="font-pixel text-[10px] text-[#E8B858]">
                      — {WEDDING_DATA.quote.source} —
                    </p>
                  </div>

                  <div className="pt-1 flex flex-col items-center">
                    <PixelGamerText
                      lines={[`${WEDDING_DATA.couple.groomShort} & ${WEDDING_DATA.couple.brideShort}`]}
                      palette="cream-gold"
                      className="h-8 sm:h-10 w-auto max-w-full"
                    />
                    <p className="font-pixel text-xs text-[#A9CAD3] mt-1.5">
                      {WEDDING_DATA.dateFull} · {WEDDING_DATA.hijriDate}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    className="pixel-btn mt-1 px-6 py-2.5 rounded-xl bg-gradient-to-b from-[#69A83B] to-[#4A7D27] text-white font-pixel text-xs cursor-pointer"
                  >
                    Ok, Lanjut Jelajahi Desa ▶
                  </button>
                </div>
              )}

              {/* 2. NOTICE BOARD MODAL (2.5D GALLERY & LOVE STORY) */}
              {activeModal === 'gallery' && (
                <div className="flex flex-col gap-4">
                  {/* Switch Tabs: Galeri 2.5D | Kisah Cinta */}
                  <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#0A1922] border border-[#E8B858]/35">
                    <button
                      type="button"
                      onClick={() => setStoryTab('gallery')}
                      className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        storyTab === 'gallery'
                          ? 'bg-[#E8B858] text-[#11222B]'
                          : 'text-[#BBD5DC] hover:text-white'
                      }`}
                    >
                      <Images className="w-4 h-4" /> Galeri 2.5D
                    </button>
                    <button
                      type="button"
                      onClick={() => setStoryTab('story')}
                      className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        storyTab === 'story'
                          ? 'bg-[#E8B858] text-[#11222B]'
                          : 'text-[#BBD5DC] hover:text-white'
                      }`}
                    >
                      <BookOpen className="w-4 h-4" /> Kisah Cinta
                    </button>
                  </div>

                  {storyTab === 'gallery' ? (
                    <Gallery25D />
                  ) : (
                    <div className="flex flex-col gap-3.5">
                      {WEDDING_DATA.stories.map((chapter, idx) => (
                        <div
                          key={chapter.id}
                          className="relative rounded-2xl overflow-hidden border border-[#E8B858]/40 bg-[#0D1E27] shadow-lg"
                        >
                          {chapter.image && (
                            <img
                              src={chapter.image}
                              alt={chapter.title}
                              className="w-full h-44 sm:h-48 object-cover object-[50%_72%] pixelated opacity-90"
                            />
                          )}
                          <div className="p-4 bg-gradient-to-t from-[#0D1E27] via-[#102632] to-[#122B38]/95">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-pixel text-[10px] text-[#E8B858]">
                                0{idx + 1} · {chapter.phase}
                              </span>
                              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#E8B858]/15 border border-[#E8B858]/40 text-[#FFE29A]">
                                {chapter.date}
                              </span>
                            </div>
                            <h4 className="font-display text-base font-bold text-[#FFF6E0] mt-1.5">
                              {chapter.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-[#CBE0E5] leading-relaxed mt-1.5">
                              {chapter.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 3. EVENT SCHEDULE + MAPS + CALENDAR + RSVP MODAL */}
              {activeModal === 'event' && (
                <div className="flex flex-col gap-4">
                  {/* RPG Greeting Bubble */}
                  <div className="rounded-xl border border-[#E8B858]/35 bg-[#0B1C25]/85 p-3.5 text-center">
                    <p className="text-xs text-[#E8B858] font-pixel">
                      Assalamu&apos;alaikum, {guestName}!
                    </p>
                    <p className="text-xs sm:text-sm text-[#D6E8EC] mt-1">
                      Kami dengan penuh suka cita mengundang Anda menghadiri rangkaian acara pernikahan{' '}
                      <strong className="text-[#FFE8A3]">Bara &amp; Setiani</strong>.
                    </p>
                  </div>

                  {/* Live Countdown */}
                  <CountdownTimer compact={isPhoneFrame} />

                  {/* Calendar Quick Actions */}
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={buildGoogleCalendarUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-[#E8B858]/50 bg-[#173544] hover:bg-[#1E4558] text-[#FFE8A3] text-xs font-semibold transition-colors"
                    >
                      <CalendarPlus className="w-3.5 h-3.5" /> Google Calendar
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        downloadWeddingIcs();
                        oasisAudio.playChime('success');
                      }}
                      className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-[#5B8E9C]/50 bg-[#122B37] hover:bg-[#193B4B] text-[#D2E8ED] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" /> Unduh .ICS
                    </button>
                  </div>

                  {/* Schedule Cards */}
                  {!showRsvpForm ? (
                    <>
                      <div className="flex flex-col gap-3">
                        {WEDDING_DATA.schedules.map((ev) => (
                          <div
                            key={ev.id}
                            className="rounded-xl border border-[#E8B858]/40 bg-[#102633]/90 p-4 space-y-2"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h4 className="font-display text-base font-bold text-[#FFE8A3]">
                                  {ev.title}
                                </h4>
                                <p className="text-xs text-[#9AC0CA] mt-0.5">
                                  {ev.dateDisplay} ·{' '}
                                  <span className="text-[#FFE29A] font-semibold">
                                    {ev.timeDisplay}
                                  </span>
                                </p>
                              </div>
                              <span className="font-arabic text-base text-[#E8B858]">
                                {ev.arabicSubtitle}
                              </span>
                            </div>
                            <div className="flex items-start gap-2 text-xs text-[#CFE2E7] pt-1">
                              <MapPin className="w-4 h-4 text-[#E8B858] shrink-0 mt-0.5" />
                              <div>
                                <p className="font-semibold text-white">{ev.venueName}</p>
                                <p className="text-[11px] text-[#9EBEC7]">{ev.address}</p>
                              </div>
                            </div>
                            <a
                              href={ev.mapsUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7AD97B] hover:text-[#A3F0A4] pt-1"
                            >
                              <MapPin className="w-3.5 h-3.5" /> Buka Lokasi di Google Maps →
                            </a>
                          </div>
                        ))}
                      </div>

                      {rsvpSubmitted ? (
                        <div className="rounded-xl border border-[#67C23A]/60 bg-[#1B3A28]/70 p-3.5 flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-[#7AD97B] shrink-0" />
                          <div className="text-xs">
                            <p className="font-bold text-[#C8F7C5]">
                              Konfirmasi RSVP Tersimpan ({rsvpSubmitted.name})
                            </p>
                            <p className="text-[#A8D6B0]">
                              Status:{' '}
                              {rsvpSubmitted.status === 'hadir'
                                ? `InsyaAllah Hadir (${rsvpSubmitted.guests} orang)`
                                : rsvpSubmitted.status === 'ragu'
                                  ? 'Masih Ragu-ragu'
                                  : 'Berhalangan Hadir'}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setShowRsvpForm(true)}
                            className="ml-auto text-[11px] underline text-[#FFE29A] cursor-pointer"
                          >
                            Ubah
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-col sm:flex-row gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => setShowRsvpForm(true)}
                            className="pixel-btn flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-b from-[#69A83B] to-[#4A7D27] text-white font-pixel text-[11px] cursor-pointer"
                          >
                            ✓ Konfirmasi Kehadiran (RSVP)
                          </button>
                          <button
                            type="button"
                            onClick={onClose}
                            className="py-2.5 px-4 rounded-xl border border-[#4D6D7A] text-[#B4CFD6] hover:text-white text-xs font-semibold cursor-pointer"
                          >
                            Nanti Dulu
                          </button>
                        </div>
                      )}
                    </>
                  ) : (
                    <form onSubmit={handleRsvpSubmit} className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-[#FFE29A] mb-1">
                          Nama Lengkap
                        </label>
                        <input
                          type="text"
                          required
                          value={rsvpName}
                          onChange={(e) => setRsvpName(e.target.value)}
                          placeholder="Contoh: Budi Santoso"
                          className="w-full rounded-xl bg-[#0A1A22] border border-[#E8B858]/45 px-3.5 py-2.5 text-sm text-white placeholder-[#688B96] focus:outline-none focus:border-[#FFD166]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#FFE29A] mb-1.5">
                          Konfirmasi Kehadiran
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {(
                            [
                              { id: 'hadir', label: 'Hadir' },
                              { id: 'ragu', label: 'Ragu' },
                              { id: 'tidak', label: 'Berhalangan' },
                            ] as const
                          ).map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setRsvpStatus(opt.id)}
                              className={`py-2 px-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                                rsvpStatus === opt.id
                                  ? 'bg-[#E8B858] text-[#11222B] border-[#FFD166]'
                                  : 'bg-[#0C1E28] text-[#B8D2D9] border-[#385866] hover:border-[#E8B858]/60'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {rsvpStatus === 'hadir' && (
                        <div>
                          <label className="block text-xs font-semibold text-[#FFE29A] mb-1">
                            Jumlah Tamu
                          </label>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-[#E8B858]" />
                            {[1, 2, 3, 4, 5].map((n) => (
                              <button
                                key={n}
                                type="button"
                                onClick={() => setRsvpGuests(n)}
                                className={`w-9 h-9 rounded-lg border text-xs font-bold cursor-pointer ${
                                  rsvpGuests === n
                                    ? 'bg-[#69A83B] text-white border-[#9CE06A]'
                                    : 'bg-[#0C1E28] text-[#B8D2D9] border-[#385866]'
                                }`}
                              >
                                {n}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex gap-2 pt-2">
                        <button
                          type="submit"
                          className="pixel-btn flex-1 py-2.5 rounded-xl bg-gradient-to-b from-[#69A83B] to-[#4A7D27] text-white font-pixel text-xs cursor-pointer"
                        >
                          Kirim RSVP
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowRsvpForm(false)}
                          className="px-4 py-2.5 rounded-xl border border-[#4D6D7A] text-xs text-[#C4DCE2] cursor-pointer"
                        >
                          Batal
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* 4. GIFT & AMPLOP DIGITAL MODAL */}
              {activeModal === 'gift' && (
                <div className="flex flex-col gap-4">
                  <p className="text-xs sm:text-sm text-[#CDE0E5] leading-relaxed text-center">
                    {WEDDING_DATA.gifts.introText}
                  </p>

                  {/* Filter Tabs */}
                  <div className="flex flex-wrap gap-1.5 justify-center">
                    {(
                      [
                        { id: 'semua', label: 'Semua' },
                        { id: 'patungan', label: 'Patungan' },
                        { id: 'amplop', label: 'Amplop Digital' },
                        { id: 'kado', label: 'Kirim Kado' },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setGiftTab(t.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                          giftTab === t.id
                            ? 'bg-[#E8B858] text-[#11222B]'
                            : 'bg-[#0C1E28] border border-[#3C5C69] text-[#B8D2D9] hover:text-white'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  {/* Patungan / Crowdfund */}
                  {(giftTab === 'semua' || giftTab === 'patungan') && (
                    <div className="space-y-3">
                      <p className="font-pixel text-[10px] uppercase text-[#E8B858] flex items-center gap-1.5">
                        <Gift className="w-3.5 h-3.5" /> Patungan Impian
                      </p>
                      {WEDDING_DATA.gifts.crowdfund.map((cf) => {
                        const pct = Math.min(
                          100,
                          Math.round((cf.collectedAmount / cf.targetAmount) * 100)
                        );
                        return (
                          <div
                            key={cf.id}
                            className="rounded-xl overflow-hidden border border-[#E8B858]/35 bg-[#0F2430]"
                          >
                            <div className="relative h-28">
                              <img
                                src={cf.image}
                                alt={cf.title}
                                className="w-full h-full object-cover pixelated"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2430] via-transparent to-transparent" />
                              <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#0F2430]/85 border border-[#E8B858]/50 text-[10px] font-pixel text-[#FFE29A]">
                                {cf.tag}
                              </span>
                            </div>
                            <div className="p-3.5 space-y-2">
                              <h4 className="font-display text-sm font-bold text-[#FFF6E0]">
                                {cf.title}
                              </h4>
                              <p className="text-xs text-[#B6D1D8]">{cf.description}</p>
                              <div className="w-full h-2 rounded-full bg-[#1C3A48] overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-gradient-to-r from-[#D99B38] to-[#FFD166]"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                              <div className="flex justify-between text-[11px] text-[#9CC0CA]">
                                <span>{pct}% terkumpul</span>
                                <span>Target {formatRupiah(cf.targetAmount)}</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Amplop Digital (Bank Cards + QRIS) */}
                  {(giftTab === 'semua' || giftTab === 'amplop') && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <p className="font-pixel text-[10px] uppercase text-[#E8B858]">
                          Amplop Digital (Transfer)
                        </p>
                        <button
                          type="button"
                          onClick={() => setShowQris((v) => !v)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FFE29A] hover:underline cursor-pointer"
                        >
                          <QrCode className="w-3.5 h-3.5" /> {showQris ? 'Tutup QRIS' : 'Lihat QRIS'}
                        </button>
                      </div>

                      {showQris && (
                        <div className="rounded-xl bg-[#FAF6EC] text-[#1A2830] p-4 flex flex-col items-center text-center gap-2 border-2 border-[#E8B858]">
                          <p className="font-pixel text-[10px] uppercase text-[#8A5A18]">
                            QRIS Placeholder · Bara &amp; Setiani
                          </p>
                          {/* Clean SVG placeholder QR visual */}
                          <div className="w-36 h-36 bg-white p-2 rounded-lg border border-slate-300 grid grid-cols-5 grid-rows-5 gap-1">
                            {Array.from({ length: 25 }).map((_, i) => (
                              <div
                                key={i}
                                className={
                                  [0, 1, 2, 4, 5, 10, 12, 14, 16, 18, 20, 21, 22, 24].includes(i)
                                    ? 'bg-[#12242E] rounded-[2px]'
                                    : 'bg-slate-200 rounded-[2px]'
                                }
                              />
                            ))}
                          </div>
                          <p className="text-[11px] text-slate-600">
                            Ganti gambar QRIS Anda di <code>src/config/weddingData.ts</code>
                          </p>
                        </div>
                      )}

                      {WEDDING_DATA.gifts.banks.map((bank) => (
                        <div
                          key={bank.id}
                          className={`rounded-xl bg-gradient-to-br ${bank.accentGradient} p-4 border border-white/15 shadow-lg`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-white/90">
                              {bank.bankName}
                            </span>
                            <span className="font-pixel text-[10px] px-2 py-0.5 rounded bg-black/25 text-[#FFE8A3]">
                              {bank.bankBadge}
                            </span>
                          </div>
                          <p className="font-pixel text-base sm:text-lg tracking-wider text-white mt-2.5">
                            {bank.accountNumber}
                          </p>
                          <div className="flex items-center justify-between mt-2 gap-2">
                            <span className="text-xs text-white/85">a.n. {bank.accountHolder}</span>
                            <button
                              type="button"
                              onClick={() => handleCopy(bank.id, bank.accountNumber)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 text-[#14252E] text-xs font-bold hover:bg-[#FFE8A3] transition-colors cursor-pointer"
                            >
                              {copiedId === bank.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-700" /> Tersalin
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" /> Salin
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Kirim Kado Fisik */}
                  {(giftTab === 'semua' || giftTab === 'kado') && (
                    <div className="rounded-xl border border-[#E8B858]/40 bg-[#0F2430] p-4 space-y-2">
                      <p className="font-pixel text-[10px] uppercase text-[#E8B858] flex items-center gap-1.5">
                        <Package className="w-3.5 h-3.5" /> Alamat Kirim Kado Fisik
                      </p>
                      <p className="text-sm font-bold text-[#FFF6E0]">
                        {WEDDING_DATA.gifts.shippingAddress.recipient}
                      </p>
                      <p className="text-xs text-[#C6DCE1] leading-relaxed">
                        {WEDDING_DATA.gifts.shippingAddress.address}
                      </p>
                      <p className="text-xs text-[#9CC0CA]">
                        HP: {WEDDING_DATA.gifts.shippingAddress.phone}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            'shipping-addr',
                            `${WEDDING_DATA.gifts.shippingAddress.recipient} - ${WEDDING_DATA.gifts.shippingAddress.address}`
                          )
                        }
                        className="inline-flex items-center gap-1.5 mt-1 px-3.5 py-1.5 rounded-lg bg-[#E8B858] text-[#12232B] text-xs font-bold hover:bg-[#FFD166] cursor-pointer"
                      >
                        {copiedId === 'shipping-addr' ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Alamat Tersalin
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Salin Alamat
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* 5. COUPLE PROFILE & DIRECT WISHES MODAL */}
              {activeModal === 'couple' && (
                <div className="flex flex-col items-center text-center gap-4">
                  {/* Framed Transparent Bara & Setiani Arabesque Cutout inside Glowing Arch */}
                  <div className="relative p-4 rounded-t-full rounded-b-3xl border-2 border-[#E8B858]/80 bg-gradient-to-b from-[#1A3947] via-[#112733] to-[#0B1B24] shadow-[0_0_36px_rgba(232,184,88,0.3)] overflow-hidden">
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 45%, rgba(255,215,112,0.22) 0%, transparent 70%)',
                      }}
                    />
                    <img
                      src="./assets/images/bara-setiani-cutout.png"
                      alt="Bara & Setiani Arabesque Pixel Portrait"
                      className="relative z-10 w-44 h-44 sm:w-52 sm:h-52 object-contain pixelated animate-float-bob drop-shadow-[0_12px_16px_rgba(0,0,0,0.75)]"
                    />
                  </div>

                  {/* Couple Pixel Gamer Display Wordmark */}
                  <PixelGamerText
                    lines={[`${WEDDING_DATA.couple.groomShort} & ${WEDDING_DATA.couple.brideShort}`]}
                    palette="cream-gold"
                    className="h-8 sm:h-9 w-auto max-w-full"
                  />

                  <div className="space-y-3 w-full">
                    <div className="rounded-xl border border-[#E8B858]/35 bg-[#0F2430]/90 p-3.5">
                      <p className="font-pixel text-[9px] uppercase text-[#E8B858]">
                        Mempelai Pria
                      </p>
                      <h4 className="gamer-text-3d-sm text-lg sm:text-xl mt-0.5">
                        {WEDDING_DATA.couple.groomFull}
                      </h4>
                      <p className="text-xs text-[#B4D0D7] mt-1">
                        {WEDDING_DATA.couple.groomParents}
                      </p>
                    </div>

                    <div className="flex items-center justify-center gap-2 text-[#E8B858]">
                      <span className="h-px w-12 bg-[#E8B858]/40" />
                      <Heart className="w-4 h-4 fill-[#E65A5A] text-[#E65A5A]" />
                      <span className="h-px w-12 bg-[#E8B858]/40" />
                    </div>

                    <div className="rounded-xl border border-[#E8B858]/35 bg-[#0F2430]/90 p-3.5">
                      <p className="font-pixel text-[9px] uppercase text-[#E8B858]">
                        Mempelai Wanita
                      </p>
                      <h4 className="gamer-text-3d-sm text-lg sm:text-xl mt-0.5">
                        {WEDDING_DATA.couple.brideFull}
                      </h4>
                      <p className="text-xs text-[#B4D0D7] mt-1">
                        {WEDDING_DATA.couple.brideParents}
                      </p>
                    </div>
                  </div>

                  <p className="font-pixel text-[10px] text-[#9CC0CA]">
                    {WEDDING_DATA.couple.hashtag} · Terima kasih telah berkunjung!
                  </p>
                </div>
              )}

              {/* 6. WISHES WALL & SEND DOA MODAL */}
              {activeModal === 'wishes' && (
                <div className="flex flex-col gap-4">
                  <form
                    onSubmit={handleWishSubmit}
                    className="rounded-xl border border-[#E8B858]/40 bg-[#0D212B] p-3.5 space-y-2.5"
                  >
                    <p className="font-pixel text-[10px] uppercase text-[#E8B858] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> Kirim Doa &amp; Ucapan
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        required
                        maxLength={80}
                        value={wishName}
                        onChange={(e) => setWishName(e.target.value)}
                        placeholder="Nama lengkap kamu..."
                        className="w-full rounded-lg bg-[#08151D] border border-[#3B5E6D] px-3 py-2 text-xs text-white placeholder-[#6A8E99] focus:outline-none focus:border-[#E8B858]"
                      />
                      <input
                        type="text"
                        maxLength={60}
                        value={wishLoc}
                        onChange={(e) => setWishLoc(e.target.value)}
                        placeholder="Kota / Instansi (opsional)"
                        className="w-full rounded-lg bg-[#08151D] border border-[#3B5E6D] px-3 py-2 text-xs text-white placeholder-[#6A8E99] focus:outline-none focus:border-[#E8B858]"
                      />
                    </div>
                    <textarea
                      required
                      rows={3}
                      maxLength={280}
                      value={wishMsg}
                      onChange={(e) => setWishMsg(e.target.value)}
                      placeholder="Tulis doa terbaik untuk Bara & Setiani..."
                      className="w-full rounded-lg bg-[#08151D] border border-[#3B5E6D] px-3 py-2 text-xs text-white placeholder-[#6A8E99] focus:outline-none focus:border-[#E8B858] resize-none"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex gap-1.5">
                        {(
                          [
                            { id: 'hadir', label: 'Hadir' },
                            { id: 'ragu', label: 'Ragu' },
                            { id: 'tidak', label: 'Berhalangan' },
                          ] as const
                        ).map((st) => (
                          <button
                            key={st.id}
                            type="button"
                            onClick={() => setWishAttendance(st.id)}
                            className={`px-2.5 py-1 rounded-md text-[10px] font-semibold cursor-pointer ${
                              wishAttendance === st.id
                                ? 'bg-[#E8B858] text-[#11222B]'
                                : 'bg-[#122B37] text-[#A9C7D0]'
                            }`}
                          >
                            {st.label}
                          </button>
                        ))}
                      </div>
                      <button
                        type="submit"
                        className="pixel-btn px-4 py-1.5 rounded-lg bg-gradient-to-b from-[#69A83B] to-[#4A7D27] text-white font-pixel text-[10px] flex items-center gap-1.5 cursor-pointer"
                      >
                        <Send className="w-3 h-3" /> Kirim Doa
                      </button>
                    </div>
                    {wishSentToast && (
                      <p className="text-[11px] text-[#7CE37D] font-semibold">
                        ✓ Terima kasih! Ucapan &amp; doamu telah terpajang di Dinding Doa.
                      </p>
                    )}
                  </form>

                  {/* Wishes Feed */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] text-[#9CC0CA]">
                      <span className="font-pixel text-[10px] text-[#FFE29A]">
                        {wishes.length} Doa &amp; Ucapan
                      </span>
                      <span>Data tersimpan lokal (siap dihubungkan ke Supabase)</span>
                    </div>

                    {wishes.map((w) => (
                      <div
                        key={w.id}
                        className="rounded-xl border border-[#E8B858]/25 bg-[#102530]/90 p-3.5 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="font-bold text-xs text-[#FFE8A3] truncate">
                              {w.name}
                            </span>
                            <span className="text-[10px] text-[#8CB0BA] truncate">
                              di {w.location}
                            </span>
                          </div>
                          <span
                            className={`shrink-0 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                              w.attendance === 'hadir'
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                                : w.attendance === 'ragu'
                                  ? 'bg-amber-500/20 text-amber-200 border border-amber-400/30'
                                  : 'bg-slate-500/25 text-slate-300 border border-slate-400/30'
                            }`}
                          >
                            {w.attendance}
                          </span>
                        </div>
                        <p className="text-xs text-[#DCF0F4] leading-relaxed">“{w.message}”</p>
                        <p className="text-[10px] text-[#6F939E]">{w.createdAt}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 7. GUEST LINK GENERATOR MODAL */}
              {activeModal === 'share' && (
                <div className="flex flex-col gap-4">
                  <p className="text-xs sm:text-sm text-[#CBE0E5] leading-relaxed">
                    Buat link undangan personal otomatis untuk setiap tamu (contoh:{' '}
                    <code className="text-[#FFE29A]">?to=Budi+Santoso</code>). Nama tamu akan
                    langsung muncul di Cover, Kotak Surat, dan form RSVP!
                  </p>
                  <div>
                    <label className="block text-xs font-semibold text-[#FFE29A] mb-1">
                      Nama Tamu Undangan
                    </label>
                    <input
                      type="text"
                      value={customInviteName}
                      onChange={(e) => setCustomInviteName(e.target.value)}
                      placeholder="Contoh: Bpk. Budi Santoso & Keluarga"
                      className="w-full rounded-xl bg-[#0A1A22] border border-[#E8B858]/45 px-3.5 py-2.5 text-sm text-white placeholder-[#688B96] focus:outline-none focus:border-[#FFD166]"
                    />
                  </div>
                  <div className="rounded-xl bg-[#08151D] border border-[#3B5E6D] p-3 break-all text-xs text-[#9EE2EC] font-mono">
                    {generatedInviteUrl}
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleCopy('invite-link', generatedInviteUrl)}
                      className="pixel-btn py-2.5 px-3 rounded-xl bg-[#E8B858] text-[#11222B] font-pixel text-[10px] flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {copiedId === 'invite-link' ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Tersalin!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Salin Link
                        </>
                      )}
                    </button>
                    <a
                      href={whatsappShareUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="pixel-btn py-2.5 px-3 rounded-xl bg-gradient-to-b from-[#25D366] to-[#128C7E] text-white font-pixel text-[10px] flex items-center justify-center gap-1.5"
                    >
                      <Share2 className="w-3.5 h-3.5" /> Kirim WA
                    </a>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
