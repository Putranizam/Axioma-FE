export type GreetingTimeSlot = "pagi" | "siang" | "sore" | "malam" | "dini_hari";

export type GreetingPrefix =
  | "Selamat pagi"
  | "Selamat siang"
  | "Selamat sore"
  | "Selamat malam";

export const RECENT_GREETINGS_STORAGE_KEY = "axiova_recent_greetings";
const MAX_RECENT_GREETINGS = 15;

export const PAGI_GREETINGS: readonly string[] = [
  "Siap mulai hari ini dari mana?",
  "Ada rencana apa yang mau dibereskan pagi ini?",
  "Ada ide segar yang mau kita bahas?",
  "Mau mulai dari tugas, riset, atau diskusi santai?",
  "Target utama apa yang mau dicapai hari ini?",
  "Lagi nyusun daftar kerjaan buat hari ini?",
  "Mau bedah materi atau bacaan apa pagi ini?",
  "Ada hal menarik yang baru kepikiran barusan?",
  "Mau langsung tancap gas ke topik apa?",
  "Butuh bantuan buat nyiapin agenda hari ini?",
  "Ada tulisan, kode, atau presentasi yang mau dimulai?",
  "Pagi yang pas buat mulai sesuatu—mau bahas apa?",
  "Ada pertanyaan yang sudah mengganjal sejak bangun?",
  "Mau latihan, riset, atau susun strategi dulu?",
  "Yuk mulai pelan-pelan, topik pertama kita apa?",
] as const;

export const SIANG_GREETINGS: readonly string[] = [
  "Ada yang bisa dibantu siang ini?",
  "Mau bedah topik atau tugas apa sekarang?",
  "Butuh teman diskusi buat hal apa hari ini?",
  "Ada hal yang perlu dicari jalan keluarnya?",
  "Lagi stuck di suatu bagian? Coba ceritakan.",
  "Mau lanjutin kerjaan yang tadi atau mulai topik baru?",
  "Ada dokumen, jurnal, atau link yang mau diringkas?",
  "Butuh sudut pandang kedua buat suatu keputusan?",
  "Mau bereskan tugas mana dulu siang ini?",
  "Ada konsep rumit yang pengin dibikin simpel?",
  "Lagi butuh draf cepat atau ide baru?",
  "Sambil istirahat siang, mau ngobrolin topik apa?",
  "Ada masalah teknis atau tulisan yang mau dicek bareng?",
  "Mau eksplorasi ide apa hari ini?",
  "Kirim saja topiknya, kita uraikan bareng.",
] as const;

export const SORE_GREETINGS: readonly string[] = [
  "Mau tuntaskan apa sebelum hari selesai?",
  "Ada topik menarik yang mau dieksplorasi?",
  "Mau lanjut riset, tulis, atau brainstorming?",
  "Apa yang sedang ada di pikiranmu?",
  "Ada sisa tugas yang perlu dipercepat sore ini?",
  "Mau rapikan catatan atau hasil kerja hari ini?",
  "Butuh bantuan buat finishing sesuatu?",
  "Ada materi kuliah atau kerjaan yang mau diulas?",
  "Mau persiapan buat agenda besok dari sekarang?",
  "Lagi cari inspirasi atau solusi cepat?",
  "Ada hal yang bikin penasaran sore ini?",
  "Mau simulasi tanya-jawab atau latihan dulu?",
  "Kira-kira apa yang paling penting dibereskan sekarang?",
  "Ada draf yang butuh dipoles sebelum dikirim?",
  "Sore ini kita mau bahas hal serius atau santai?",
] as const;

export const MALAM_GREETINGS: readonly string[] = [
  "Ada yang mau dibahas malam ini?",
  "Mau bereskan apa sebelum istirahat?",
  "Apa yang bisa kita pecahkan malam ini?",
  "Mau mulai obrolan dari topik apa?",
  "Ada tugas atau proyek yang masih perlu diselesaikan?",
  "Lagi nyicil persiapan buat besok?",
  "Mau bedah bacaan, PDF, atau artikel santai malam ini?",
  "Ada ide malam yang sayang kalau langsung lupa?",
  "Butuh teman berpikir buat menyusun rencana?",
  "Mau review materi atau latihan pertanyaan dulu?",
  "Ada bagian yang masih bikin bingung hari ini?",
  "Mau nulis, ngoding, atau sekadar cari referensi?",
  "Hal apa yang pengin kamu pahami lebih dalam malam ini?",
  "Coba lempar satu topik, kita bahas sampai tuntas.",
  "Ada hal penting yang mau dicek ulang malam ini?",
] as const;

