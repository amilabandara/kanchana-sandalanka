# Kanchana Sandalanka — SEO Strategy, Keyword Research & Technical Blueprint

**Prepared for:** Official Athlete Portfolio Website (Single-Page Launch → Multi-Page Blog Expansion)  
**Athlete Profile:** Kanchana Sandalanka — Sri Lanka National Foil Fencer (3× National Medalist: Gold, Silver, Bronze), International Team Sri Lanka Representative (Senior Asian & South Asian Fencing Championships), and former Long-Distance Runner (800m, 5,000m, 10,000m, Relays, Colombo Marathon) from Badulla, Sri Lanka.

---

## 1\. Executive Positioning & Search Landscape Reality

### The "Fencing" Disambiguation Rule

In Sri Lanka, bare queries for `"fencing"` or `"fencing in Sri Lanka"` are heavily dominated by perimeter wire, barbed-wire, boundary-wall, and electric elephant-fence contractors. Every title tag, H1, image `alt` attribute, and schema field must pair `"fencing"` with Olympic sport modifiers (`foil fencing`, `Olympic fencing`, `fencer`, `fencing sport`, `FIE`, `National Association of Fencing Sri Lanka` / `NAFSL`) so Google immediately classifies the domain under **Sports / Athlete** rather than construction.

### Realistic Search Volume Framing

- **Sri Lanka Fencing Queries (Authority & Niche Ownership):** Exact-match monthly volume for terms like `"how to start fencing in Sri Lanka"` or `"fencing clubs in Sri Lanka"` is modest (typically tens to low hundreds per month), with virtually zero editorial competition. Owning these terms makes Kanchana the default organic authority for Olympic fencing in Sri Lanka for schools, parents, journalists, and sponsors.  
- **Global Fencing Long-Tail & Sri Lankan Running Queries (Scalable Traffic):** To drive broader organic readership once the blog launches, pair local fencing authority with higher-volume **global cross-training / foil fencing queries** (e.g., endurance running for fencing stamina, foil footwork drills, tournament mental prep) and **Sri Lankan distance-running / athletics queries** (Colombo Marathon, 800m–10,000m training, Badulla & Uva athletics).

### Existing Third-Party Authority Anchors (Built-In E-E-A-T)

Kanchana already has verifiable third-party profiles indexed on Google that should be linked via `sameAs` schema to accelerate Knowledge Panel recognition:

- **International Fencing Federation (FIE) Profile:** `https://fie.org/athletes/69943`  
- **Liquipedia (2026 Asian Fencing Championships):** `https://liquipedia.net/lab/Fencing/Asian_Fencing_Championships/2026`  
- **Daily News Archive (2006 Badulla 10,000m Result):** `http://archives.dailynews.lk/2006/07/13/spo09.asp`  
- **YouTube Channel:** Kanchana Sandalanka (tournament highlights such as *Sri Lanka Open National Fencing 2025*)

---

## 2\. Keyword & Long-Tail Keyword Matrix

| Cluster | Primary Keywords | High-Value Long-Tail Keywords | Strategic Role |
| :---- | :---- | :---- | :---- |
| **Brand & Entity** | `Kanchana Sandalanka`, `Sri Lanka foil fencer`, `Sri Lanka national fencing champion` | `Kanchana Sandalanka fencing`, `Kanchana Sandalanka Badulla athlete`, `Sri Lanka women's foil fencer`, `K. W. Kanchana Sandalanka` | Owns branded search & builds Google Knowledge Panel |
| **Sri Lanka Fencing Niche** | `foil fencing Sri Lanka`, `fencing sport in Sri Lanka`, `fencing clubs in Sri Lanka` | `how to start fencing in Sri Lanka`, `fencing equipment cost in Sri Lanka`, `National Association of Fencing Sri Lanka`, `women's fencing in Sri Lanka` | Zero-competition local authority for media, schools & sponsors |
| **Global Fencing & Cross-Training** | `foil fencing stamina`, `running for fencers`, `foil fencing mental prep` | `how long-distance running helps fencing footwork`, `800m 5000m 10000m training for fencing endurance`, `how to prepare for international fencing tournament`, `foil bout tactics for seniors` | Scalable international organic blog traffic |
| **Tournaments & Events** | `Sri Lanka National Fencing Championship`, `South Asian Fencing Championship Sri Lanka` | `Asian Fencing Championships 2026 Sri Lanka team`, `Sri Lanka Senior Fencing Competition results`, `representing Sri Lanka in fencing` | Captures seasonal search spikes around meets |
| **Badulla & Athletics Story** | `Badulla athletes Sri Lanka`, `distance runner to fencer` | `transitioning from track and field to fencing`, `Colombo Marathon women's medalist Sri Lanka`, `Uva Provincial Sports Festival athletics` | PR hook & natural backlink magnet |
| **Sinhala Local Search** | `කඩු හරඹ ක්‍රීඩාව`, `ශ්‍රී ලංකා කඩු හරඹ` | `fencing sport sinhala`, `කඩු හරඹ පුහුණුව ශ්‍රී ලංකාව`, `බදුල්ල ක්‍රීඩිකාවන්` | Untapped local reach (see language isolation rule below) |

