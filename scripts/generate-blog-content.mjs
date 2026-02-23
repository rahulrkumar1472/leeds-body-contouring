import fs from "node:fs/promises";
import path from "node:path";

const posts = [
  {"title":"Fat Freezing in Leeds: What Cryolipolysis Really Does (And Who It’s For)","slug":"fat-freezing-leeds-what-cryolipolysis-does","primaryKeyword":"fat freezing leeds","cluster":"fat-freezing-cryolipolysis","linksTo":["/treatments/fat-freezing-cryolipolysis","/contact","/leeds/areas-we-serve"]},
  {"title":"How Many Fat Freezing Sessions Do You Need for Belly Fat?","slug":"how-many-fat-freezing-sessions-belly-fat","primaryKeyword":"fat freezing sessions","cluster":"fat-freezing-cryolipolysis","linksTo":["/treatments/fat-freezing-cryolipolysis","/prices","/contact"]},
  {"title":"Fat Freezing vs Cavitation: Which Is Better for Inch Loss?","slug":"fat-freezing-vs-cavitation-inch-loss","primaryKeyword":"fat freezing vs cavitation","cluster":"fat-freezing-cryolipolysis","linksTo":["/treatments/fat-freezing-cryolipolysis","/treatments/ultrasound-cavitation","/contact"]},
  {"title":"Fat Freezing for Love Handles: What to Expect and Typical Areas Treated","slug":"fat-freezing-love-handles-what-to-expect","primaryKeyword":"fat freezing love handles","cluster":"fat-freezing-cryolipolysis","linksTo":["/treatments/fat-freezing-cryolipolysis","/contact","/leeds/areas-we-serve"]},
  {"title":"Chin Fat Freezing in Leeds: Can Cryolipolysis Help a Double Chin?","slug":"chin-fat-freezing-leeds-double-chin","primaryKeyword":"chin fat freezing leeds","cluster":"fat-freezing-cryolipolysis","linksTo":["/treatments/360-chin-freeze","/treatments/double-chin-reduction","/contact"]},
  {"title":"What Does Fat Freezing Feel Like? Sensations, Aftercare and Downtime","slug":"what-does-fat-freezing-feel-like","primaryKeyword":"fat freezing aftercare","cluster":"fat-freezing-cryolipolysis","linksTo":["/treatments/fat-freezing-cryolipolysis","/faqs","/contact"]},
  {"title":"Fat Freezing Results Timeline: When You Might Start Seeing Changes","slug":"fat-freezing-results-timeline-when-see-changes","primaryKeyword":"fat freezing results timeline","cluster":"fat-freezing-cryolipolysis","linksTo":["/treatments/fat-freezing-cryolipolysis","/contact","/prices"]},
  {"title":"Is Fat Freezing Worth It? Who Gets the Best Results (Realistic Expectations)","slug":"is-fat-freezing-worth-it-realistic-expectations","primaryKeyword":"is fat freezing worth it","cluster":"fat-freezing-cryolipolysis","linksTo":["/treatments/fat-freezing-cryolipolysis","/contact","/faqs"]},
  {"title":"Aqualyx in Leeds: What Fat Dissolving Injections Are Designed to Do","slug":"aqualyx-leeds-what-fat-dissolving-injections-do","primaryKeyword":"aqualyx leeds","cluster":"aqualyx-fat-dissolving-injections","linksTo":["/treatments/aqualyx-fat-dissolving-injections","/contact","/leeds/areas-we-serve"]},
  {"title":"Aqualyx for Chin Fat: What to Expect, Sessions and Aftercare","slug":"aqualyx-for-chin-fat-what-to-expect","primaryKeyword":"aqualyx chin","cluster":"aqualyx-fat-dissolving-injections","linksTo":["/treatments/aqualyx-fat-dissolving-injections","/treatments/double-chin-reduction","/contact"]},
  {"title":"Aqualyx vs Lemon Bottle: Differences, Suitability and Consultation Tips","slug":"aqualyx-vs-lemon-bottle-differences","primaryKeyword":"aqualyx vs lemon bottle","cluster":"aqualyx-fat-dissolving-injections","linksTo":["/treatments/aqualyx-fat-dissolving-injections","/treatments/lemonbottle-fat-dissolving-injections","/contact"]},
  {"title":"Aqualyx for Stomach Fat: Who It’s For and Typical Treatment Plans","slug":"aqualyx-for-stomach-fat-who-its-for","primaryKeyword":"aqualyx stomach","cluster":"aqualyx-fat-dissolving-injections","linksTo":["/treatments/aqualyx-fat-dissolving-injections","/contact","/prices"]},
  {"title":"Aqualyx for Arms: Can Fat Dissolving Help Upper Arm Pockets?","slug":"aqualyx-for-arms-upper-arm-fat","primaryKeyword":"aqualyx arms","cluster":"aqualyx-fat-dissolving-injections","linksTo":["/treatments/aqualyx-fat-dissolving-injections","/contact","/leeds/areas-we-serve"]},
  {"title":"After Aqualyx: What to Expect in the Days After Treatment","slug":"after-aqualyx-what-to-expect-days-after","primaryKeyword":"aqualyx aftercare","cluster":"aqualyx-fat-dissolving-injections","linksTo":["/treatments/aqualyx-fat-dissolving-injections","/faqs","/contact"]},
  {"title":"Lemon Bottle in Leeds: What It Is, Who It’s For and How People Use It","slug":"lemon-bottle-leeds-what-it-is","primaryKeyword":"lemon bottle leeds","cluster":"lemonbottle-fat-dissolving-injections","linksTo":["/treatments/lemonbottle-fat-dissolving-injections","/contact","/prices"]},
  {"title":"Lemon Bottle for Chin Fat: Consultation Questions to Ask","slug":"lemon-bottle-for-chin-fat-consultation-questions","primaryKeyword":"lemon bottle chin","cluster":"lemonbottle-fat-dissolving-injections","linksTo":["/treatments/lemonbottle-fat-dissolving-injections","/treatments/double-chin-reduction","/contact"]},
  {"title":"Lemon Bottle vs Aqualyx: Choosing the Right Approach for Your Goals","slug":"lemon-bottle-vs-aqualyx-choosing-right","primaryKeyword":"lemon bottle vs aqualyx","cluster":"lemonbottle-fat-dissolving-injections","linksTo":["/treatments/lemonbottle-fat-dissolving-injections","/treatments/aqualyx-fat-dissolving-injections","/contact"]},
  {"title":"Ultrasound Cavitation in Leeds: What It Is and What to Expect","slug":"ultrasound-cavitation-leeds-what-to-expect","primaryKeyword":"ultrasound cavitation leeds","cluster":"ultrasound-cavitation","linksTo":["/treatments/ultrasound-cavitation","/contact","/leeds/areas-we-serve"]},
  {"title":"Cavitation for Belly: Inch Loss Goals and Typical Treatment Plans","slug":"cavitation-for-belly-inch-loss-goals","primaryKeyword":"cavitation belly","cluster":"ultrasound-cavitation","linksTo":["/treatments/ultrasound-cavitation","/prices","/contact"]},
  {"title":"Cavitation vs RF Fat Melting: Which One Suits Your Body Area?","slug":"cavitation-vs-rf-fat-melting-which-suits","primaryKeyword":"cavitation vs rf","cluster":"ultrasound-cavitation","linksTo":["/treatments/ultrasound-cavitation","/treatments/radio-frequency-fat-melting","/contact"]},
  {"title":"How Many Cavitation Sessions Are Typical? A Realistic Guide","slug":"how-many-cavitation-sessions-typical","primaryKeyword":"cavitation sessions","cluster":"ultrasound-cavitation","linksTo":["/treatments/ultrasound-cavitation","/faqs","/contact"]},
  {"title":"Cavitation Aftercare: How to Support the Best Possible Outcome","slug":"cavitation-aftercare-how-to-support-results","primaryKeyword":"cavitation aftercare","cluster":"ultrasound-cavitation","linksTo":["/treatments/ultrasound-cavitation","/contact","/faqs"]},
  {"title":"Cavitation vs Fat Freezing: Choosing the Right Non-Surgical Route","slug":"cavitation-vs-fat-freezing-choosing-right","primaryKeyword":"cavitation vs fat freezing","cluster":"ultrasound-cavitation","linksTo":["/treatments/ultrasound-cavitation","/treatments/fat-freezing-cryolipolysis","/contact"]},
  {"title":"EMSculpt in Leeds: What Muscle Toning Treatments Are Designed to Do","slug":"emsculpt-leeds-muscle-toning-explained","primaryKeyword":"emsculpt leeds","cluster":"emsculpt","linksTo":["/treatments/emsculpt","/contact","/prices"]},
  {"title":"EMSculpt for Abs: What to Expect Across a Typical Course","slug":"emsculpt-for-abs-what-to-expect-course","primaryKeyword":"emsculpt abs","cluster":"emsculpt","linksTo":["/treatments/emsculpt","/contact","/faqs"]},
  {"title":"EMSculpt for Glutes: Non-Surgical Lift and Toning Goals Explained","slug":"emsculpt-for-glutes-non-surgical-lift","primaryKeyword":"emsculpt glutes","cluster":"emsculpt","linksTo":["/treatments/emsculpt","/treatments/non-surgical-brazilian-bum-lift","/contact"]},
  {"title":"EMSculpt vs Cavitation: Fat Reduction vs Toning — How to Choose","slug":"emsculpt-vs-cavitation-fat-reduction-vs-toning","primaryKeyword":"emsculpt vs cavitation","cluster":"emsculpt","linksTo":["/treatments/emsculpt","/treatments/ultrasound-cavitation","/contact"]},
  {"title":"How Many EMSculpt Sessions Are Typical? Planning Your Schedule","slug":"how-many-emsculpt-sessions-typical","primaryKeyword":"emsculpt sessions","cluster":"emsculpt","linksTo":["/treatments/emsculpt","/faqs","/contact"]},
  {"title":"EMSculpt Aftercare: What to Do After Each Session","slug":"emsculpt-aftercare-what-to-do","primaryKeyword":"emsculpt aftercare","cluster":"emsculpt","linksTo":["/treatments/emsculpt","/contact","/faqs"]},
  {"title":"HIFU in Leeds: What Skin Tightening Treatment Is Designed to Do","slug":"hifu-leeds-what-skin-tightening-is-designed-to-do","primaryKeyword":"hifu leeds","cluster":"hifu-facelift","linksTo":["/treatments/hifu-facelift","/contact","/leeds/areas-we-serve"]},
  {"title":"HIFU Results Timeline: When You Might See Firming and Lift","slug":"hifu-results-timeline-when-you-might-see-lift","primaryKeyword":"hifu results timeline","cluster":"hifu-facelift","linksTo":["/treatments/hifu-facelift","/faqs","/contact"]},
  {"title":"HIFU vs RF Skin Tightening: Which Feels Better for Your Goals?","slug":"hifu-vs-rf-skin-tightening-which-feels-better","primaryKeyword":"hifu vs rf skin tightening","cluster":"hifu-facelift","linksTo":["/treatments/hifu-facelift","/treatments/radio-frequency-skin-tightening","/contact"]},
  {"title":"HIFU for Jawline and Chin: What to Expect From Non-Surgical Tightening","slug":"hifu-for-jawline-and-chin-what-to-expect","primaryKeyword":"hifu jawline","cluster":"hifu-facelift","linksTo":["/treatments/hifu-facelift","/contact","/prices"]},
  {"title":"HIFU Aftercare: Do’s and Don’ts for the First Week","slug":"hifu-aftercare-dos-and-donts-first-week","primaryKeyword":"hifu aftercare","cluster":"hifu-facelift","linksTo":["/treatments/hifu-facelift","/contact","/faqs"]},
  {"title":"How Many HIFU Sessions Are Typical? A Practical Planning Guide","slug":"how-many-hifu-sessions-typical-planning-guide","primaryKeyword":"hifu sessions","cluster":"hifu-facelift","linksTo":["/treatments/hifu-facelift","/prices","/contact"]},
  {"title":"Radio Frequency Skin Tightening in Leeds: Who It’s For and How It Feels","slug":"radio-frequency-skin-tightening-leeds-who-its-for","primaryKeyword":"rf skin tightening leeds","cluster":"radio-frequency-skin-tightening","linksTo":["/treatments/radio-frequency-skin-tightening","/contact","/leeds/areas-we-serve"]},
  {"title":"RF Face Lift in Leeds: What to Expect From a Non-Surgical Lift","slug":"rf-face-lift-leeds-what-to-expect","primaryKeyword":"rf facelift leeds","cluster":"radio-frequency-face-lift","linksTo":["/treatments/radio-frequency-face-lift","/contact","/faqs"]},
  {"title":"RF Tummy Tightening: Firming Loose Skin After Weight Changes","slug":"rf-tummy-tightening-firming-loose-skin","primaryKeyword":"tummy tightening leeds","cluster":"radio-frequency-tummy-tightening","linksTo":["/treatments/radio-frequency-tummy-tightening","/contact","/prices"]},
  {"title":"RF Fat Melting: What It Is and How It’s Often Used With Cavitation","slug":"rf-fat-melting-what-it-is-and-how-used","primaryKeyword":"rf fat melting","cluster":"radio-frequency-fat-melting","linksTo":["/treatments/radio-frequency-fat-melting","/treatments/ultrasound-cavitation","/contact"]},
  {"title":"RF vs HIFU: Two Tightening Options Explained in Plain English","slug":"rf-vs-hifu-two-tightening-options-explained","primaryKeyword":"rf vs hifu","cluster":"radio-frequency-skin-tightening","linksTo":["/treatments/radio-frequency-skin-tightening","/treatments/hifu-facelift","/contact"]},
  {"title":"Cellulite Treatment in Leeds: Why a Multi-Method Approach Works Best","slug":"cellulite-treatment-leeds-why-multi-method-works","primaryKeyword":"cellulite treatment leeds","cluster":"cellulite-reduction-treatment","linksTo":["/treatments/cellulite-reduction-treatment","/contact","/prices"]},
  {"title":"Shockwave Lymphatic Drainage in Leeds: What It Is and Why People Book It","slug":"shockwave-lymphatic-drainage-leeds-what-it-is","primaryKeyword":"lymphatic drainage leeds","cluster":"shockwave-lymphatic-drainage-massage","linksTo":["/treatments/shockwave-lymphatic-drainage-massage","/contact","/faqs"]},
  {"title":"Non-Surgical BBL in Leeds: What It Means (And What It Doesn’t)","slug":"non-surgical-bbl-leeds-what-it-means","primaryKeyword":"non surgical bbl leeds","cluster":"non-surgical-brazilian-bum-lift","linksTo":["/treatments/non-surgical-brazilian-bum-lift","/contact","/prices"]},
  {"title":"Double Chin Reduction in Leeds: Which Non-Surgical Option Fits You?","slug":"double-chin-reduction-leeds-which-option-fits","primaryKeyword":"double chin reduction leeds","cluster":"double-chin-reduction","linksTo":["/treatments/double-chin-reduction","/treatments/360-chin-freeze","/contact"]},
  {"title":"Morpheus8 in Leeds: RF Microneedling Explained for Skin Texture and Firmness","slug":"morpheus8-leeds-rf-microneedling-explained","primaryKeyword":"morpheus8 leeds","cluster":"morpheus8","linksTo":["/treatments/morpheus8","/contact","/faqs"]},
  {"title":"Microneedling in Leeds: A Guide to Glow, Texture and Pore Refinement","slug":"microneedling-leeds-guide-to-glow-texture-pores","primaryKeyword":"microneedling leeds","cluster":"microneedling","linksTo":["/treatments/microneedling","/contact","/prices"]},
  {"title":"HydroDerma Facial in Leeds: Deep Cleanse and Hydration in One Visit","slug":"hydroderma-facial-leeds-deep-cleanse-hydration","primaryKeyword":"hydroderma facial leeds","cluster":"hydroderma-facial","linksTo":["/treatments/hydroderma-facial","/contact","/prices"]},
  {"title":"LED Light Therapy in Leeds: What It’s Used For and How It Feels","slug":"led-light-therapy-leeds-what-its-used-for","primaryKeyword":"led light therapy leeds","cluster":"led-light-facial-therapy","linksTo":["/treatments/led-light-facial-therapy","/contact","/faqs"]},
  {"title":"LED Light Therapy for Acne: A Calm, Non-Invasive Support Option","slug":"led-light-therapy-for-acne-calm-non-invasive-support","primaryKeyword":"led acne treatment leeds","cluster":"led-light-therapy-for-acne","linksTo":["/treatments/led-light-therapy-for-acne","/treatments/led-light-facial-therapy","/contact"]},
  {"title":"Plasma Eye Lift in Leeds: Non-Surgical Eye Area Tightening Explained","slug":"plasma-eye-lift-leeds-non-surgical-explained","primaryKeyword":"plasma eye lift leeds","cluster":"plasma-eye-lift","linksTo":["/treatments/plasma-eye-lift","/contact","/faqs"]},
  {"title":"Laser Hair Removal in Leeds: What to Expect From a Course of Sessions","slug":"laser-hair-removal-leeds-what-to-expect-course","primaryKeyword":"laser hair removal leeds","cluster":"laser-hair-removal","linksTo":["/treatments/laser-hair-removal","/contact","/prices"]},
  {"title":"Laser Hair Rejuvenation in Leeds: What People Mean by ‘Hair Rejuvenation’","slug":"laser-hair-rejuvenation-leeds-what-it-means","primaryKeyword":"laser hair rejuvenation leeds","cluster":"laser-hair-rejuvenation","linksTo":["/treatments/laser-hair-rejuvenation","/contact","/faqs"]},
  {"title":"Body Contouring in Holbeck: Local Guide to Non-Surgical Options","slug":"body-contouring-holbeck","primaryKeyword":"body contouring holbeck","cluster":"location-intent-leeds","linksTo":["/leeds/areas-we-serve","/treatments","/contact"]},
  {"title":"Body Contouring in Hunslet: What Treatments People Ask For Most","slug":"body-contouring-hunslet","primaryKeyword":"body contouring hunslet","cluster":"location-intent-leeds","linksTo":["/leeds/areas-we-serve","/treatments","/contact"]},
  {"title":"Body Contouring in Beeston: Fat Reduction & Tightening Options","slug":"body-contouring-beeston","primaryKeyword":"body contouring beeston","cluster":"location-intent-leeds","linksTo":["/leeds/areas-we-serve","/treatments","/contact"]},
  {"title":"Body Contouring Near Leeds City Centre: Quick Access From LS1","slug":"body-contouring-leeds-city-centre","primaryKeyword":"body contouring leeds city centre","cluster":"location-intent-leeds","linksTo":["/leeds/areas-we-serve","/treatments","/contact"]},
  {"title":"Body Contouring in Headingley: Non-Surgical Treatments Explained","slug":"body-contouring-headingley","primaryKeyword":"body contouring headingley","cluster":"location-intent-leeds","linksTo":["/leeds/areas-we-serve","/treatments","/contact"]},
  {"title":"Body Contouring in Pudsey: What to Expect at a Leeds Clinic","slug":"body-contouring-pudsey","primaryKeyword":"body contouring pudsey","cluster":"location-intent-leeds","linksTo":["/leeds/areas-we-serve","/treatments","/contact"]},
  {"title":"Body Contouring in Morley: Treatment Options for Fat Reduction & Firming","slug":"body-contouring-morley","primaryKeyword":"body contouring morley","cluster":"location-intent-leeds","linksTo":["/leeds/areas-we-serve","/treatments","/contact"]},
  {"title":"Body Contouring in Chapel Allerton: Local Leeds Guide to Non-Surgical Treatments","slug":"body-contouring-chapel-allerton","primaryKeyword":"body contouring chapel allerton","cluster":"location-intent-leeds","linksTo":["/leeds/areas-we-serve","/treatments","/contact"]},
  {"title":"Body Contouring in Roundhay: What to Book First for Your Goals","slug":"body-contouring-roundhay","primaryKeyword":"body contouring roundhay","cluster":"location-intent-leeds","linksTo":["/leeds/areas-we-serve","/treatments","/contact"]},
  {"title":"Body Contouring in Horsforth: Options for Tightening and Shaping","slug":"body-contouring-horsforth","primaryKeyword":"body contouring horsforth","cluster":"location-intent-leeds","linksTo":["/leeds/areas-we-serve","/treatments","/contact"]}
];

