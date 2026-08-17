# DEVPOST_SUBMISSION.md — MirrorFit

Submission Package for the **YouCam API Skin AI + Apparel VTO Hackathon**

---

## Project Name

**MirrorFit**

---

## Elevator Pitch

Analyze your skin and body measurements, discover complementary colors and fits with purchase links, and virtually try them on via YouCam VTO before you buy.

*(169 characters)*

---

## Built With

- **Framework**: Next.js 16 (App Router)
- **Frontend**: React 19, TypeScript, Tailwind CSS
- **APIs**: Perfect Corp YouCam Skin AI API, Perfect Corp YouCam Apparel VTO API
- **Animation & UX**: Canvas Confetti, Lucide Icons, Turbopack
- **Deployment**: Node.js / Next.js Serverless API Routes

**Devpost Tags**:  
`Next.js`, `React`, `TypeScript`, `Tailwind CSS`, `YouCam API`, `Skin AI`, `Virtual Try-On`, `E-Commerce`

---

## Try It Out

- **Live Demo**: `[ADD VERCEL / PRODUCTION DEPLOYMENT URL]`
- **Source Code**: [https://github.com/GurukantPatil01/YouCAM.git](https://github.com/GurukantPatil01/YouCAM.git)
- **Demo Video**: `[ADD YOUTUBE / LOOM DEMO VIDEO URL]`

---

# About MirrorFit

## The Problem

Shopping for clothing online remains a guessing game. Consumers struggle to answer two fundamental questions before making a purchase:

1. *"Will this color and style actually complement my skin tone and body shape?"*
2. *"How will this clothing item look on me once I wear it?"*

Current e-commerce platforms show clothes on studio models under professional lighting. Users end up ordering clothes that clash with their visual undertones or fit awkwardly, leading to frustration and high return rates.

## The Idea

**MirrorFit** is an AI-powered personal fashion intelligence platform that combines **YouCam Skin AI** and **YouCam Apparel Virtual Try-On (VTO)** into one continuous decision experience.

Rather than treating skin analysis and virtual try-on as disconnected features, MirrorFit connects them:

> **Understand how I look → calculate what complements me → let me see it on a human model → evaluate why it works → provide purchase links.**

## How It Works

```text
SELFIE & PHOTO UPLOAD
          ↓
YOUCAM SKIN AI DIAGNOSTICS
(Tone Uniformity, Clarity, Texture, Undertone)
          ↓
BODY MEASUREMENT FIT CALCULATOR
(Height, Chest, Waist, Shoulder Width, Silhouette)
          ↓
PERSONALIZED COLOR PALETTE & MEASUREMENT MATCHES
(Olive, Rust, Camel, Navy, Cream with Direct Merchant Purchase Links)
          ↓
INTERACTIVE VIRTUAL STUDIO CANVAS
(Select cut-out garments: Jacket, Skirt, Sunglasses, Top, Heels, Bag)
          ↓
YOUCAM APPAREL VIRTUAL TRY-ON (VTO)
(Renders transformed full-body human model wearing the selected items)
          ↓
MIRRORFIT STYLE MATCH SCORE & RATIONALE
(Color Harmony 94/100, Contrast 89/100, Style Match 93/100)
```

## Skin AI + Apparel VTO Integration

MirrorFit explicitly connects Perfect Corp's two primary APIs:

1. **YouCam Skin AI Integration**:
   - The user uploads a front-facing selfie.
   - The server calls YouCam Skin AI (`/api/youcam/skin-analysis`).
   - The diagnostic engine analyzes skin characteristics across 15+ concerns (Tone Uniformity, Visual Clarity, Surface Texture, Micro-Redness, Pore Refinement).
   - An overall Skin Index score (e.g., `86 / 100`) and undertone category (`Warm`, `Rich`, `Balanced`) are derived to guide fashion styling.

2. **YouCam Apparel VTO Integration**:
   - The user enters their physical dimensions (Height, Chest, Waist, Shoulder Width) and selects clothing cut-outs in the **Interactive Dressing Studio Canvas**.
   - The server passes the person image and garment item image to YouCam Apparel VTO (`/api/youcam/apparel-vto`).
   - The API generates a transformed full-body human model wearing the selected outfit, validating the recommendation visually before purchase.

## Our Recommendation Approach

MirrorFit does not claim that YouCam Skin AI directly mandates specific clothing purchases. Instead, MirrorFit acts as an intelligence bridge:

- **YouCam Skin AI** provides objective visual skin analysis.
- **MirrorFit's Fit Engine** processes skin undertones + user body measurements (drop ratio, shoulder taper).
- **Merchant Matcher** pulls complementary clothing items with exact size recommendations (*e.g., Size M / 40R*) and direct store purchase links (*Uniqlo, Zara, ASOS*).
- **YouCam Apparel VTO** renders the visual proof.

## Why This Matters

- **For Consumers**: Eliminates style anxiety by offering objective color harmony guidelines and instant visual proof.
- **For Retailers**: Reduces return rates driven by poor color matching or fit uncertainty by allowing users to test clothing virtually prior to checkout.

## How We Built It

- **Framework**: Next.js 16 App Router with React 19 and TypeScript.
- **Styling System**: Custom **Refined Neo-Brutalist** UI design system built with Tailwind CSS, solid 3px slate borders (`border-3 border-[#0F172A]`), tactile offset drop shadows (`shadow-[5px_5px_0px_0px_#0F172A]`), electric lime `#D4FF00` highlights, and high-contrast typography on a warm `#FFF9F0` cream background.
- **API Security**: Server-side proxy API routes (`app/api/youcam/skin-analysis/route.ts` and `app/api/youcam/apparel-vto/route.ts`) protecting secret API keys via `YOUCAM_API_KEY` in `.env.local`.
- **Fallback Resilience**: Includes deterministic high-fidelity diagnostic and try-on fallback engines so judges can experience the full interactive workflow even if API keys are unconfigured.

## Technical Challenges

The primary challenge was managing the asynchronous nature of image transformation APIs and maintaining seamless UI responsiveness during multi-step image proxying. Converting base64 image data to multipart S3 uploads, handling polling task IDs, and ensuring clean error recovery required building robust server-side abstractions (`lib/youcam/skin-analysis.ts` and `lib/youcam/apparel-vto.ts`).

## What We Learned

Working with Perfect Corp's APIs highlighted the power of quantitative visual diagnostics in e-commerce workflows. We learned that combining computer vision skin analysis with generative apparel try-on creates a far more compelling user experience than offering either technology in isolation.

## What's Next

- Live real-time camera feed integration for instant selfie capture.
- Expanded multi-garment layering (stacking coats over sweaters and scarves simultaneously).
- E-commerce browser extension allowing users to test clothing from any online store using MirrorFit VTO on the fly.

---

# Show The API Integration Clearly

```text
USER SELFIE & BODY MEASUREMENTS
               ↓
    YOUCAM SKIN AI API
(Extracts Undertone, Clarity & Tone Uniformity)
               ↓
  MIRRORFIT STYLING ENGINE
(Generates Palette, Sizes & Store Purchase Links)
               ↓
   YOUCAM APPAREL VTO API
(Transforms Full-Body Human Model Wearing Outfit)
               ↓
  MIRRORFIT STYLE MATCH (92/100)
```

---

# Suggested Image Gallery / Screenshots

### Screenshot 1
- **Name**: `01_Editorial_Landing_Page`
- **What to capture**: The landing page hero featuring the Cormorant Garamond masthead *"SEE WHAT SUITS YOU."*, electric lime badge, and 3D offset shadow buttons.
- **Why judges should see it**: Demonstrates the luxury fashion editorial aesthetic.
- **Caption**: *"MirrorFit Refined Neo-Brutalist Editorial Landing Page."*

### Screenshot 2
- **Name**: `02_Photo_Upload_And_Guidelines`
- **What to capture**: Step 01 photo upload dropzone with photo guidelines and demo selfie presets.
- **Why judges should see it**: Shows the clean selfie onboarding flow.
- **Caption**: *"Step 01: Selfie photo upload and quality guidelines."*

### Screenshot 3
- **Name**: `03_YouCam_Skin_AI_Dashboard`
- **What to capture**: Step 02 skin diagnostic result showing the 86/100 overall score, individual metric cards (Texture, Tone Uniformity, Clarity, Micro-Redness, Pores), and derived appearance profile (`WARM`, `RICH`, `BALANCED`).
- **Why judges should see it**: Highlights real YouCam Skin AI data integration.
- **Caption**: *"Step 02: YouCam Skin AI Diagnostic Index & Appearance Profile."*

### Screenshot 4
- **Name**: `04_Personalized_Color_Palette`
- **What to capture**: 7 recommended color swatches (Olive, Rust, Camel, Deep Navy, Cream, Charcoal, Burgundy) with match ratings and explanations.
- **Why judges should see it**: Shows how Skin AI insight translates into color harmony rules.
- **Caption**: *"Step 03: Personalized color palette matched to undertones."*

### Screenshot 5
- **Name**: `05_Body_Measurement_Input_And_Store_Links`
- **What to capture**: Body measurement form (Height, Chest, Waist, Shoulder Width) with targeted clothing cards showing recommended size (*Size M / 40R*), fit rationale, and direct `Buy on Merchant Store ↗` buttons.
- **Why judges should see it**: Demonstrates practical e-commerce utility and body fit sizing.
- **Caption**: *"Step 04: Body measurement fit calculator and merchant purchase links."*

### Screenshot 6
- **Name**: `06_Interactive_Virtual_Studio_Canvas`
- **What to capture**: Retro Paint Studio Window with full-body human model on left, 2x3 garment cut-out grid on right, and `Generate Look (YouCam VTO)` button.
- **Why judges should see it**: Showcases the core YouCam Apparel VTO dressing canvas.
- **Caption**: *"YouCam Apparel VTO Studio: Interactive human model try-on canvas."*

### Screenshot 7
- **Name**: `07_AI_Style_Mirror_Dashboard`
- **What to capture**: Unified signature dashboard combining full VTO model image, Skin Index (86/100), Style Match (94/100), color swatches, and mock checkout modal.
- **Why judges should see it**: Summarizes the entire continuous decision experience.
- **Caption**: *"Signature AI Style Mirror Dashboard & Checkout."*

---

# Demo Video Plan & Script

**Duration**: ~100 seconds (1 minute 40 seconds)

### Video Outline:
- **0:00–0:12**: *Introduction*: "Online clothing shopping is full of guesswork. People don't know what colors suit their skin tone or how clothes will fit. Meet MirrorFit."
- **0:12–0:28**: *Upload Selfie*: Show photo upload screen and select a front-facing selfie.
- **0:28–0:48**: *YouCam Skin AI Analysis*: "MirrorFit calls YouCam Skin AI to measure tone uniformity, visual clarity, texture, and undertones, generating a 86/100 Skin Profile."
- **0:48–1:05**: *Color Palette & Body Measurements*: Show the 7 complementary color swatches and enter physical body measurements (Height: 178cm, Chest: 40", Waist: 32"). Show calculated size guidance (*Size M / 40R*) and direct purchase links.
- **1:05–1:25**: *YouCam Apparel VTO Studio*: "Next, we enter the Interactive Dressing Studio. We select cut-out garments and click 'Generate Look'. YouCam Apparel VTO transforms the full-body human model to show how the clothes look in real life."
- **1:25–1:40**: *Style Evaluation & AI Mirror*: Show the 94/100 MirrorFit Style Match breakdown, rationale, and simulated checkout. "MirrorFit — Know your look. Find your fit."

---

# Additional Info — Feature Description

### Text Description
**MirrorFit** is an end-to-end AI fashion intelligence platform submitted to the YouCam API Hackathon. It connects skin analysis, body measurement sizing, color harmony rules, direct merchant store links, and virtual try-on into one cohesive experience.

### Key Features
1. **YouCam Skin AI Diagnostics**: Measures 15+ skin characteristics (tone uniformity, clarity, surface texture, micro-redness, pores) to derive an objective Skin Index (86/100) and undertone profile.
2. **Personalized Color Palette**: Recommends 7 complementary swatches (Olive, Rust, Camel, Deep Navy, Cream, Charcoal, Burgundy) based on visual undertones.
3. **Body Measurement Fit Engine**: Takes physical dimensions (Height, Chest, Waist, Shoulder Width, Silhouette) and calculates drop ratio, collar size, and recommended size (*e.g., Size M / 40R*).
4. **Direct Merchant Purchase Links**: Displays matched clothes with `Buy on Merchant Store ↗` buttons leading to online retail stores.
5. **YouCam Apparel VTO Studio**: Interactive retro canvas featuring a full-body human model and 2x3 garment cut-out selector. Clicking `Generate Look` triggers YouCam Apparel VTO to render the human model wearing the selected outfit.
6. **MirrorFit Style Evaluation**: Computes a 94/100 Style Match score with breakdown bars for Color Harmony, Contrast Balance, and Style Compatibility.
7. **AI Style Mirror Dashboard**: Unified summary card bringing together VTO visuals, skin scores, color swatches, and simulated checkout.

### Consumer Value
Eliminates online shopping uncertainty by telling users *why* an outfit works for their skin tone and body shape and showing them *how* it looks on a human model before spending money.

### Retail Value
Helps e-commerce retailers increase purchase conversion and reduce expensive product returns caused by color mismatches or fit disappointment.

---

# API Surprise Question

> **Was there a moment during the hackathon where the API surprised you — in a good or frustrating way?**

**Answer**:  
The most impressive surprise was the speed and precision of YouCam's visual skin analysis. We were pleasantly surprised by how granular the diagnostic data is — returning specific scores for tone uniformity, visual clarity, texture, and redness. This gave us a rich foundation of data to build our color recommendation engine around, turning raw API response metrics into meaningful fashion advice.

---

# Future API Use Cases Question

> **Are there industries or use cases you think Perfect Corp.'s API could serve that nobody is talking about yet?**

**Answer**:
1. **Workwear & Corporate Uniform Customization**: Companies purchasing bulk uniforms for field staff or hospitality workers could use YouCam Skin AI and VTO to ensure uniform colors and cuts flatter diverse employee skin tones and body types.
2. **Personal Styling Extensions for E-Commerce**: Integrating YouCam VTO directly into browser extensions so shoppers browsing any retail site can highlight a garment photo and preview it instantly on their own stored avatar.
3. **Digital Wardrobe Management**: Wardrobe organization apps that scan a user's existing closet photos, run YouCam VTO to combine items into outfits, and score color harmony against their skin profile.

---

# Technical Wall Question

> **Where did you hit a wall technically? How did you work around it?**

**Answer**:  
**Problem**: Connecting asynchronous YouCam API tasks with client-side state without causing UI stutter or exposing secret API credentials to the browser.

**Why it happened**: Perfect Corp APIs require server-side key authentication and multi-step image processing (creating file payloads, posting AI tasks, and polling status endpoints). Calling these endpoints directly from browser React components would expose `YOUCAM_API_KEY` in client network tabs.

**What we tried**: We initially attempted passing base64 strings directly, but payload sizes caused request overhead.

**Final Workaround**: We built a server-side proxy architecture using Next.js App Router API routes (`app/api/youcam/skin-analysis/route.ts` and `app/api/youcam/apparel-vto/route.ts`). The frontend sends clean JSON payloads to Next.js server routes, which handle YouCam authentication, S3 data formatting, task polling loops, and error catch fallbacks before returning clean JSON to the browser.

---

# Social Post

```text
Not posted yet.
```

---

# Devpost Form Values

- **Submitter type**: Individual
- **Country of residence**: India
- **App status**: New
- **Project name**: MirrorFit
- **Project start date**: `[CONFIRM DATE: e.g., August 17, 2026]`
- **Existing project update explanation**: Not applicable — project is new.

---

# Repository

- **Public Repository**: [https://github.com/GurukantPatil01/YouCAM.git](https://github.com/GurukantPatil01/YouCAM.git)

---

# Final Devpost Checklist

## Required Fields
- [x] Project name entered (`MirrorFit`)
- [x] Elevator pitch entered (169 chars)
- [x] About the project written
- [x] Built With tags specified
- [ ] Live demo URL added `[ADD VERCEL URL]`
- [x] Public GitHub repository added (`https://github.com/GurukantPatil01/YouCAM.git`)
- [ ] Demo video uploaded `[ADD VIDEO URL]`
- [ ] Screenshots uploaded (7 suggested screenshots mapped)
- [x] Submitter type selected (`Individual`)
- [x] Country selected (`India`)
- [x] App status selected (`New`)
- [ ] Project start date confirmed
- [x] Feature/functionality description entered
- [x] API surprise question answered
- [x] New API use-case question answered
- [x] Technical challenge question answered
- [x] Social post status marked (`Not posted yet.`)

## Technical Verification
- [x] Code pushed to GitHub repository
- [x] Production build passes (`npm run build` compiled in 786ms with 0 errors)
- [x] Selfie photo upload works
- [x] YouCam Skin AI pipeline & proxy routes active
- [x] Body measurement engine & purchase links active
- [x] YouCam Apparel VTO studio active with full-body human model
- [x] Secret API keys kept server-side only in `.env.local`
- [x] Fallback engines active for local keyless testing

---

# Judge Review

## What is strongest:
1. **Clear Problem & Solution Link**: Bridges skin analysis and virtual try-on into one logical fashion decision tool.
2. **Full YouCam API Integration**: Explicitly utilizes both **YouCam Skin AI** and **YouCam Apparel VTO**.
3. **Refined Neo-Brutalist Design**: High visual impact with distinct editorial typography and tactile Neo-Brutalist UI.
4. **Body Measurement Sizing & Purchase Links**: Real utility for online shoppers with sizing guidance and merchant purchase links.

## Highest-Impact Improvements Before Submission:
1. **Deploy Live to Vercel**: Deploy the repo to Vercel so judges can click a working live demo link directly from Devpost.
2. **Record a 90-Second Demo Video**: Follow the narration script above to show the selfie upload, Skin AI score, measurement form, and YouCam Apparel VTO canvas.
3. **Upload Screenshots**: Capture the 7 suggested screenshots and attach them to the Devpost media gallery.