### Language Isolation Rule (English vs. Sinhala)

Do **not** mix Sinhala articles into a flat English `/blog/` folder. Either:

1. Isolate Sinhala posts cleanly under `/si/...` with `<html lang="si">` and bidirectional `hreflang` tags, **or**  
2. Keep the `.com` 100% English (optimal for international scouts, FIE contacts, and global fencing readers) and publish Sinhala storytelling on YouTube, Facebook, and TikTok funneling back to the site.

---

## 3\. Permanent URL Architecture (Single-Page → Multi-Page)

Lock clean, permanent URL paths before launching so you never need messy redirects when the blog goes live:

- `/` — **Athlete Entity Hub** (Hero, Bio, Career Highlights, Verified Results Table, 29-Medal Showcase, Q\&A, Contact)  
- `/fencing-sri-lanka/` — **Evergreen Pillar Guide** (permanent hub for fencing in Sri Lanka—do not bury under a dated blog slug)  
- `/journal/` (or `/blog/`) — **Tournament Diaries, Match Breakdowns & Training Stories**  
  - Example slugs: `/journal/asian-fencing-championships-new-delhi-sri-lanka/`, `/journal/from-badulla-10000m-runner-to-sri-lanka-foil-fencer/`  
- `/press/` — **Media Kit & Press Bio** (verified career stats, downloadable editorial portraits, FIE link, contact for journalists & sponsors)

**Hard Rule:** Never use hash-fragment URLs (`/#about`, `/#medals`, `/#blog`) for content you expect to rank independently; Google ignores `#` fragments as separate indexable pages.

---

## 4\. Single-Page Launch SEO Metadata & Semantic Structure

### Head Metadata (`<head>`)

Replace `<SITE_ORIGIN>` with her full live domain origin (including protocol) before deploying:

```html
<title>Kanchana Sandalanka | Sri Lanka National Foil Fencer & Distance Athlete</title>
<meta name="description" content="Official website of Kanchana Sandalanka — 3x Sri Lanka National Fencing medalist (Gold, Silver, Bronze), Team Sri Lanka international foil fencer, and former distance runner from Badulla." />
<link rel="canonical" href="<SITE_ORIGIN>/" />

<!-- Open Graph -->
<meta property="og:type" content="profile" />
<meta property="og:title" content="Kanchana Sandalanka | Sri Lanka National Foil Fencer" />
<meta property="og:description" content="3x Sri Lanka National Fencing medalist (Gold, Silver, Bronze), international foil fencer, and former 800m–10,000m & Colombo Marathon athlete from Badulla." />
<meta property="og:url" content="<SITE_ORIGIN>/" />
<meta property="og:image" content="<SITE_ORIGIN>/images/kanchana-sandalanka-editorial-og.jpg" />

<!-- Twitter / X Card -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Kanchana Sandalanka | Sri Lanka National Foil Fencer" />
<meta name="twitter:description" content="From Badulla's hills to the international piste — official portfolio of Sri Lanka national foil fencer Kanchana Sandalanka." />
<meta name="twitter:image" content="<SITE_ORIGIN>/images/kanchana-sandalanka-editorial-og.jpg" />
```