const blogDir = path.join(process.cwd(), "content", "blog");

function resolvePrimaryTreatmentLink(post) {
  const directTreatment = post.linksTo.find((link) => link.startsWith("/treatments/"));
  if (directTreatment) {
    return directTreatment;
  }

  if (post.cluster && post.cluster !== "location-intent-leeds") {
    return `/treatments/${post.cluster}`;
  }

  return "/treatments";
}

function normalizeInternalLinks(post) {
  return [resolvePrimaryTreatmentLink(post), "/contact", "/leeds/areas-we-serve"];
}

const selectedPosts = posts.slice(0, 50).map((post) => ({
  ...post,
  internalLinks: normalizeInternalLinks(post)
}));

function descriptionFor(post) {
  return `${post.title} - guidance from Leeds Body Contouring with realistic expectations, consultation tips and next steps.`;
}

function readingTimeFor(title) {
  const words = title.split(/\s+/).length;
  const estimate = Math.max(6, Math.round((words * 90) / 200));
  return `${estimate} min read`;
}

function bodyFor(post) {
  const [primaryLink, secondaryLink, tertiaryLink] = post.internalLinks;

  return `# ${post.title}

If you are researching **${post.primaryKeyword}**, this guide explains the treatment journey in plain English and keeps expectations realistic. At Leeds Body Contouring, every plan starts with an in-clinic discussion of goals, treatment area, comfort level and timeline.

## What it is

This treatment sits within non-surgical body contouring and is designed to support targeted shaping goals without surgery. The exact approach depends on your area of concern, skin quality and whether your priority is contour, firmness, texture or tone.

In Leeds, we commonly meet clients who want clear education before committing. That is why consultations focus on process and suitability first, then practical planning. We avoid exaggerated promises and base recommendations on what can be reasonably expected from non-invasive or minimally invasive methods.

## Who it helps

People usually enquire when they:

- Want non-surgical options before considering more invasive routes.
- Prefer consultation-led decisions instead of one-size-fits-all packages.
- Need a plan that fits work, childcare or day-to-day commitments.
- Want straightforward guidance on sessions, intervals and aftercare.

Suitability varies by person. During consultation, we discuss health context, treatment goals and whether this option or an alternative may be more appropriate.

## What to expect

A typical journey includes:

1. **Enquiry and triage:** WhatsApp or call to discuss goals and book a consultation.
2. **In-clinic assessment:** We review treatment area, expectations and possible plan options.
3. **Treatment planning:** Number of sessions, spacing and supportive aftercare are explained.
4. **Follow-up guidance:** You receive practical steps for comfort, consistency and review timings.

Your response timeline can vary. Non-surgical treatments are usually progressive, and visible change depends on baseline, method and adherence to your plan.

## FAQs

### Is this a guaranteed result treatment?

No. Outcomes are individual and depend on multiple factors. Clinics should avoid guaranteed claims for non-surgical body contouring.

### How many sessions are usually recommended?

It depends on the area and objective. Some clients book a short course, while others choose a phased approach.

### Is downtime always required?

Downtime profile varies by treatment. Many options are selected because they can fit around routine commitments, but aftercare still matters.

### Can this be combined with other treatments?

In some cases, yes. Combination planning is common when goals include contour and skin quality together.

## Leeds local note

Leeds Body Contouring is based on Tunstall Road, Leeds, LS11 5HL. We support clients from nearby neighbourhoods and wider Leeds postcodes with consultation-led treatment planning.

## Useful links

- Primary treatment page: [View treatment](${primaryLink})
- Contact the clinic: [Contact Leeds Body Contouring](${secondaryLink})
- Local service coverage: [Areas we serve](${tertiaryLink})

## CTA

Want advice on whether this option matches your goals? [WhatsApp the Leeds clinic](https://wa.me/447886084321?text=Hi%2C%20i%27d%20like%20to%20find%20out%20about%20your%20services%20in%20your%20Leeds%20Clinic.) or call [0113 323 4896](tel:+441133234896).

> Results vary by individual. Information provided is general guidance and does not replace professional advice.
`;
}

function frontmatterFor(post, index) {
  const date = new Date(Date.UTC(2025, 0, 1 + index)).toISOString().slice(0, 10);

  return `---
title: "${post.title.replaceAll('"', '\\"')}"
slug: "${post.slug}"
description: "${descriptionFor(post).replaceAll('"', '\\"')}"
date: "${date}"
primaryKeyword: "${post.primaryKeyword}"
cluster: "${post.cluster}"
internalLinks:
  - "${post.internalLinks[0]}"
  - "${post.internalLinks[1]}"
  - "${post.internalLinks[2]}"
readingTime: "${readingTimeFor(post.title)}"
---
`;
}

await fs.mkdir(blogDir, { recursive: true });

const existing = await fs.readdir(blogDir);
await Promise.all(
  existing
    .filter((name) => name.endsWith(".mdx"))
    .map((name) => fs.unlink(path.join(blogDir, name)))
);

for (let i = 0; i < selectedPosts.length; i += 1) {
  const post = selectedPosts[i];
  const content = `${frontmatterFor(post, i)}\n${bodyFor(post)}`;
  await fs.writeFile(path.join(blogDir, `${post.slug}.mdx`), content, "utf8");
}

console.log(`generated:${selectedPosts.length}`);