export const DINI_HARI_GREETINGS: readonly string[] = [
  "Masih begadang? Ada yang bisa dibantu?",
  "Lagi kejar deadline atau cari inspirasi?",
  "Ada hal penting yang mau dibereskan dulu?",
  "Tenang, kita kerjakan pelan-pelan—mulai dari mana?",
  "Suasana lagi tenang, enak buat bahas topik apa?",
  "Masih melek di jam segini—lagi ngerjain sesuatu yang penting?",
  "Butuh bantuan cepat biar bisa segera istirahat?",
  "Ada ide tengah malam yang tiba-tiba muncul?",
  "Mau ringkas bacaan biar tugasnya cepat kelar?",
  "Kalau lagi buntu, lempar saja ke sini—kita cari jalannya.",
  "Mau lanjutin revisi atau nulis draf dulu?",
  "Ada bug, tugas, atau materi yang belum ketemu solusinya?",
  "Yuk cicil satu per satu biar cepat beres.",
  "Apa yang bikin kamu masih terjaga malam ini?",
  "Langsung tulis saja butuhnya apa, biar cepat selesai.",
] as const;

export const UNIVERSAL_GREETINGS: readonly string[] = [
  "Mau mulai dari pertanyaan yang mana dulu?",
  "Ada tantangan apa yang mau kita bongkar bareng?",
  "Tulis saja apa yang lagi kamu butuhkan.",
  "Mau cari jawaban cepat atau bedah sampai detail?",
  "Ada topik baru yang lagi pengin kamu pelajari?",
  "Butuh bantuan menyusun argumen atau analisis?",
  "Ada file, link, atau catatan yang mau dibedah?",
  "Kira-kira kita mau bikin apa hari ini?",
  "Ada hal rumit yang mau kita sederhanakan?",
  "Mau diskusi ide, cek tulisan, atau cari solusi?",
  "Apa satu hal yang paling ingin kamu selesaikan sekarang?",
  "Mulai dari satu kalimat saja, nanti kita kembangkan bareng.",
  "Ada pertanyaan spesifik yang lagi dicari jawabannya?",
  "Siap bantu—mau fokus ke topik apa sekarang?",
  "Ceritakan saja konteksnya, kita cari langkah terbaiknya.",
] as const;

const SLOT_GREETING_MAP: Record<GreetingTimeSlot, readonly string[]> = {
  pagi: PAGI_GREETINGS,
  siang: SIANG_GREETINGS,
  sore: SORE_GREETINGS,
  malam: MALAM_GREETINGS,
  dini_hari: DINI_HARI_GREETINGS,
};

export function getGreetingTimeSlotByHour(hour: number): GreetingTimeSlot {
  if (hour >= 4 && hour < 11) return "pagi";
  if (hour >= 11 && hour < 15) return "siang";
  if (hour >= 15 && hour < 18) return "sore";
  if (hour >= 18 && hour <= 23) return "malam";
  return "dini_hari";
}

export function getGreetingPrefixByHour(hour: number): GreetingPrefix {
  const slot = getGreetingTimeSlotByHour(hour);
  if (slot === "pagi") return "Selamat pagi";
  if (slot === "siang") return "Selamat siang";
  if (slot === "sore") return "Selamat sore";
  return "Selamat malam";
}

function readRecentGreetings(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(RECENT_GREETINGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string" && item.length > 0);
  } catch {
    return [];
  }
}