### Semantic Heading Hierarchy (Keep All Copy in Static HTML)

Never bake headings or biography text into canvas frames or images. Crawlers should read this structure immediately in raw HTML:

- **H1:** `Kanchana Sandalanka — Sri Lanka National Foil Fencer`  
- **H2:** `From Badulla's Track to the International Piste` (Concise athlete bio covering 800m, 5,000m, 10,000m, relays, Colombo Marathon, and transition to Olympic foil fencing)  
- **H2:** `Career Milestones & Verified Competition Record` (Clean HTML `<table>` listing Year, Championship, Discipline, Location, and Result — critical for Google AI Overviews / GEO extraction)  
- **H2:** `The 29-Medal Archive` (Interactive showcase with structured event captions and descriptive `alt` text for every WebP medal)  
- **H2:** `Questions About Foil Fencing & Her Journey` (4–5 concise Q\&As with **40–60 word direct-answer paragraphs** right below each H3 question for People Also Ask and AI Overviews — note: Google no longer displays `FAQPage` rich snippets for non-government/non-health sites, so optimize the visible copy rather than relying on `FAQPage` schema)  
- **H2:** `Media, Coaching & Sponsorship Inquiries`

---

## 5\. Ready-to-Use JSON-LD Schema

### Homepage Schema (`ProfilePage` \+ `Person`)

Place inside `<script type="application/ld+json">` in `<head>`. Replace `<SITE_ORIGIN>` and the social URL placeholders before publishing.

```json
{
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "dateCreated": "2026-12-22T00:00:00+05:30",
  "dateModified": "2026-12-22T00:00:00+05:30",
  "mainEntity": {
    "@type": "Person",
    "@id": "<SITE_ORIGIN>/#kanchana-sandalanka",
    "name": "Kanchana Sandalanka",
    "alternateName": ["K. W. Kanchana Sandalanka"],
    "url": "<SITE_ORIGIN>/",
    "image": "<SITE_ORIGIN>/images/kanchana-sandalanka-editorial.jpg",
    "description": "Sri Lankan national foil fencer, 3x National Fencing Championship medalist (Gold, Silver, Bronze), international Team Sri Lanka representative, and former long-distance track and marathon athlete from Badulla.",
    "jobTitle": "Competitive Foil Fencer",
    "nationality": {
      "@type": "Country",
      "name": "Sri Lanka"
    },
    "homeLocation": {
      "@type": "Place",
      "name": "Badulla, Sri Lanka"
    },
    "knowsAbout": [
      "Olympic Foil Fencing",
      "Fencing Footwork and Tactics",
      "Long-Distance Running (800m, 5000m, 10000m)",
      "Marathon Endurance Training",
      "Sri Lanka National Athletics"
    ],
    "memberOf": {
      "@type": "SportsOrganization",
      "name": "National Association of Fencing Sri Lanka"
    },
    "award": [
      "Sri Lanka National Fencing Championship — Gold Medalist",
      "Sri Lanka National Fencing Championship — Silver Medalist",
      "Sri Lanka Senior Fencing Competition — Bronze Medalist",
      "10th Colombo Marathon — Gold Medalist"
    ],
    "sameAs": [
      "https://fie.org/athletes/69943",
      "https://liquipedia.net/lab/Fencing/Asian_Fencing_Championships/2026",
      "<YOUTUBE_CHANNEL_URL>",
      "<INSTAGRAM_PROFILE_URL>",
      "<FACEBOOK_PROFILE_URL>"
    ]
  }
}
```

### Reusable `VideoObject` Schema (For Blog Posts with Embedded YouTube Highlights)

```json
{
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "name": "Sri Lanka Open National Fencing 2025 – Award Ceremony Highlights",
  "description": "Highlights from the Sri Lanka Open National Fencing 2025 competition featuring national foil fencer Kanchana Sandalanka.",
  "thumbnailUrl": "<YOUTUBE_THUMBNAIL_URL>",
  "uploadDate": "2025-XX-XXT00:00:00+05:30",
  "embedUrl": "<YOUTUBE_EMBED_URL>",
  "contentUrl": "<YOUTUBE_WATCH_URL>"
}
```

