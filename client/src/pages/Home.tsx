/*
  Design: V2 — 취준생을 위한 외국계 취업 완벽 가이드
  Approach: Dry-goods first, Immersive Translate as natural companion
  Each Step = 독립적 취준 지식 + IT가 자연스럽게 해결
  UTM source: kol_jobseeker
*/

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Check, X, ChevronDown, ChevronUp, ExternalLink, Shield, Zap,
  FileText, Globe, BookOpen, Sparkles, Lock, ArrowRight,
  Search, Briefcase, Languages, MessageSquare, GraduationCap,
  Lightbulb, Star, ChevronRight, Gift, Video, Mail, Mic,
  Monitor, Users, Building2, PenTool, Target, Award, Clock,
  AlertCircle, TrendingUp, UserCheck, Phone, Camera
} from "lucide-react";

// ── Analytics helper (Umami) ──
function trackEvent(name: string, data?: Record<string, string | number>) {
  try {
    if (typeof window !== "undefined" && (window as any).umami) {
      (window as any).umami.track(name, data);
    }
  } catch { /* silently ignore */ }
}

// ── Scroll depth tracker ──
function useScrollDepthTracker() {
  const tracked = useRef(new Set<number>());
  useEffect(() => {
    const milestones = [25, 50, 75, 100];
    const handler = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = Math.round((scrollTop / docHeight) * 100);
      for (const m of milestones) {
        if (pct >= m && !tracked.current.has(m)) {
          tracked.current.add(m);
          trackEvent("scroll_depth", { depth: m });
        }
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
}

// ── Asset URLs ──
const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663402005199/VFNaN8wuaSe5mrA7yxWtac/jobseeker-hero-banner-nBMnCTWuE25vvpiENErZKR.webp";
const CTA_BG_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663402005199/VFNaN8wuaSe5mrA7yxWtac/jobseeker-cta-gradient-2B5ouKEDbL7h7M7BWTBYhv.webp";
const GLASSDOOR_IMG = "/manus-storage/linkedin-screenshot_ac6f093a.webp";
const YOUTUBE_IMG = "/manus-storage/youtube-subtitle_b743e3cb.png";
const ZOOM_IMG = "/manus-storage/meeting-translate_f283a681.gif";
const RESUME_IMG = "/manus-storage/input-translate_b76fe32b.gif";

// ── Scroll fade-in hook ──
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, className: `transition-all duration-700 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}` };
}

// ── Expandable section component ──
function Expandable({ title, children, defaultOpen = false, icon, trackName }: { title: string; children: React.ReactNode; defaultOpen?: boolean; icon?: React.ReactNode; trackName?: string }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-border rounded-xl overflow-hidden bg-white/80 backdrop-blur-sm">
      <button
        onClick={() => { setOpen(!open); if (!open && trackName) trackEvent("expand_section", { section: trackName }); }}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-navy-light/30 transition-colors"
      >
        <span className="flex items-center gap-2.5 font-semibold text-[15px]">
          {icon}
          {title}
        </span>
        {open ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
      </button>
      {open && <div className="px-5 pb-5 text-[14px] leading-relaxed text-muted-foreground">{children}</div>}
    </div>
  );
}

// ── Screenshot component with click-to-zoom ──
function Screenshot({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  const [zoomed, setZoomed] = useState(false);
  return (
    <>
      <figure className="my-4 cursor-pointer group mx-auto max-w-full" onClick={() => setZoomed(true)}>
        <div className="rounded-xl overflow-hidden border border-border shadow-sm group-hover:shadow-md transition-shadow">
          <img src={src} alt={alt} className="w-full" loading="lazy" />
        </div>
        <figcaption className="text-[11px] text-muted-foreground text-center mt-2">{caption}</figcaption>
      </figure>
      {zoomed && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 cursor-pointer" onClick={() => setZoomed(false)}>
          <img src={src} alt={alt} className="max-w-full max-h-full object-contain rounded-lg shadow-2xl" />
        </div>
      )}
    </>
  );
}

// ── Step header component ──
function StepHeader({ step, title, subtitle, accent = false }: { step: string; title: string; subtitle: string; accent?: boolean }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-3 mb-2">
        <span className={`inline-flex items-center justify-center w-9 h-9 rounded-full text-white text-sm font-bold shrink-0 ${accent ? "bg-gradient-to-br from-navy to-amber shadow-lg shadow-navy/20" : "bg-navy"}`}>
          {step}
        </span>
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground leading-tight">{title}</h2>
          <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}

// ── Dry-goods card ──
function DryGoodsCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white/90 border border-border rounded-xl p-5">
      <div className="flex items-center gap-2 mb-3">
        {icon}
        <h3 className="text-sm font-bold text-foreground">{title}</h3>
      </div>
      <div className="text-[13px] leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}

// ── Tool bridge — natural transition to IT ──
function ToolBridge({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-5 bg-gradient-to-r from-navy-light/50 to-amber-light/30 border border-navy/15 rounded-xl p-5">
      <div className="flex items-center gap-2 mb-2">
        <Zap className="w-4 h-4 text-amber" />
        <p className="text-xs font-bold text-foreground">💡 이걸 더 쉽게 하는 방법</p>
      </div>
      <div className="text-[13px] leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}

// ── Main Page ──
export default function Home() {
  const s0 = useFadeIn();
  const s1 = useFadeIn();
  const s2 = useFadeIn();
  const s3 = useFadeIn();
  const s4 = useFadeIn();
  const s5 = useFadeIn();
  const sMidCta = useFadeIn();
  const sPricing = useFadeIn();
  const sPrivacy = useFadeIn();
  const sInstall = useFadeIn();
  const sCta = useFadeIn();

  useScrollDepthTracker();
  useEffect(() => { trackEvent("page_view", { page: "jobseeker_guide_v2" }); }, []);

  const onLinkClick = useCallback((eventName: string, data?: Record<string, string>) => {
    trackEvent(eventName, data);
  }, []);

  return (
    <div className="min-h-screen bg-warm-white">
      {/* ── HERO SECTION ── */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-warm-white/60 via-warm-white/80 to-warm-white" />
        </div>
        <div className="relative container pt-12 pb-16 sm:pt-16 sm:pb-20">
          {/* Branding */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center text-white font-bold text-sm">💼</div>
            <div>
              <p className="text-sm font-semibold text-foreground">취준생을 위한 외국계 취업 가이드</p>
              <p className="text-xs text-muted-foreground">채용 프로세스부터 면접 전략, 실전 도구까지</p>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight text-foreground mb-4">
            외국계 가고 싶은데<br />
            영어가 걸린다면,<br />
            <span className="text-navy">이 가이드 하나면 끝</span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-lg mb-6">
            채용 프로세스 이해, 영문 이력서 작성법, 면접 빈출 질문 TOP 7, 실시간 통역 면접까지.
            외국계 취업 준비의 <strong className="text-foreground">A to Z</strong>를 정리했어요.
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {["외국계 채용 프로세스 5단계", "면접 빈출 질문 + 답변법", "영어 면접 실시간 통역", "AI Reply 회신 초안 생성", "기본 기능 무료"].map((tag) => (
              <span key={tag} className="px-3 py-1.5 rounded-full bg-navy-light text-navy text-xs font-medium">
                {tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <a
            href="https://immersivetranslate.com/ko/?utm_source=kol_jobseeker&utm_medium=resource_pack"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onLinkClick("cta_click", { location: "hero", type: "install" })}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-navy text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-navy/20"
          >
            무료로 시작하기 <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </header>

      {/* ── MAIN CONTENT ── */}
      <main className="container pb-20">

        {/* ── TRIAL CODE BANNER ── */}
        <section className="mt-10">
          <div className="bg-gradient-to-r from-amber-light/80 to-navy-light/60 border border-amber/30 rounded-2xl p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-amber flex items-center justify-center shrink-0">
                <Gift className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-foreground mb-1">🎁 크리에이터에게 받은 코드가 있으신가요?</p>
                <p className="text-xs text-muted-foreground mb-3">
                  이 가이드를 공유한 크리에이터가 <strong className="text-foreground">Pro 1주일 무료 체험 코드</strong>(추첨 5명)와 <strong className="text-foreground">10% 할인 코드</strong>를 제공하고 있어요. 코드를 받으셨다면 아래에서 바로 입력하세요!
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="https://immersivetranslate.com/ko/exchange/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onLinkClick("cta_click", { location: "trial_banner", type: "pro_trial" })}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber text-white text-xs font-semibold hover:opacity-90 transition-opacity"
                  >
                    받은 코드 입력하기 <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-xs text-muted-foreground mt-2">💡 코드가 없어도 괜찮아요! 기본 기능(웹페이지 번역, YouTube 자막, 기본 회의 자막)은 <strong className="text-foreground">무료</strong>로 사용할 수 있어요.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── OVERVIEW: 가이드 구성 ── */}
        <section ref={s0.ref} className={`${s0.className} mt-14`}>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">📋 이 가이드의 구성</h2>
          <p className="text-sm text-muted-foreground mb-6">
            외국계 취업 준비의 전 과정을 5단계로 나누고, 각 단계에서 알아야 할 핵심 지식과 실전 도구를 정리했어요.
          </p>

          <div className="space-y-2.5">
            {[
              { step: "1", title: "기업 리서치", desc: "채용 프로세스 이해 + JD 분석법", icon: <Search className="w-4 h-4" />, anchor: "step-1" },
              { step: "2", title: "서류 준비", desc: "영문 이력서 작성법 + Action Verb", icon: <PenTool className="w-4 h-4" />, anchor: "step-2" },
              { step: "3", title: "면접 준비", desc: "빈출 질문 TOP 7 + STAR 기법", icon: <Target className="w-4 h-4" />, anchor: "step-3" },
              { step: "4", title: "영어 면접 실전 ⭐", desc: "화상 면접 세팅 + 실시간 통역", icon: <Mic className="w-4 h-4" />, accent: true, anchor: "step-4" },
              { step: "5", title: "입사 후 적응", desc: "업무 영어 필수 표현 + 회의 생존법", icon: <Building2 className="w-4 h-4" />, anchor: "step-5" },
            ].map((item) => (
              <button
                key={item.step}
                onClick={() => {
                  const el = document.getElementById(item.anchor);
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  trackEvent("nav_step_click", { step: item.step });
                }}
                className={`w-full flex items-center gap-4 rounded-xl p-4 border transition-colors text-left cursor-pointer ${item.accent ? "bg-navy-light/40 border-navy/30 hover:bg-navy-light/60" : "bg-white/80 border-border hover:bg-navy-light/20"}`}
              >
                <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-white text-sm font-bold shrink-0 ${item.accent ? "bg-gradient-to-br from-navy to-amber" : "bg-navy/80"}`}>
                  {item.step}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    {item.icon}
                    <p className="text-sm font-semibold text-foreground">{item.title}</p>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
              </button>
            ))}
          </div>
        </section>

        {/* ── PAIN POINT ── */}
        <section ref={s1.ref} className={`${s1.className} mt-16`}>
          <div className="bg-amber-light/60 border border-amber/20 rounded-xl p-5 mb-4">
            <p className="text-sm font-semibold text-foreground mb-3">😩 혹시 이런 경험 있지 않나요?</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                ["외국계 JD(채용공고) 읽는 것부터 ", "막막함"],
                ["Glassdoor 리뷰 읽고 싶은데 영어라 ", "포기"],
                ["영문 이력서 어떻게 쓰는지 ", "감도 안 잡힘"],
                ["영어 면접 생각만 해도 ", "식은땀"],
                ["면접관이 빠르게 말하면 ", "멘붕"],
                ["합격해도 영어 회의에서 ", "입이 안 떨어짐"],
              ].map(([prefix, bold], i) => (
                <li key={i} className="flex items-start gap-2">
                  <X className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                  <span>{prefix}<strong className="text-foreground">{bold}</strong></span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-navy-light/40 border border-navy/20 rounded-xl p-5">
            <p className="text-sm text-foreground leading-relaxed">
              💡 이 가이드는 <strong className="text-navy">외국계 취업에 필요한 실전 지식</strong>과
              <strong className="text-navy"> 영어 장벽을 낮추는 도구</strong>를 함께 정리했어요.
              면접 빈출 질문, 이력서 작성법 같은 핵심 취준 지식은 물론,
              실시간 통역 같은 실전 도구까지 — 이 가이드 하나로 외국계 취업 준비를 시작할 수 있어요.
            </p>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            STEP 1: 기업 리서치
        ══════════════════════════════════════════════ */}
        <section id="step-1" ref={s2.ref} className={`${s2.className} mt-20`}>
          <StepHeader step="1" title="기업 리서치 — 외국계 기업 제대로 알기" subtitle="지원 전에 반드시 알아야 할 것들" />

          {/* 干货: 외국계 vs 한국계 */}
          <DryGoodsCard icon={<Building2 className="w-4 h-4 text-navy" />} title="외국계 vs 한국계, 뭐가 다를까?">
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse mt-2">
                <thead>
                  <tr className="border-b-2 border-navy/20">
                    <th className="text-left py-2 pr-3 font-bold text-foreground">항목</th>
                    <th className="text-left py-2 pr-3 font-bold text-navy">외국계</th>
                    <th className="text-left py-2 font-bold text-foreground">한국계</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["채용 방식", "수시 채용 (포지션 오픈 시)", "공채 + 수시"],
                    ["이력서", "영문 Resume 1-2장, 사진 없음", "이력서 + 자기소개서"],
                    ["면접", "Behavioral + Case 중심", "인적성 + 면접"],
                    ["연봉", "개별 협상 (같은 직급도 다름)", "호봉제/밴드제"],
                    ["문화", "수평적, 직급 호칭 없음", "위계적, 직급 중시"],
                    ["평가", "성과 기반 (KPI)", "연공서열 + 성과"],
                  ].map(([item, foreign, korean], i) => (
                    <tr key={i} className="border-b border-border/50">
                      <td className="py-2 pr-3 font-medium text-foreground">{item}</td>
                      <td className="py-2 pr-3 text-navy">{foreign}</td>
                      <td className="py-2">{korean}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DryGoodsCard>

          {/* 干货: 채용 프로세스 */}
          <div className="mt-4">
            <DryGoodsCard icon={<TrendingUp className="w-4 h-4 text-navy" />} title="외국계 채용 프로세스 5단계">
              <div className="space-y-3 mt-2">
                {[
                  { num: "1", title: "서류 전형", desc: "영문 Resume + Cover Letter 제출. ATS(지원자 추적 시스템)를 통과해야 하므로 JD 키워드를 반드시 포함시키세요.", time: "1~2주" },
                  { num: "2", title: "Phone Screening", desc: "HR 담당자와 15~30분 전화/화상 통화. 기본 자격, 연봉 기대치, 비자 상태 등을 확인해요.", time: "30분" },
                  { num: "3", title: "직무 면접", desc: "Hiring Manager가 직접 진행. 구체적인 프로젝트 경험, 문제 해결 과정, 성과 수치를 물어봐요.", time: "1~2시간" },
                  { num: "4", title: "컬처핏 면접", desc: "팀원/다부서와의 면접. 팀워크, 갈등 해결, 리더십 경험을 확인해요. 회사 핵심 가치와의 부합이 핵심!", time: "1~2시간" },
                  { num: "5", title: "오퍼 & 협상", desc: "공식 오퍼 레터를 받으면 연봉/복리후생 협상이 가능해요. 시장 데이터를 기반으로 논리적으로 요청하세요.", time: "1~2주" },
                ].map((stage) => (
                  <div key={stage.num} className="flex gap-3">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-navy/10 text-navy text-xs font-bold shrink-0 mt-0.5">{stage.num}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-xs font-bold text-foreground">{stage.title}</p>
                        <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">⏱ {stage.time}</span>
                      </div>
                      <p className="text-xs mt-0.5">{stage.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </DryGoodsCard>
          </div>

          {/* 干货: JD 분석법 */}
          <div className="mt-4">
            <DryGoodsCard icon={<Search className="w-4 h-4 text-navy" />} title="JD(Job Description) 분석하는 법">
              <p className="mb-3">채용공고를 그냥 읽지 말고, <strong className="text-foreground">키워드를 추출</strong>하세요. 이 키워드가 이력서와 면접 답변의 뼈대가 돼요.</p>
              <div className="bg-navy-light/20 rounded-lg p-4 text-xs space-y-2">
                <p><strong className="text-foreground">📌 "Requirements" 섹션</strong> → 필수 역량. 이력서에 반드시 포함</p>
                <p><strong className="text-foreground">📌 "Nice to have" 섹션</strong> → 우대 사항. 있으면 어필 포인트</p>
                <p><strong className="text-foreground">📌 "Responsibilities" 섹션</strong> → 실제 업무. 면접에서 "이 업무를 어떻게 할 것인가" 질문 대비</p>
                <p><strong className="text-foreground">📌 반복되는 단어</strong> → 회사가 가장 중시하는 역량 (예: "collaboration"이 3번 나오면 팀워크 강조)</p>
              </div>
              <p className="mt-3 text-xs">
                <strong className="text-foreground">어디서 찾나:</strong> LinkedIn Jobs, Glassdoor, PeopleNJob, JobKorea(외국계 필터), 원티드
              </p>
            </DryGoodsCard>
          </div>

          {/* IT 자연 연결 */}
          <ToolBridge>
            <p className="mb-3">
              근데 Glassdoor 리뷰나 LinkedIn JD가 전부 영어라 읽기 힘들죠?
              <strong className="text-foreground"> Immersive Translate</strong>를 설치하면 영어 사이트를 <strong className="text-foreground">한영 대조</strong>로 바로 읽을 수 있어요.
              원문과 번역을 동시에 보니까, 전문 용어도 놓치지 않아요.
            </p>
            <Screenshot src={GLASSDOOR_IMG} alt="LinkedIn 직무 공고 한영 대조 번역" caption="LinkedIn JD를 한영 대조로 읽는 모습 — 영어 원문과 한국어 번역을 동시에 (클릭하면 확대)" />
            <div className="flex flex-wrap items-center gap-3 mt-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/80 text-xs font-medium text-navy">
                <Globe className="w-3 h-3" /> 웹페이지 번역: 무료
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/80 text-xs font-medium text-navy">
                <FileText className="w-3 h-3" /> PDF 번역 (기업 보고서): 무료
              </span>
            </div>
          </ToolBridge>
        </section>

        {/* ══════════════════════════════════════════════
            STEP 2: 서류 준비
        ══════════════════════════════════════════════ */}
        <section id="step-2" ref={s3.ref} className={`${s3.className} mt-20`}>
          <StepHeader step="2" title="서류 준비 — 외국계가 원하는 이력서" subtitle="한국식 이력서와는 완전히 달라요" />

          {/* 干货: Resume vs 이력서 */}
          <DryGoodsCard icon={<FileText className="w-4 h-4 text-navy" />} title="영문 Resume, 이렇게 쓰세요">
            <div className="space-y-3 mt-1">
              <div className="bg-navy-light/20 rounded-lg p-4">
                <p className="text-xs font-bold text-foreground mb-2">📏 기본 규칙</p>
                <ul className="space-y-1 text-xs">
                  <li className="flex items-start gap-2"><Check className="w-3.5 h-3.5 text-sage mt-0.5 shrink-0" /><span><strong>1~2페이지</strong>로 제한 (신입은 1페이지 권장)</span></li>
                  <li className="flex items-start gap-2"><Check className="w-3.5 h-3.5 text-sage mt-0.5 shrink-0" /><span><strong>사진, 나이, 성별 기재 안 함</strong> (차별 방지 원칙)</span></li>
                  <li className="flex items-start gap-2"><Check className="w-3.5 h-3.5 text-sage mt-0.5 shrink-0" /><span><strong>성과 중심</strong>으로 작성 (업무 나열 X → 결과 수치 O)</span></li>
                  <li className="flex items-start gap-2"><Check className="w-3.5 h-3.5 text-sage mt-0.5 shrink-0" /><span><strong>JD 키워드</strong>를 이력서에 자연스럽게 포함 (ATS 통과 필수)</span></li>
                </ul>
              </div>

              <div>
                <p className="text-xs font-bold text-foreground mb-2">✍️ Action Verb로 시작하세요</p>
                <p className="text-xs mb-2">외국계 이력서의 핵심은 <strong className="text-foreground">Action Verb(동사)로 시작하는 성과 문장</strong>이에요.</p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-red-50 rounded-lg p-3">
                    <p className="text-[10px] font-bold text-red-500 mb-1">❌ 이렇게 쓰지 마세요</p>
                    <p className="text-[11px] text-muted-foreground">"마케팅 업무를 담당했습니다"</p>
                    <p className="text-[11px] text-muted-foreground">"매출 증가에 기여했습니다"</p>
                  </div>
                  <div className="bg-sage-light/50 rounded-lg p-3">
                    <p className="text-[10px] font-bold text-sage mb-1">✅ 이렇게 쓰세요</p>
                    <p className="text-[11px] text-muted-foreground">"<strong>Led</strong> digital marketing campaigns, increasing revenue by <strong>30%</strong>"</p>
                    <p className="text-[11px] text-muted-foreground">"<strong>Managed</strong> a team of 5 to deliver project 2 weeks ahead of schedule"</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-foreground mb-2">📝 자주 쓰이는 Action Verb 모음</p>
                <div className="flex flex-wrap gap-1.5">
                  {["Led", "Managed", "Developed", "Achieved", "Increased", "Reduced", "Implemented", "Designed", "Launched", "Optimized", "Coordinated", "Analyzed", "Delivered", "Streamlined", "Negotiated"].map((verb) => (
                    <span key={verb} className="px-2 py-0.5 rounded bg-navy-light/40 text-navy text-[11px] font-medium">{verb}</span>
                  ))}
                </div>
              </div>
            </div>
          </DryGoodsCard>

          {/* 干货: Cover Letter */}
          <div className="mt-4">
            <DryGoodsCard icon={<Mail className="w-4 h-4 text-navy" />} title="Cover Letter 구조">
              <div className="space-y-2 mt-1">
                {[
                  { part: "Opening", desc: "지원 포지션 + 어떻게 알게 되었는지 + 한 줄 자기 소개" },
                  { part: "Why This Company", desc: "회사에 대해 조사한 내용 + 왜 이 회사에서 일하고 싶은지" },
                  { part: "Why Me", desc: "JD 요구사항과 매칭되는 나의 경험/성과 (STAR 활용)" },
                  { part: "Closing", desc: "면접 기회 요청 + 감사 인사 + 연락처" },
                ].map((item) => (
                  <div key={item.part} className="flex gap-3 items-start">
                    <span className="px-2 py-0.5 rounded bg-amber-light/60 text-amber text-[10px] font-bold shrink-0 mt-0.5">{item.part}</span>
                    <p className="text-xs">{item.desc}</p>
                  </div>
                ))}
              </div>
            </DryGoodsCard>
          </div>

          {/* IT 자연 연결 */}
          <ToolBridge>
            <p className="mb-3">
              한국어로 먼저 정리하고 영어로 옮기고 싶다면?
              Immersive Translate의 <strong className="text-foreground">입력 번역</strong> 기능을 사용하세요.
              아무 입력창에서 한국어로 작성 → <code className="px-1.5 py-0.5 bg-white rounded text-navy font-mono text-[11px]">스페이스 3번</code> → 영어로 자동 변환돼요.
            </p>
            <Screenshot src={RESUME_IMG} alt="입력 번역 실제 동작 화면" caption="한국어로 작성 → 스페이스 3번 → 영어로 자동 변환 (클릭하면 확대)" />
            <div className="bg-white/60 rounded-lg p-3 mt-3 text-xs">
              <p className="font-semibold text-foreground mb-1">💡 이렇게 활용하세요</p>
              <ul className="space-y-1">
                <li>• LinkedIn 프로필 Summary → 한국어로 작성 → 영어로 변환</li>
                <li>• Cover Letter 초안 → 한국어로 쓰고 → 영어로 번역 → 다듬기</li>
                <li>• 채용 담당자 이메일 → 한국어로 작성 후 변환</li>
              </ul>
            </div>
            {/* AI Reply 강조 */}
            <div className="mt-4 bg-amber-light/40 border border-amber/20 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-amber" />
                <p className="text-xs font-bold text-foreground">✨ AI Reply — 영어 이메일 받았을 때 회신 초안 자동 생성 (Pro)</p>
              </div>
              <p className="text-xs text-muted-foreground mb-2">
                채용 담당자에게 영어 이메일이 왔는데 어떻게 답장해야 할지 막막하다면?
                Immersive Translate의 <strong className="text-foreground">AI Reply</strong> 기능으로
                <strong className="text-foreground"> 페이지를 떠나지 않고</strong> 바로 한국어로 내용을 파악하고, 영어 회신 초안까지 자동으로 생성할 수 있어요.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                <div className="bg-white/70 rounded-lg p-2.5 text-center">
                  <p className="font-semibold text-foreground">① 영어 이메일 수신</p>
                  <p className="text-muted-foreground mt-0.5">Gmail/Outlook 등 어디서든</p>
                </div>
                <div className="bg-white/70 rounded-lg p-2.5 text-center">
                  <p className="font-semibold text-foreground">② 클릭 한 번으로 번역</p>
                  <p className="text-muted-foreground mt-0.5">페이지 이동 없이 즉시 한국어로</p>
                </div>
                <div className="bg-white/70 rounded-lg p-2.5 text-center">
                  <p className="font-semibold text-foreground">③ 회신 초안 자동 생성</p>
                  <p className="text-muted-foreground mt-0.5">AI가 영어 답장 초안 작성</p>
                </div>
              </div>
              <Screenshot src="/manus-storage/ai-reply-screenshot_8aa86133.png" alt="AI Reply 실제 동작 화면" caption="AI Reply가 영어 이메일을 한국어로 번역하고 영어 회신 초안을 자동 생성하는 모습 (클릭하면 확대)" />
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs mt-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/80 font-medium text-navy">
                <Languages className="w-3 h-3" /> 입력 번역: 무료
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/80 font-medium text-amber">
                <Sparkles className="w-3 h-3" /> AI Reply (회신 초안 생성): Pro
              </span>
            </div>
          </ToolBridge>
        </section>

        {/* ══════════════════════════════════════════════
            STEP 3: 면접 준비
        ══════════════════════════════════════════════ */}
        <section id="step-3" ref={s4.ref} className={`${s4.className} mt-20`}>
          <StepHeader step="3" title="면접 준비 — 빈출 질문 + 답변 전략" subtitle="외국계 면접, 이것만 준비하면 반은 성공" />

          {/* 干货: 빈출 질문 TOP 7 */}
          <DryGoodsCard icon={<Target className="w-4 h-4 text-navy" />} title="외국계 면접 빈출 질문 TOP 7">
            <div className="space-y-3 mt-2">
              {[
                {
                  q: "Tell me about yourself",
                  ko: "자기소개를 해주세요",
                  tip: "최종 학력 → 최근 경력 → 핵심 성과 → 지원 동기 순으로, 2분 이내로 정리하세요. 지원 직무와 관련된 경험을 중심으로!",
                },
                {
                  q: "Why do you want to work for us?",
                  ko: "왜 우리 회사에 지원했나요?",
                  tip: "회사의 제품·서비스·가치관을 구체적으로 언급하세요. '대기업이니까'처럼 막연한 답변은 피하세요. Glassdoor·회사 홈페이지 사전 조사는 필수!",
                },
                {
                  q: "What are your strengths / weaknesses?",
                  ko: "강점과 약점은?",
                  tip: "강점: JD에서 요구하는 역량과 연결해서 말하세요. 약점: 극복하려는 노력을 함께 설명하세요. (예: '영어 발표가 약했지만, 매주 스터디에 참여하며 꾸준히 개선하고 있습니다')",
                },
                {
                  q: "Why should we hire you?",
                  ko: "왜 당신을 뽑아야 하나요?",
                  tip: "다른 지원자와 차별화되는 나만의 가치를 전달하세요. 구체적 성과 수치가 있으면 더 좋아요.",
                },
                {
                  q: "Tell me about a time when... (STAR)",
                  ko: "~한 경험을 말해주세요 (행동 면접)",
                  tip: "STAR 기법 활용! 아래에서 자세히 설명할게요.",
                },
                {
                  q: "Where do you see yourself in 5 years?",
                  ko: "5년 후 계획은?",
                  tip: "지원 직무와 연결된 현실적인 성장 계획을 말하세요. '언젠가 대표가 되고 싶다'처럼 막연한 답변보다는 구체적인 커리어 방향을 제시하세요.",
                },
                {
                  q: "Do you have any questions?",
                  ko: "질문 있으신가요?",
                  tip: "반드시 2~3개 미리 준비하세요. '팀이 현재 가장 집중하고 있는 과제는 무엇인가요?', '이 포지션에서 성공하기 위해 가장 중요한 역량은 무엇이라고 생각하시나요?' 같은 질문이 좋아요.",
                },
              ].map((item, i) => (
                <div key={i} className="bg-navy-light/15 rounded-lg p-4">
                  <div className="flex items-start gap-2 mb-1.5">
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-navy text-white text-[10px] font-bold shrink-0 mt-0.5">{i + 1}</span>
                    <div>
                      <p className="text-xs font-bold text-foreground">"{item.q}"</p>
                      <p className="text-[11px] text-muted-foreground">{item.ko}</p>
                    </div>
                  </div>
                  <p className="text-xs ml-7 mt-1">💡 {item.tip}</p>
                </div>
              ))}
            </div>
          </DryGoodsCard>

          {/* 干货: STAR Method */}
          <div className="mt-4">
            <DryGoodsCard icon={<Award className="w-4 h-4 text-navy" />} title="STAR 기법 — Behavioral Interview 필수 답변법">
              <p className="mb-3">외국계 면접의 핵심은 <strong className="text-foreground">Behavioral Interview(행동 면접)</strong>예요. "~한 경험을 말해주세요" 형태의 질문에 STAR 기법으로 답변하세요.</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                {[
                  { letter: "S", word: "Situation", desc: "어떤 상황이었나" },
                  { letter: "T", word: "Task", desc: "나의 역할/과제는" },
                  { letter: "A", word: "Action", desc: "구체적으로 뭘 했나" },
                  { letter: "R", word: "Result", desc: "결과는 (수치화!)" },
                ].map((s) => (
                  <div key={s.letter} className="bg-navy-light/20 rounded-lg p-3 text-center">
                    <p className="text-lg font-bold text-navy">{s.letter}</p>
                    <p className="text-[10px] font-semibold text-foreground">{s.word}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{s.desc}</p>
                  </div>
                ))}
              </div>

              <div className="bg-sage-light/40 rounded-lg p-4">
                <p className="text-xs font-bold text-foreground mb-2">📝 예시: "팀 갈등을 해결한 경험"</p>
                <div className="space-y-1.5 text-xs">
                  <p><strong className="text-navy">S:</strong> "프로젝트 마감 2주 전, 디자인팀과 개발팀 사이에 일정 갈등이 생겼습니다."</p>
                  <p><strong className="text-navy">T:</strong> "PM으로서 양쪽의 의견을 조율하고 일정을 재조정해야 했습니다."</p>
                  <p><strong className="text-navy">A:</strong> "각 팀과 1:1 미팅을 진행하고, 우선순위를 재정리해서 핵심 기능만 먼저 개발하는 방향을 제안했습니다."</p>
                  <p><strong className="text-navy">R:</strong> "결과적으로 마감일을 지키면서도 핵심 기능 100%를 출시했고, 이후 2주 내에 나머지 기능도 완료했습니다."</p>
                </div>
              </div>

              <div className="mt-3">
                <p className="text-xs font-bold text-foreground mb-2">🎯 자주 나오는 Behavioral 질문</p>
                <ul className="space-y-1 text-xs">
                  <li>• "Tell me about a time you faced a challenge" (도전 경험)</li>
                  <li>• "Describe a situation where you worked with a difficult team member" (갈등 해결)</li>
                  <li>• "Give an example of when you showed leadership" (리더십)</li>
                  <li>• "Tell me about a time you failed and what you learned" (실패 경험)</li>
                </ul>
              </div>
            </DryGoodsCard>
          </div>

          {/* 干货: 추천 YouTube 채널 */}
          <div className="mt-4">
            <DryGoodsCard icon={<Video className="w-4 h-4 text-navy" />} title="면접 준비 추천 YouTube 채널">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                <div>
                  <p className="text-xs font-bold text-foreground mb-1.5">🌍 영어 채널</p>
                  <ul className="space-y-1 text-xs">
                    <li><strong>CareerVidz</strong> — 질문별 답변 가이드 (가장 인기)</li>
                    <li><strong>Self Made Millennial</strong> — 취준생 친화적 면접 팁</li>
                    <li><strong>Andrew LaCivita</strong> — 시니어 레벨 전략</li>
                    <li><strong>Don Georgevich</strong> — STAR method 전문</li>
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground mb-1.5">🇰🇷 한국어 채널</p>
                  <ul className="space-y-1 text-xs">
                    <li><strong>소울머신</strong> — 외국계 영어 면접 전문</li>
                    <li><strong>업플라이 (Uppity)</strong> — Behavioral questions</li>
                    <li><strong>꿈푸언니</strong> — 영어 면접 시뮬레이션</li>
                  </ul>
                </div>
              </div>
            </DryGoodsCard>
          </div>

          {/* IT 자연 연결 */}
          <ToolBridge>
            <p className="mb-3">
              영어 면접 팁 영상, 한국어 자막 없는 것도 많죠?
              Immersive Translate로 <strong className="text-foreground">이중 자막</strong>(영어 + 한국어)을 켜면,
              내용 이해는 물론 <strong className="text-foreground">영어 면접 표현까지 같이 공부</strong>할 수 있어요.
            </p>
              <Screenshot src={YOUTUBE_IMG} alt="YouTube 영어 영상 한영 이중 자막" caption="영어 면접 팁 영상을 한영 이중 자막으로 학습 (클릭하면 확대)" />
            <div className="bg-white/60 rounded-lg p-3 mt-3 text-xs">
              <p className="font-semibold text-foreground mb-1">💡 추천 검색어</p>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {['"Tell me about yourself" best answer', "STAR method interview examples", "Behavioral interview questions", "Salary negotiation tips"].map((q) => (
                  <span key={q} className="px-2 py-0.5 rounded bg-navy-light/30 text-[11px]">{q}</span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs mt-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/80 font-medium text-navy">
                <Video className="w-3 h-3" /> YouTube 자막 번역: 무료
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/80 font-medium text-amber">
                <Sparkles className="w-3 h-3" /> AI 자막 (자연스러운 번역): Pro
              </span>
            </div>
          </ToolBridge>
        </section>

        {/* ── MID-FUNNEL CTA ── */}
        <section ref={sMidCta.ref} className={`${sMidCta.className} mt-16`}>
          <div className="bg-gradient-to-r from-navy/5 to-amber/5 border border-navy/15 rounded-2xl p-5 sm:p-6 text-center">
            <p className="text-sm font-bold text-foreground mb-2">여기까지 읽으셨다면, 이미 반은 성공이에요 🎯</p>
            <p className="text-xs text-muted-foreground mb-4">
              지금 바로 Immersive Translate를 설치하고, 관심 있는 외국계 기업의 채용공고를 번역해보세요.
            </p>
            <a
              href="https://immersivetranslate.com/ko/?utm_source=kol_jobseeker&utm_medium=resource_pack&utm_content=mid_cta"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onLinkClick("cta_click", { location: "mid_funnel", type: "install" })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-navy text-white text-xs font-semibold hover:opacity-90 transition-opacity shadow-md shadow-navy/15"
            >
              무료로 설치하기 <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            STEP 4: 영어 면접 실전 ⭐ (핵심!)
        ══════════════════════════════════════════════ */}
        <section id="step-4" ref={s5.ref} className={`${s5.className} mt-20`}>
          <StepHeader step="4" title="영어 면접 실전 — 화상 면접 완벽 대비" subtitle="이 가이드의 핵심! 환경 세팅부터 실시간 통역까지" accent />

          {/* 干货: 화상 면접 환경 세팅 */}
          <DryGoodsCard icon={<Monitor className="w-4 h-4 text-navy" />} title="화상 면접 환경 세팅 체크리스트">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              {[
                { icon: <Camera className="w-4 h-4 text-navy" />, title: "카메라", tips: ["눈높이에 맞추기", "얼굴이 화면 중앙에 오도록", "배경은 깔끔하게 (가상 배경 OK)"] },
                { icon: <Mic className="w-4 h-4 text-navy" />, title: "마이크 & 오디오", tips: ["이어폰/헤드셋 사용 권장", "사전에 마이크 테스트", "조용한 환경 확보"] },
                { icon: <Monitor className="w-4 h-4 text-navy" />, title: "인터넷 & 장비", tips: ["유선 인터넷 권장", "노트북 충전 확인", "불필요한 프로그램 종료"] },
                { icon: <UserCheck className="w-4 h-4 text-navy" />, title: "복장 & 태도", tips: ["상의는 비즈니스 캐주얼 이상", "카메라를 보며 말하기 (눈 맞춤)", "고개 끄덕임으로 경청 표현"] },
              ].map((item) => (
                <div key={item.title} className="bg-navy-light/15 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    {item.icon}
                    <p className="text-xs font-bold text-foreground">{item.title}</p>
                  </div>
                  <ul className="space-y-1 text-[11px]">
                    {item.tips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <Check className="w-3 h-3 text-sage mt-0.5 shrink-0" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </DryGoodsCard>

          {/* 干货: Phone Screening 대비 */}
          <div className="mt-4">
            <DryGoodsCard icon={<Phone className="w-4 h-4 text-navy" />} title="Phone Screening 대비법">
              <p className="mb-2">외국계의 첫 면접은 보통 HR 담당자와의 <strong className="text-foreground">15~30분 전화/화상 통화</strong>예요. 여기서 탈락하면 다음 단계로 못 가요!</p>
              <div className="bg-navy-light/20 rounded-lg p-4 text-xs space-y-2">
                <p><strong className="text-foreground">📌 자주 묻는 질문:</strong></p>
                <ul className="space-y-1 ml-2">
                  <li>• "Walk me through your resume" (이력서 설명)</li>
                  <li>• "Why are you interested in this role?" (지원 동기)</li>
                  <li>• "What is your expected salary?" (희망 연봉)</li>
                  <li>• "When can you start?" (입사 가능 시기)</li>
                  <li>• "Do you need visa sponsorship?" (비자 필요 여부)</li>
                </ul>
              </div>
            </DryGoodsCard>
          </div>

          {/* 干货: 영어 안 들릴 때 대처법 */}
          <div className="mt-4">
            <DryGoodsCard icon={<AlertCircle className="w-4 h-4 text-amber" />} title="영어가 안 들릴 때 대처법">
              <p className="mb-3">면접 중 영어가 안 들리면 당황하지 말고, 이 표현들을 사용하세요. <strong className="text-foreground">다시 물어보는 건 전혀 감점이 아니에요!</strong></p>
              <div className="space-y-2">
                {[
                  { en: "Could you repeat that, please?", ko: "다시 한번 말씀해 주시겠어요?" },
                  { en: "Let me make sure I understand correctly...", ko: "제가 제대로 이해했는지 확인할게요..." },
                  { en: "Could you elaborate on that?", ko: "좀 더 자세히 설명해 주시겠어요?" },
                  { en: "I'm sorry, I didn't catch that. Could you say it again?", ko: "죄송합니다, 잘 못 들었어요. 다시 말씀해 주시겠어요?" },
                ].map((item, i) => (
                  <div key={i} className="bg-amber-light/30 rounded-lg p-3 text-xs">
                    <p className="font-semibold text-foreground">🗣 "{item.en}"</p>
                    <p className="text-muted-foreground mt-0.5">→ {item.ko}</p>
                  </div>
                ))}
              </div>
            </DryGoodsCard>
          </div>

          {/* IT 자연 연결 — 핵심 전환점 */}
          <ToolBridge>
            <div className="flex items-center gap-2 mb-3">
              <Mic className="w-5 h-5 text-navy" />
              <p className="text-sm font-bold text-foreground">그래도 영어 리스닝이 불안하다면?</p>
            </div>
            <p className="mb-3">
              면접관의 말을 <strong className="text-foreground">실시간 한국어 자막</strong>으로 볼 수 있는 방법이 있어요.
              Immersive Translate의 <strong className="text-foreground">회의 번역</strong> 기능을 사용하면,
              Zoom/Teams/Meet에서 면접관의 영어가 한영 이중 자막으로 표시돼요.
            </p>

            <Screenshot src={ZOOM_IMG} alt="회의 번역 실제 동작 화면" caption="회의 실시간 한영 이중 자막 실제 동작 (클릭하면 확대)" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              <div className="bg-white/80 rounded-lg p-3">
                <p className="text-xs font-semibold text-foreground mb-1">🎧 듣기 지원</p>
                <p className="text-xs text-muted-foreground">면접관의 영어를 실시간 한영 이중 자막으로 표시</p>
              </div>
              <div className="bg-white/80 rounded-lg p-3">
                <p className="text-xs font-semibold text-foreground mb-1">⌨️ 쓰기 지원</p>
                <p className="text-xs text-muted-foreground">채팅에서 한국어 입력 → 스페이스 3번 → 영어로 전송</p>
              </div>
            </div>

            {/* Setup guide */}
            <div className="mt-4 bg-white/60 rounded-lg p-4">
              <p className="text-xs font-bold text-foreground mb-3">🔧 설정 방법 (Zoom 예시, Teams/Meet도 동일)</p>
              <div className="space-y-3 text-xs">
                <div className="flex gap-3">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-navy text-white text-[10px] font-bold shrink-0">1</span>
                  <div>
                    <p className="font-semibold text-foreground">Zoom 자막 활성화</p>
                    <p className="text-muted-foreground">Zoom 설정 → "자막(Captions)" 검색 → 자동 자막 활성화</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-navy text-white text-[10px] font-bold shrink-0">2</span>
                  <div>
                    <p className="font-semibold text-foreground">브라우저에서 미팅 참가 <span className="text-amber">(중요!)</span></p>
                    <p className="text-muted-foreground">데스크톱 앱이 아닌, <strong>Chrome/Edge 브라우저</strong>에서 미팅에 참가하세요. 미팅 링크 클릭 → "브라우저에서 참가" 선택</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-navy text-white text-[10px] font-bold shrink-0">3</span>
                  <div>
                    <p className="font-semibold text-foreground">자막 켜기</p>
                    <p className="text-muted-foreground">미팅 화면 하단 → "더보기(More)" → "자막(Captions)" → 자막 활성화 → 자막 언어를 영어로 설정</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-navy text-white text-[10px] font-bold shrink-0">4</span>
                  <div>
                    <p className="font-semibold text-foreground">이중 자막 자동 생성!</p>
                    <p className="text-muted-foreground">Immersive Translate 플러그인이 자동으로 자막을 감지하고, 한영 이중 자막을 생성해요!</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison table */}
            <div className="mt-4">
              <p className="text-xs font-bold text-foreground mb-2">📊 대안 비교</p>
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 pr-3 font-semibold text-foreground">방법</th>
                      <th className="text-left py-2 pr-3 font-semibold text-foreground">비용</th>
                      <th className="text-left py-2 font-semibold text-foreground">한계</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    <tr className="border-b border-border/50">
                      <td className="py-2 pr-3">전문 통역사</td>
                      <td className="py-2 pr-3">시간당 20~100만원</td>
                      <td className="py-2">면접에 통역사 대동 불가</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-2 pr-3">Zoom 내장 번역</td>
                      <td className="py-2 pr-3">Business 플랜 필요</td>
                      <td className="py-2">개인 사용자 접근 어려움</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-2 pr-3">Google Meet 자막</td>
                      <td className="py-2 pr-3">무료</td>
                      <td className="py-2">한국어 번역 품질 낮음</td>
                    </tr>
                    <tr className="bg-navy-light/20">
                      <td className="py-2 pr-3 font-semibold text-navy">Immersive Translate</td>
                      <td className="py-2 pr-3 font-semibold text-navy">기본 무료 / Pro 월 ~9,000원</td>
                      <td className="py-2 font-semibold text-navy">모든 플랫폼 지원, 고품질</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </ToolBridge>

          {/* 干货: Thank You Email */}
          <div className="mt-6">
            <DryGoodsCard icon={<Mail className="w-4 h-4 text-navy" />} title="면접 후 Thank You Email 보내기">
              <p className="mb-3">외국계에서는 면접 후 <strong className="text-foreground">24시간 이내에 Thank You Email</strong>을 보내는 게 매너예요. 합격에 직접적 영향을 줄 수도 있어요!</p>
              <div className="bg-navy-light/15 rounded-lg p-4 text-xs font-mono leading-relaxed">
                <p className="text-foreground">Subject: Thank you for the interview — [Your Name]</p>
                <br />
                <p>Dear [Interviewer's Name],</p>
                <br />
                <p>Thank you for taking the time to meet with me today. I truly enjoyed learning more about the [Position] role and [Company]'s vision for [specific topic discussed].</p>
                <br />
                <p>Our conversation about [specific detail] reinforced my enthusiasm for this opportunity. I'm confident that my experience in [relevant skill] would allow me to contribute meaningfully to your team.</p>
                <br />
                <p>Please don't hesitate to reach out if you need any additional information. I look forward to hearing from you.</p>
                <br />
                <p>Best regards,<br />[Your Name]</p>
              </div>
              <p className="text-xs mt-3 text-muted-foreground">💡 한국어로 먼저 작성한 뒤 <strong className="text-foreground">스페이스 3번</strong>으로 영어로 변환하면 훨씬 빠르게 완성할 수 있어요!</p>
            </DryGoodsCard>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            STEP 5: 입사 후 적응
        ══════════════════════════════════════════════ */}
        <section id="step-5" className="mt-20">
          <StepHeader step="5" title="입사 후 적응 — 외국계 생존 영어" subtitle="합격 축하! 이제 진짜 시작이에요" />

          {/* 干货: 업무 영어 필수 표현 */}
          <DryGoodsCard icon={<MessageSquare className="w-4 h-4 text-navy" />} title="외국계 업무 영어 필수 표현 10가지">
            <p className="mb-3">외국계에서 매일 쓰이는 표현들이에요. 이것만 익혀 두어도 회의와 이메일에서 훨씬 자연스럽게 소통할 수 있어요.</p>
            <div className="space-y-2">
              {[
                { en: "Let's align on this", ko: "이 부분 맞춰봐요", context: "팀 미팅에서 의견 조율할 때" },
                { en: "I'll circle back on this", ko: "이 건은 나중에 다시 얘기할게요", context: "결론 못 낸 안건을 나중에 다시 논의할 때" },
                { en: "Can you walk me through this?", ko: "이거 설명해 주실 수 있나요?", context: "프로세스나 데이터 설명 요청할 때" },
                { en: "Just to clarify...", ko: "확인 차 말씀드리면...", context: "오해 방지를 위해 다시 정리할 때" },
                { en: "I'll take the action item", ko: "제가 그 부분 맡을게요", context: "회의에서 할 일을 자발적으로 가져갈 때" },
                { en: "Let me push back on that", ko: "그 부분은 좀 다르게 생각해요", context: "정중하게 반대 의견을 낼 때" },
                { en: "Can we take this offline?", ko: "이건 따로 얘기할까요?", context: "회의에서 벗어나 별도 논의가 필요할 때" },
                { en: "I'm looping in [Name]", ko: "[이름]을 참조에 넣을게요", context: "이메일에 관련자를 추가할 때" },
                { en: "What's the ETA on this?", ko: "이거 언제쯤 되나요?", context: "진행 상황/마감 확인할 때" },
                { en: "Let's table this for now", ko: "이건 일단 보류해요", context: "논의를 나중으로 미룰 때" },
              ].map((item, i) => (
                <div key={i} className="flex gap-3 items-start bg-navy-light/10 rounded-lg p-3">
                  <span className="text-xs font-bold text-navy shrink-0 mt-0.5">{i + 1}.</span>
                  <div className="text-xs">
                    <p className="font-semibold text-foreground">"{item.en}"</p>
                    <p className="text-muted-foreground">{item.ko} — <em>{item.context}</em></p>
                  </div>
                </div>
              ))}
            </div>
          </DryGoodsCard>

          {/* 干货: 영어 이메일 구조 */}
          <div className="mt-4">
            <DryGoodsCard icon={<Mail className="w-4 h-4 text-navy" />} title="영어 이메일 기본 구조">
              <div className="space-y-2 mt-1">
                {[
                  { part: "Subject", desc: "간결하고 명확하게 (예: 'Q3 Marketing Report - Review Requested')" },
                  { part: "Greeting", desc: "Hi [Name], / Dear [Name], (첫 이메일은 Dear, 이후는 Hi)" },
                  { part: "Purpose", desc: "첫 문장에서 이메일 목적을 바로 밝히기 ('I'm writing to...')" },
                  { part: "Details", desc: "핵심 내용을 bullet point로 정리" },
                  { part: "Action", desc: "상대방에게 원하는 행동 명시 ('Could you review by Friday?')" },
                  { part: "Closing", desc: "Best regards, / Thanks, / Kind regards," },
                ].map((item) => (
                  <div key={item.part} className="flex gap-3 items-start">
                    <span className="px-2 py-0.5 rounded bg-navy-light/40 text-navy text-[10px] font-bold shrink-0 mt-0.5">{item.part}</span>
                    <p className="text-xs">{item.desc}</p>
                  </div>
                ))}
              </div>
            </DryGoodsCard>
          </div>

          {/* IT 자연 연결 */}
          <ToolBridge>
            <p className="mb-3">
              입사 초반에 영어 회의를 따라가기 어려울 때, <strong className="text-foreground">회의 번역</strong>을 켜두면
              놓치는 내용 없이 적응할 수 있어요. 영어 이메일이나 Slack 메시지를 작성할 때도
              <strong className="text-foreground">스페이스 3번</strong>으로 빠르게 영어로 변환하세요.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="bg-white/60 rounded-lg p-3 text-center">
                <Users className="w-5 h-5 text-navy mx-auto mb-1" />
                <p className="text-[11px] font-semibold text-foreground">회의 번역</p>
                <p className="text-[10px] text-muted-foreground">팀 미팅 실시간 자막</p>
              </div>
              <div className="bg-white/60 rounded-lg p-3 text-center">
                <Languages className="w-5 h-5 text-navy mx-auto mb-1" />
                <p className="text-[11px] font-semibold text-foreground">입력 번역</p>
                <p className="text-[10px] text-muted-foreground">이메일/슬랙 영어 작성</p>
              </div>
              <div className="bg-white/60 rounded-lg p-3 text-center">
                <Globe className="w-5 h-5 text-navy mx-auto mb-1" />
                <p className="text-[11px] font-semibold text-foreground">웹 번역</p>
                <p className="text-[10px] text-muted-foreground">사내 문서/위키 번역</p>
              </div>
            </div>
            {/* AI Reply 단독 강조 */}
            <div className="mt-4 bg-amber-light/40 border border-amber/20 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-amber" />
                <p className="text-xs font-bold text-foreground">✨ AI Reply — 이메일만이 아니라, 모든 채팅에서 사용 가능 (Pro)</p>
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                Immersive Translate의 <strong className="text-foreground">AI Reply</strong>는 Gmail, Outlook은 물론
                <strong className="text-foreground"> Slack, Teams, 웨일 등 모든 채팅 소프트웨어</strong>에서도 작동해요.
                페이지를 떠나지 않고 클릭 한 번으로 영어 메시지를 한국어로 파악하고,
                AI가 자동으로 <strong className="text-foreground">영어 회신 초안까지 작성</strong>해줘요.
              </p>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="bg-white/70 rounded-lg p-2.5">
                  <p className="font-semibold text-foreground mb-1">활용 예시</p>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• 외국인 팀원의 Slack 메시지 수신</li>
                    <li>• 영어 회의 후 평가 이메일</li>
                    <li>• 헤드헌터의 LinkedIn 메시지</li>
                    <li>• 글로벌 팀 업무 코멘트</li>
                  </ul>
                </div>
                <div className="bg-white/70 rounded-lg p-2.5">
                  <p className="font-semibold text-foreground mb-1">장점</p>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• 페이지 이동 없이 즉시 번역</li>
                    <li>• 어떤 사이트/앱에서든 작동</li>
                    <li>• AI가 문맥에 맞는 답장 생성</li>
                    <li>• 영어 스트레스 제로</li>
                  </ul>
                </div>
              </div>
            </div>
          </ToolBridge>
        </section>

        {/* ── PRICING COMPARISON ── */}
        <section ref={sPricing.ref} className={`${sPricing.className} mt-20`}>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">💰 무료 vs Pro — 뭐가 다를까?</h2>
          <p className="text-sm text-muted-foreground mb-6">
            기본 기능만으로도 충분히 강력하지만, Pro를 쓰면 번역 품질이 확 달라져요.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b-2 border-navy/20">
                  <th className="text-left py-3 pr-3 font-bold text-foreground">기능</th>
                  <th className="text-center py-3 px-3 font-bold text-foreground">무료</th>
                  <th className="text-center py-3 pl-3 font-bold text-navy bg-navy-light/30 rounded-t-lg">Pro</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                {[
                  { feature: "웹페이지 이중 언어 번역", free: true, pro: true },
                  { feature: "YouTube 기본 자막 번역", free: true, pro: true },
                  { feature: "기본 회의 자막 번역", free: true, pro: true },
                  { feature: "입력 번역 (삼연 스페이스)", free: true, pro: true },
                  { feature: "기본 PDF 번역", free: true, pro: true },
                  { feature: "AI Reply (회신 초안 자동 생성)", free: false, pro: true },
                  { feature: "AI 자막 (자연스러운 번역)", free: false, pro: true },
                  { feature: "BabelDOC (고급 PDF 번역)", free: false, pro: true },
                  { feature: "DeepL / GPT-4 / Claude 엔진", free: false, pro: true },
                  { feature: "더 높은 번역 할당량", free: false, pro: true },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-border/50">
                    <td className="py-2.5 pr-3 text-foreground">{row.feature}</td>
                    <td className="py-2.5 px-3 text-center">
                      {row.free ? <Check className="w-4 h-4 text-sage mx-auto" /> : <X className="w-4 h-4 text-muted-foreground/30 mx-auto" />}
                    </td>
                    <td className="py-2.5 pl-3 text-center bg-navy-light/10">
                      <Check className="w-4 h-4 text-navy mx-auto" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 text-center">
            <p className="text-xs text-muted-foreground mb-3">Pro 연간 구독 시 월 약 9,000원 (연 ~108,000원)</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="https://immersivetranslate.com/ko/?utm_source=kol_jobseeker&utm_medium=resource_pack&utm_content=pricing_free"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onLinkClick("cta_click", { location: "pricing", type: "free" })}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-navy/30 text-navy text-xs font-semibold hover:bg-navy-light/30 transition-colors"
              >
                무료로 시작하기
              </a>
              <a
                href="https://immersivetranslate.com/ko/pricing/?utm_source=kol_jobseeker&utm_medium=resource_pack&utm_content=pricing_pro"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onLinkClick("cta_click", { location: "pricing", type: "pro" })}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-navy text-white text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                Pro 플랜 보기 <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </section>

        {/* ── INSTALL GUIDE ── */}
        <section ref={sInstall.ref} className={`${sInstall.className} mt-20`}>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">🔧 설치 방법</h2>
          <p className="text-sm text-muted-foreground mb-6">
            30초면 설치 완료! 모든 주요 브라우저를 지원해요.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { name: "Chrome", url: "https://immersivetranslate.com/ko/?utm_source=kol_jobseeker&utm_medium=resource_pack&utm_content=install_chrome" },
              { name: "Edge", url: "https://immersivetranslate.com/ko/?utm_source=kol_jobseeker&utm_medium=resource_pack&utm_content=install_edge" },
              { name: "Firefox", url: "https://immersivetranslate.com/ko/?utm_source=kol_jobseeker&utm_medium=resource_pack&utm_content=install_firefox" },
              { name: "Safari", url: "https://immersivetranslate.com/ko/?utm_source=kol_jobseeker&utm_medium=resource_pack&utm_content=install_safari" },
            ].map((browser) => (
              <a
                key={browser.name}
                href={browser.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onLinkClick("install_click", { browser: browser.name })}
                className="flex flex-col items-center gap-2 p-4 rounded-xl border border-border bg-white/80 hover:bg-navy-light/20 hover:border-navy/30 transition-all"
              >
                <Globe className="w-6 h-6 text-navy" />
                <span className="text-xs font-semibold text-foreground">{browser.name}</span>
              </a>
            ))}
          </div>

          <div className="mt-4 text-center">
            <a
              href="https://immersivetranslate.com/ko/learn/?utm_source=kol_jobseeker"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onLinkClick("cta_click", { location: "install", type: "tutorial" })}
              className="text-xs text-navy hover:underline"
            >
              자세한 설치 가이드 보기 →
            </a>
          </div>
        </section>

        {/* ── PRIVACY & SECURITY ── */}
        <section ref={sPrivacy.ref} className={`${sPrivacy.className} mt-16`}>
          <Expandable title="🔒 개인정보 보호 & 보안" icon={<Shield className="w-4 h-4 text-navy" />} trackName="privacy">
            <p className="mb-3">
              면접이나 업무에서 사용하는 만큼, 보안이 걱정되실 수 있어요.
              Immersive Translate는 사용자의 개인정보를 안전하게 보호해요.
            </p>
            <ul className="space-y-2 text-xs">
              <li className="flex items-start gap-2">
                <Shield className="w-3.5 h-3.5 text-sage mt-0.5 shrink-0" />
                <span>번역 데이터는 서버에 저장되지 않아요</span>
              </li>
              <li className="flex items-start gap-2">
                <Shield className="w-3.5 h-3.5 text-sage mt-0.5 shrink-0" />
                <span>Chrome 웹스토어 공식 인증 확장 프로그램</span>
              </li>
              <li className="flex items-start gap-2">
                <Shield className="w-3.5 h-3.5 text-sage mt-0.5 shrink-0" />
                <span>전 세계 2,000만+ 사용자가 신뢰하는 서비스</span>
              </li>
            </ul>
          </Expandable>
        </section>

        {/* ── FINAL CTA ── */}
        <section ref={sCta.ref} className={`${sCta.className} mt-20`}>
          <div className="relative rounded-2xl overflow-hidden">
            <img src={CTA_BG_IMG} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-navy/80" />
            <div className="relative p-8 sm:p-10 text-center">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
                외국계 취업, 영어 때문에 포기하지 마세요
              </h2>
              <p className="text-sm text-white/80 mb-6 max-w-md mx-auto">
                이 가이드의 취준 지식 + Immersive Translate의 실시간 통역이면,
                영어 장벽 없이 외국계 취업에 도전할 수 있어요.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href="https://immersivetranslate.com/ko/?utm_source=kol_jobseeker&utm_medium=resource_pack&utm_content=final_cta"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onLinkClick("cta_click", { location: "final", type: "install" })}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg"
                >
                  무료로 시작하기 <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="https://immersivetranslate.com/ko/exchange/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onLinkClick("cta_click", { location: "final", type: "code" })}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/20 text-white font-semibold text-sm hover:bg-white/30 transition-colors border border-white/30"
                >
                  할인 코드 입력하기
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* ── FOOTER ── */}
      <footer className="border-t border-border bg-white/50 py-8">
        <div className="container text-center">
          <p className="text-xs text-muted-foreground mb-2">
            이 가이드는 <a href="https://immersivetranslate.com/ko/?utm_source=kol_jobseeker" target="_blank" rel="noopener noreferrer" className="text-navy hover:underline">Immersive Translate</a>를 활용한 외국계 취업 가이드입니다.
          </p>
          <p className="text-xs text-muted-foreground">
            문의: <a href="mailto:yara@babelnovel.com" className="text-navy hover:underline">yara@babelnovel.com</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