function writeRecentGreetings(items: string[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      RECENT_GREETINGS_STORAGE_KEY,
      JSON.stringify(items.slice(-MAX_RECENT_GREETINGS))
    );
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

/**
 * Picks a random greeting sentence from the 30 active candidates
 * (15 active time-slot sentences + 15 universal sentences), avoiding the last 15 shown sentences.
 */
export function pickNonRepeatingGreetingSentence(hour: number): string {
  const slot = getGreetingTimeSlotByHour(hour);
  const candidates = [...SLOT_GREETING_MAP[slot], ...UNIVERSAL_GREETINGS];
  let recent = readRecentGreetings();
  const recentSet = new Set(recent);

  let available = candidates.filter((sentence) => !recentSet.has(sentence));
  if (available.length === 0) {
    const lastShown = recent.length > 0 ? [recent[recent.length - 1]] : [];
    recent = lastShown;
    const lastSet = new Set(lastShown);
    available = candidates.filter((sentence) => !lastSet.has(sentence));
    if (available.length === 0) {
      available = candidates;
    }
  }

  const chosen = available[Math.floor(Math.random() * available.length)] || candidates[0];
  writeRecentGreetings([...recent.filter((s) => s !== chosen), chosen]);
  return chosen;
}

export interface AccountProfileLike {
  username?: string | null;
  display_name?: string | null;
  full_name?: string | null;
  name?: string | null;
}

export interface AccountUserLike {
  email?: string | null;
  user_metadata?: Record<string, unknown> | null;
}

function capitalizeWords(raw: string): string {
  if (!raw) return "";
  return raw
    .trim()
    .split(/\s+/)
    .map((word) => {
      if (!word) return "";
      const hasInternalUpper = /[A-Z]/.test(word.slice(1));
      const hasLower = /[a-z]/.test(word);
      if (hasInternalUpper && hasLower) {
        return word.charAt(0).toUpperCase() + word.slice(1);
      }
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}

export function formatEmailPrefixToUsername(rawEmailOrPrefix: string): string {
  const prefix = (rawEmailOrPrefix || "").split("@")[0] || "";
  if (/^axi[a-z]{3}myid$/i.test(prefix.trim())) {
    return "Axiova";
  }
  // Replace separators with spaces, strip excess symbols/trailing numbers if letters exist
  const lettersOnly = prefix
    .replace(/[._+-]+/g, " ")
    .replace(/[^a-zA-Z\u00C0-\u024F\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (lettersOnly.length >= 2) {
    return capitalizeWords(lettersOnly);
  }
  const alnumCleaned = prefix
    .replace(/[^a-zA-Z0-9\u00C0-\u024F]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (alnumCleaned.length >= 2) {
    return capitalizeWords(alnumCleaned);
  }
  return "Pengguna";
}

function pickNonEmailString(...candidates: unknown[]): string {
  for (const item of candidates) {
    if (typeof item === "string") {
      const trimmed = item.replace(/\s+/g, " ").trim();
      if (trimmed && !trimmed.includes("@") && trimmed !== "Alex Vance") {
        return trimmed;
      }
    }
  }
  return "";
}

/**
 * Unified Account Username / Display Name resolver (used across Sidebar bottom card & Home Greeting):
 * 1. `profile?.username` || `user?.user_metadata?.username` || `user?.user_metadata?.user_name`
 * 2. `profile?.display_name` || `profile?.full_name` || `profile?.name`
 * 3. `user?.user_metadata?.display_name` || `user?.user_metadata?.full_name` || `user?.user_metadata?.name`
 * 4. Formatted local-part before `@` of `user.email` (cleaned symbols + capitalized words)
 * Never returns raw email containing `@`. Returns `"Mode Tamu"` when not authenticated.
 */
export function getAccountUsername(params: {
  user?: AccountUserLike | null;
  profile?: AccountProfileLike | null;
}): string {
  const { user, profile } = params;
  if (!user) {
    return "Mode Tamu";
  }

  const meta =
    user.user_metadata && typeof user.user_metadata === "object"
      ? user.user_metadata
      : undefined;

  // Priority 1: explicit username
  const p1 = pickNonEmailString(profile?.username, meta?.username, meta?.user_name);
  if (p1) return capitalizeWords(p1);

  // Priority 2: profile / saved settings display name
  const p2 = pickNonEmailString(profile?.display_name, profile?.full_name, profile?.name);
  if (p2) return capitalizeWords(p2);

  // Priority 3: OAuth / Supabase user_metadata display/full name
  const p3 = pickNonEmailString(meta?.display_name, meta?.full_name, meta?.name);
  if (p3) return capitalizeWords(p3);

  // Priority 4: clean formatted email prefix before `@`
  const email = typeof user.email === "string" ? user.email.trim() : "";
  if (email) {
    if (email.toLowerCase().endsWith("@axiova.my.id") && /^support|info|team|admin$/i.test(email.split("@")[0] || "")) {
      return "Axiova";
    }
    return formatEmailPrefixToUsername(email);
  }

  return "Pengguna";
}

/**
 * Extracts the first word of an authenticated user's resolved username for greeting.
 * Never returns `"Mode Tamu"` or `"Pengguna"`. Allows real account usernames (including `"Axiova"`).
 */
export function getGreetingDisplayFirstWord(
  username: string | null | undefined,
  isAuthenticated: boolean
): string | null {
  if (!isAuthenticated || !username) return null;
  const cleaned = username.replace(/\s+/g, " ").trim();
  if (!cleaned || cleaned.includes("@")) return null;
  const lowerFull = cleaned.toLowerCase();
  if (lowerFull === "mode tamu" || lowerFull === "pengguna") {
    return null;
  }
  const firstWord = cleaned.split(/\s+/)[0] || "";
  const lowerFirst = firstWord.toLowerCase();
  if (!firstWord || lowerFirst === "mode" || lowerFirst === "pengguna") {
    return null;
  }
  return firstWord;
}

/**
 * Formats the complete real-time greeting string:
 * - Authenticated: `Selamat [pagi/siang/sore/malam], [Username]. [Kalimat]`
 * - Guest Mode: `Selamat [pagi/siang/sore/malam]. [Kalimat]`
 */
export function composeRealtimeGreeting(params: {
  prefix: GreetingPrefix;
  sentence: string;
  username?: string | null;
  isAuthenticated: boolean;
}): string {
  const firstWord = getGreetingDisplayFirstWord(params.username, params.isAuthenticated);
  if (firstWord) {
    return `${params.prefix}, ${firstWord}. ${params.sentence}`;
  }
  return `${params.prefix}. ${params.sentence}`;
}