### Knowledge Panel Tip (Wikidata)

Once the `.com` is live, verify whether Kanchana meets Wikidata notability via her official FIE athlete ID (`69943`) and published Daily News / national championship coverage. Adding a sourced Wikidata item and linking its Wikidata item URL in `sameAs` is one of the strongest signals for triggering a Google Knowledge Panel.

---

## 6\. Medal Image SEO Blueprint (All 29 Medals)

Serve all medals as compressed **WebP** (`~30–60 KB` each at `512×512` or `640×640` display size with `loading="lazy"` and explicit `width`/`height`) using keyword-rich filenames and descriptive `alt` text to capture Google Image Search traffic:

| Medal Photos | Recommended WebP Filename | SEO `alt` Text |
| :---- | :---- | :---- |
| `IMG_7285` | `sri-lanka-national-fencing-championship-2012-gold-medal.webp` | `Sri Lanka National Fencing Championship 2012 Gold Medal won by Kanchana Sandalanka` |
| `IMG_7286`, `7294` | `sri-lanka-national-fencing-championship-2013-silver-medal.webp` | `Sri Lanka National Fencing Championship 2013 Silver Medal — Kanchana Sandalanka` |
| `IMG_7287` | `sri-lanka-national-fencing-championship-2012-silver-medal.webp` | `Sri Lanka National Fencing Championship 2012 Silver Medal — Kanchana Sandalanka` |
| `IMG_7288` | `sri-lanka-senior-fencing-competition-2025-bronze-medal.webp` | `Sri Lanka Senior Fencing Competition 2025 Bronze Medal — Kanchana Sandalanka` |
| `IMG_7289`, `7290` | `annual-mercantile-athletic-meet-sri-lanka-pewter-medal.webp` | `Annual Mercantile Athletic Meet Sri Lanka medal won by Kanchana Sandalanka` |
| `IMG_7291`, `7293` | `29th-annual-mercantile-athletic-meet-2012-gold-medal.webp` | `29th Annual Mercantile Athletic Meet 2012 Gold Medal — Kanchana Sandalanka` |
| `IMG_7292`, `7299`, `7301`, `7303`, `7304` | `xxii-district-youth-sports-festival-2010-badulla-silver-medal.webp` | `XXII District Youth Sports Festival 2010 Badulla Silver Medal — NYSC Sri Lanka` |
| `IMG_7296` | `xxii-district-youth-sports-festival-2010-badulla-gold-medal.webp` | `XXII District Youth Sports Festival 2010 Badulla Gold Medal — NYSC Sri Lanka` |
| `IMG_7300` | `xxii-district-youth-sports-festival-2010-badulla-bronze-medal.webp` | `XXII District Youth Sports Festival 2010 Badulla Bronze Medal — NYSC Sri Lanka` |
| `IMG_7295` | `10th-colombo-marathon-2010-gold-medal-sri-lanka.webp` | `10th Colombo Marathon 2010 Gold Medal — Lanka Sportreizen Sri Lanka` |
| `IMG_7297`, `7298` | `uva-provincial-sports-festival-2010-silver-medal.webp` | `Uva Provincial Sports Festival 2010 Silver Medal — Ministry of Sports Sri Lanka` |
| `IMG_7310` | `uva-provincial-sports-festival-2010-bronze-medal.webp` | `Uva Provincial Sports Festival 2010 Bronze Medal — Ministry of Sports Sri Lanka` |
| `IMG_7302` | `bingiriya-inter-gn-athletics-meet-2018-bronze-medal.webp` | `Bingiriya Inter Grama Niladhari Athletics Meet 2018 Bronze Medal — Sri Lanka` |
| `IMG_7305`, `7308`, `7309` | `soranathota-inter-sports-club-tournament-2010-gold-medal.webp` | `Soranathota Inter Sports Club Tournament 2010 Gold Medal — Badulla Sri Lanka` |
| `IMG_7306` | `uva-provincial-sports-festival-2009-bronze-medal.webp` | `Uva Provincial Sports Festival 2009 Bronze Medal — Uva Province Sri Lanka` |
| `IMG_7307` | `kandegedara-national-college-inter-house-2010-championship-gold.webp` | `Kandegedara National College Inter House Sports Meet 2010 Championship Gold Medal` |
| `IMG_7311`, `7312`, `7313` | `kandegedara-national-college-inter-house-2010-tricolor-gold.webp` | `Kandegedara National College Inter House Sports Meet 2010 Gold Medal — Badulla` |

