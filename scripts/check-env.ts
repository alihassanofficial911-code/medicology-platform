import fs from "node:fs";
import path from "node:path";

const file = path.join(process.cwd(), ".env.local");
if (!fs.existsSync(file)) {
  console.log("✗ .env.local غير موجود");
  process.exit(1);
}

const raw = fs.readFileSync(file);
const hasBom = raw[0] === 0xef && raw[1] === 0xbb && raw[2] === 0xbf;
const env: Record<string, string> = {};
for (const line of raw.toString("utf8").replace(/^\uFEFF/, "").split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=(.*)$/);
  if (m) env[m[1]] = m[2];
}

let failed = false;
const check = (name: string, ok: boolean, why: string) => {
  console.log(`${ok ? "✓" : "✗"} ${name}${ok ? "" : " — " + why}`);
  if (!ok) failed = true;
};
const clean = (v?: string) => !!v && v === v.trim() && !/^["']|["']$/.test(v);
const jwtRole = (k: string) => {
  try {
    return JSON.parse(Buffer.from(k.split(".")[1], "base64url").toString()).role as string;
  } catch {
    return undefined;
  }
};

check("ترميز الملف UTF-8 بدون BOM", !hasBom, "احفظ الملف بدون BOM");

const URL_ = env.NEXT_PUBLIC_SUPABASE_URL;
const ANON = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const SERVICE = env.SUPABASE_SERVICE_ROLE_KEY;
const REF = env.SUPABASE_STAGING_PROJECT_REF;
const DB = env.SUPABASE_DB_URL;

for (const [name, v] of Object.entries({
  NEXT_PUBLIC_SUPABASE_URL: URL_,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: ANON,
  SUPABASE_SERVICE_ROLE_KEY: SERVICE,
  SUPABASE_STAGING_PROJECT_REF: REF,
})) {
  check(`${name} موجود وبلا مسافات أو اقتباس`, clean(v), "فارغ أو فيه مسافات/علامات اقتباس");
}

const m = URL_?.match(/^https:\/\/([a-z0-9]+)\.supabase\.co\/?$/);
check("صيغة الرابط https://<ref>.supabase.co", !!m, "صيغة غير صحيحة");
check("ref الرابط يطابق SUPABASE_STAGING_PROJECT_REF", !!m && m[1] === REF, "غير مطابق، تأكد أنه المشروع التجريبي");

if (ANON) {
  const okFmt = ANON.startsWith("sb_publishable_") || ANON.startsWith("eyJ");
  check("صيغة المفتاح العام", okFmt, "لا يبدو مفتاحاً عاماً");
  if (ANON.startsWith("eyJ")) check("المفتاح العام دوره anon", jwtRole(ANON) === "anon", "قد يكون مفتاحاً سرياً ملصوقاً بالخطأ");
}
if (SERVICE) {
  const okFmt = SERVICE.startsWith("sb_secret_") || SERVICE.startsWith("eyJ");
  check("صيغة المفتاح السري", okFmt, "لا يبدو مفتاحاً سرياً");
  if (SERVICE.startsWith("eyJ")) check("المفتاح السري دوره service_role", jwtRole(SERVICE) === "service_role", "قد يكون المفتاح العام ملصوقاً بالخطأ");
}
check("المفتاح العام والسري مختلفان", !!ANON && !!SERVICE && ANON !== SERVICE, "نفس القيمة");

const leaked = Object.entries(env).filter(([k, v]) => k.startsWith("NEXT_PUBLIC_") && v && v === SERVICE);
check("المفتاح السري غير مكرر تحت NEXT_PUBLIC_", leaked.length === 0, "موجود تحت: " + leaked.map(([k]) => k).join(", "));

if (DB) check("SUPABASE_DB_URL صيغة صحيحة", /^postgres(ql)?:\/\//.test(DB), "يجب أن يبدأ بـ postgresql://");

console.log(failed ? "\nالنتيجة: فشل" : "\nالنتيجة: نجح");
process.exit(failed ? 1 : 0);