---

## 7\. Mobile-First Core Web Vitals & GSAP Launch Checklist

Google indexes the **mobile version** of the site first. Heavy scroll-scrubbing heroes can quietly tank mobile INP and LCP if not guarded:

- [ ] **LCP `< 2.5s`:** Preload the first hero frame (`<link rel="preload" as="image" href="..." fetchpriority="high" />`) so the opening editorial portrait paints immediately before GSAP initializes.  
- [ ] **Mobile Canvas Guardrail:** On mobile devices (or `prefers-reduced-motion: reduce`), reduce the frame sequence count / resolution or fall back to a lightweight high-res still \+ subtle CSS parallax so mid-range Android phones on Sri Lankan 4G don't stall on download or scroll.  
- [ ] **Zero CLS (`< 0.1`):** Set explicit `width` and `height` (or CSS `aspect-ratio: 1 / 1`) on every medal container and reserve fixed heights for pinned GSAP sections before JS runs.  
- [ ] **Crawler-Readable HTML:** Ensure all bio copy, career tables, medal captions, and Q\&As exist in the initial HTML response (Astro / SSG / clean static HTML), not injected only after scroll triggers fire.  
- [ ] **Asset Compression:** Convert all 29 medals to WebP (keep PNG masters in Drive as archival backups).  
- [ ] **Day-1 Indexing Setup:** Generate `sitemap.xml` and `robots.txt`, verify the domain in **Google Search Console**, submit the sitemap, and run **PageSpeed Insights (Mobile)** \+ **Rich Results Test** on the live URL.

---

## 8\. Sequenced Blog & Authority Roadmap (Weeks 1–8)

### Phase A: Entity-Reinforcing Stories First (Publish Immediately After Launch)

Publish these first so journalists, federations, and sponsors see deep first-hand credibility right away:

1. **International Diary:** *Representing Sri Lanka on the International Piste: Inside the Senior Asian & South Asian Fencing Championships*  
2. **National Titles:** *Gold, Silver, and Bronze: Lessons from Three Sri Lanka National Fencing Championships* (embed her 2025 YouTube highlights with `VideoObject` schema)  
3. **Signature Origin Story:** *From Badulla's Hills to the National Piste: My Journey from 10,000m Runner to Sri Lanka Foil Fencer*

### Phase B: Evergreen Sri Lanka Fencing Pillar & Guides (Weeks 3–4)

4. **Pillar Page (`/fencing-sri-lanka/`):** *How to Start Fencing in Sri Lanka: Clubs, Training, Equipment & National Pathways* (interlink all tournament articles back to this page)  
5. **Beginner Guide:** *Foil, Épée, and Sabre Explained: A Sri Lankan National Fencer's Guide to Olympic Fencing*  
6. **Gear Breakdown:** *Fencing Equipment in Sri Lanka: Beginner Kit vs. FIE International Competition Standards*

### Phase C: Scalable Global & Athletics Long-Tail Traffic (Month 2+)

7. **Cross-Training (Global Volume):** *How 800m, 5,000m, 10,000m, and Relay Training Built My Fencing Stamina and Footwork*  
8. **Tactical Breakdown:** *Inside a Foil Bout: How I Prepare Mentally and Tactically for National & Asian Opponents*  
9. **Archive Deep-Dive:** *Stories Behind the 29 Medals: From the Colombo Marathon and Uva Sports Festivals to National Fencing*  
10. **Press & Backlinks:** Pitch the *Badulla distance runner → 3× National Fencing medalist → Team Sri Lanka international fencer* angle to ThePapare, Daily News, and Daily Mirror once the first 3–5 articles are live, pointing reporters to `/press/`.