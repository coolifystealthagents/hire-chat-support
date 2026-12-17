import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');

const chrome = read('components/SiteChrome.tsx');
const layout = read('app/layout.tsx');
const contact = read('app/contact-us/page.tsx');
const contactCss = read('app/contact-us/contact.css');
const reviewRail = read('components/ReviewRail.tsx');
const globals = read('app/globals.css');
const services = read('app/services/[slug]/page.tsx');
const serviceHero = read('components/ServicePageLayout.tsx');
const approvedServices = read('app/services/approved-additions.tsx');
const serviceCss = read('app/services/[slug]/service-editorial-layout.css');
const home = read('components/Marketing.tsx');
const editionCss = read('app/edition.css');
const serviceCatalog = read('components/ServiceCatalog.tsx');
const servicesIndex = read('app/services/page.tsx');
const blogIndex = read('app/blog/page.tsx');
const researchIndex = read('app/research/page.tsx');
const categoryFilter = read('components/CategoryFilter.tsx');
const icons = read('components/Icons.tsx');
const site = read('lib/site.ts');
const nextConfig = read('next.config.mjs');
const imageCredits = read('app/image-credits/page.tsx');
const optimizationReview = read('docs/optimization-review.md');
const sitemap = read('app/sitemap.ts');

const visibleSources = [
  chrome,
  contact,
  services,
  read('components/Marketing.tsx'),
  read('app/blog/[slug]/page.tsx'),
  read('app/research/[slug]/page.tsx'),
];

test('primary chrome follows the three-link and parent-attribution contract', () => {
  assert.match(chrome, /Home/);
  assert.match(chrome, /Services/);
  assert.match(chrome, /Contact Us/);
  assert.match(chrome, /item\.href === '\/' \? pathname === '\/' : pathname === item\.href \|\| pathname\.startsWith\(`\$\{item\.href\}\/`\)/);
  assert.match(chrome, /aria-current=\{isActive\(item\) \? 'page'/);
  assert.match(chrome, /window\.innerWidth > 900/);
  assert.match(chrome, /removeEventListener\('resize', closeAtDesktop\)/);
  assert.match(chrome, /Powered by StealthAgents/g);
  assert.doesNotMatch(chrome, /TimedLeadModal/);
  assert.match(chrome, /href="\/research" aria-label="Research library">Research/);
});

test('the CC BY-SA support photo has a public and discoverable attribution notice', () => {
  assert.match(chrome, /<Link href="\/image-credits">Image credits<\/Link>/);
  assert.match(sitemap, /'\/image-credits'/);
  assert.match(imageCredits, /Call center PV/);
  assert.match(imageCredits, /Kellie Walenciak/);
  assert.match(imageCredits, /https:\/\/commons\.wikimedia\.org\/wiki\/File:Call_center_PV\.jpg/);
  assert.match(imageCredits, /https:\/\/creativecommons\.org\/licenses\/by-sa\/4\.0\//);
  assert.match(imageCredits, /Converted from JPEG to WebP/);
});

test('contact uses ten unique approved reviews, relevant imagery, and parent-brand evidence', () => {
  const reviewPath = new URL('lib/stealthAgentsReviews.json', root);
  assert.ok(existsSync(reviewPath), 'approved review data is missing');
  const reviews = JSON.parse(read('lib/stealthAgentsReviews.json'));
  assert.ok(reviews.length >= 10);
  assert.equal(new Set(reviews.map((review) => review.evidenceId)).size, reviews.length);
  assert.ok(reviews.every((review) => review.sourceUrl === 'https://stealthagents.com'));
  assert.match(reviewRail, /StealthAgents reviews/);
  assert.match(contact, /stealth-agents-team\.webp/);
  assert.doesNotMatch(contact, /illustrative consultation workflow (?:scene|access)/i);
  assert.doesNotMatch(contact, /<figcaption>/);
  assert.match(contact, /Staffing and managed operations partner/);
  assert.match(contact, /stealth-agents-logo-black\.png/);
  assert.doesNotMatch(contact, /<iframe/);
});

test('the contact handoff heading keeps its content and uses scoped responsive typography', () => {
  assert.match(contact, /Before the first shift/);
  assert.match(contact, /Staffing support grounded in a documented handoff\./);
  assert.match(contact, /stealth-agents-team\.webp/);
  assert.match(contactCss, /@media\(min-width:1051px\)[\s\S]*?\.parent-copy h2\{font-size:clamp\(3\.25rem,3\.6vw,4\.25rem\);line-height:\.98;max-width:19ch;text-wrap:balance\}/);
  assert.match(contactCss, /@media\(max-width:1050px\)[\s\S]*?\.parent-copy h2\{font-size:clamp\(2\.5rem,7vw,3\.5rem\);line-height:1\.02;max-width:20ch;text-wrap:balance\}/);
  assert.match(contactCss, /@media\(max-width:600px\)\{\.parent-copy h2\{font-size:clamp\(2\.125rem,8\.75vw,2\.5rem\);max-width:19ch\}\}/);
  assert.doesNotMatch(contactCss, /\.parent-(?:evidence|copy)[^{]*\{[^}]*\bzoom\s*:|\.parent-(?:evidence|copy)[^{]*\{[^}]*transform\s*:/);
});

test('the conversion path keeps scheduling on thank-you only', () => {
  assert.match(read('app/thank-you/page.tsx'), /go\.oncehub\.com\/StealthAgentsTeam/);
  assert.match(read('components/LeadForm.tsx'), /router\.push\('\/thank-you'\)/);
  assert.ok(existsSync(new URL('app/thanks-whats-next/page.tsx', root)));
  assert.match(read('app/confirmation/page.tsx'), /thank-you\/page/);
});

test('review marquee and responsive conversion controls follow the brief', () => {
  assert.match(reviewRail, /window\.setInterval\(tick, 50\)/);
  assert.match(reviewRail, /staticMode\.matches \|\| pausedRef\.current\) return/);
  assert.match(reviewRail, /stage\.scrollLeft = offset/);
  assert.match(reviewRail, /track\.appendChild\(first\)/);
  assert.match(reviewRail, /window\.matchMedia\('\(max-width: 600px\), \(prefers-reduced-motion: reduce\)'\)/);
  assert.match(contactCss, /@media\(max-width:600px\)[\s\S]*?\.review-stage\{height:auto;overflow-x:auto;scroll-snap-type:x mandatory\}/);
  assert.match(contactCss, /\.review-card\{flex-basis:min\(20rem,80vw\);scroll-snap-align:start\}/);
  assert.match(contactCss, /@media\(prefers-reduced-motion:reduce\) and \(max-width:600px\)\{\.review-track\{grid-template-columns:1fr\}/);
  assert.match(reviewRail, /onFocus=\{\(\) => \{ pausedRef\.current = true; \}\}/);
  assert.doesNotMatch(reviewRail, /cloneNode|Pause reviews|Play reviews|aria-pressed/);
  assert.doesNotMatch(contactCss, /@keyframes review-flow|translateY|nth-child\(n\+6\)/);
  assert.match(contactCss, /prefers-reduced-motion:reduce[\s\S]*?transform:none!important/);
  assert.match(contactCss, /\.contact-fold>\*\{min-width:0\}/);
  assert.match(editionCss, /\.studio-entry img\s*\{[^}]*width:100%;[^}]*object-fit:cover/);
  assert.match(contact, /href="#consultation-form"/);
  assert.match(globals, /@media\(max-width:900px\).*?menu-toggle\{display:inline-flex.*?\.site-header \.primary-nav\{display:none/s);
});

test('role visuals and research presentation do not mislabel evidence', () => {
  const serviceIndex = read('app/services/page.tsx');
  const about = read('app/about/page.tsx');
  const research = read('app/research/[slug]/page.tsx');
  for (const slug of ['live-chat-support', 'helpdesk-triage', 'knowledge-base-support', 'qa-review-support', 'customer-escalation', 'multichannel-support']) {
    assert.match(serviceIndex, new RegExp(`/editorial/services-index/${slug}\\.webp`));
  }
  assert.doesNotMatch(serviceIndex, /ServiceVisual/);
  assert.match(services, /image=\{service\.image\}/);
  assert.match(serviceHero, /src=\{image\}/);
  assert.match(services, /alt=\{service\.imageAlt\}/);
  assert.match(about, /src=\{site\.heroImage\}/);
  assert.match(research, /No original results are claimed/);
  assert.match(research, /Proposed protocol/);
  assert.doesNotMatch(research, /<h2>Findings/);
  assert.match(read('components/ArticleLayout.tsx'), /editorial-\$\{kind\.toLowerCase\(\)\}/);
  assert.match(globals, /\.editorial-research \.article-hero-image img\{object-fit:contain\}/);
});

test('services index hero keeps readable copy and media tracks across breakpoints', () => {
  assert.match(globals, /\.service-index-hero\{width:min\(calc\(100% - 10vw\),var\(--content-max\)\);padding-inline:0;grid-template-columns:minmax\(0,1\.1fr\) minmax\(360px,\.9fr\)/);
  assert.match(globals, /\.service-index-hero h1\{max-width:11ch;font-size:clamp\(3\.1rem,4\.8vw,5\.35rem\)\}/);
  assert.match(globals, /@media\(max-width:1050px\)\{\.service-index-hero\{grid-template-columns:1fr\}/);
  assert.match(globals, /@media\(max-width:700px\)\{\.service-index-hero\{width:100%;padding-inline:5vw\}/);
});

test('all six service records expose the long-form content contract', () => {
  for (const key of ['image', 'audience', 'problem', 'inputs', 'workflow', 'deliverables', 'boundaries', 'qualityControls', 'scenarios', 'faq', 'related']) {
    const matches = site.match(new RegExp(`"?${key}"?\\s*:`, 'g')) || [];
    assert.ok(matches.length >= 6, `${key} must exist for all six services`);
  }
  for (const heading of ['Who this role is for', 'Inputs and approved sources', 'Workflow and deliverables', 'Quality checks', 'Decision boundaries', 'Frequently asked questions']) {
    assert.match(services, new RegExp(heading));
  }
});

test('contact page parent evidence uses the approved StealthAgents team photograph', () => {
  const section = contact.match(/<section className="parent-evidence">[\s\S]*?<\/section>/)?.[0];
  assert.ok(section, 'contact parent evidence section is missing');
  assert.match(section, /<p className="eyebrow">Before the first shift<\/p>/);
  assert.match(section, /<h2>Staffing support grounded in a documented handoff\.<\/h2>/);
  assert.match(section, /src="\/stealth-agents-team\.webp"/);
  assert.match(section, /alt="Official StealthAgents team in Bacolod"/);
  assert.match(section, /fill sizes="\(max-width: 900px\) 100vw, 54vw"/);
  assert.doesNotMatch(section, /chat-support-contact\.jpg/);
  assert.match(section, /src="\/stealth-agents-logo-black\.png"/);
  assert.match(section, /Staffing and managed operations partner/);

  const teamPhoto = new URL('public/stealth-agents-team.webp', root);
  assert.ok(existsSync(teamPhoto), 'approved StealthAgents team photo is missing');
  assert.equal(createHash('sha256').update(readFileSync(teamPhoto)).digest('hex'), '58d4a9d71f30927c0447a44ce91b818ba7a5f6ebcae495b64acaf5518161c721');
  assert.match(contactCss, /\.team-photo img\{object-position:center\}/);
});

test('homepage editorial hero retains the approved photograph, CTA and responsive layout without photo badges', () => {
  const hero = home.match(/<section className="art-hero">[\s\S]*?<\/section>/)?.[0];
  assert.ok(hero, 'homepage editorial hero is missing');
  assert.match(hero, /<figure className="art-photo">/);
  assert.match(hero, /<Image src="\/brand-studio\/cover\.webp" alt="A customer support specialist listening at her desk" width=\{1344\} height=\{768\} priority sizes="\(max-width: 760px\) 100vw, 55vw"/);
  assert.ok(existsSync(new URL('public/brand-studio/cover.webp', root)));
  assert.match(hero, /<CTA id="cta-home-hero-bookcall">Book a free consultation<\/CTA>/);
  assert.match(hero, /href="\/services">Explore support roles/);
  assert.doesNotMatch(hero, /context-thread|<figcaption>|Customer context|Approved answer|Right owner/);
  assert.match(editionCss, /hirechatsupport"\] main\[data-work-design\] \.art-hero\{grid-template-columns:minmax\(0,\.9fr\) minmax\(0,1fr\)/);
  assert.match(editionCss, /@media\(max-width:760px\)\{[^}]*\.art-hero\{grid-template-columns:1fr\}/);
  assert.match(editionCss, /\.art-photo > img\s*\{[^}]*object-fit:cover/);
});

test('homepage removes the separate message strip and prepares the context-first intro for dedicated responsive media', () => {
  assert.doesNotMatch(home, /conversation-band|thread-line|className="bubble/);
  assert.doesNotMatch(home, /I need help with my account\.|I have the context\. Let me check the approved path\.|This needs the account owner\. I will carry the details forward\./);
  assert.doesNotMatch(globals, /\.conversation-band|\.thread-line|\.bubble(?:\.|\{|\s)/);

  const intro = home.match(/<section className="section intro">[\s\S]*?<\/section>/)?.[0];
  assert.ok(intro, 'context-first intro section is missing');
  assert.match(intro, /<p className="eyebrow">A context first operating model<\/p>/);
  assert.match(intro, /<div className="intro-layout">/);
  assert.match(intro, /<div className="motion-copy intro-copy"><h2>More coverage should not mean less care\.<\/h2>/);
  assert.match(intro, /Chat support works when the person responding can find the right source/);
  assert.match(intro, /The assistant keeps routine conversations, documentation, and handoffs moving\./);
  assert.match(globals, /\.intro-layout\{display:grid/);
  assert.match(globals, /\.intro-layout:has\(\.intro-photo\)\{grid-template-columns:minmax\(280px,\.9fr\) minmax\(0,1\.1fr\)/);
  assert.match(globals, /\.intro-photo\{[^}]*aspect-ratio:4\/3/);
  assert.match(globals, /@media\(max-width:700px\)[\s\S]*?\.intro-layout:has\(\.intro-photo\)\{grid-template-columns:1fr/);

  assert.match(home, /src="\/editorial\/home-closing\/support-handoff-shared-desk\.webp"/);
  assert.match(home, /alt="Two colleagues reviewing support work together on a laptop"/);
});

test('homepage hero and service detail layouts follow the scoped review contract', () => {
  const homePhoto = new URL('public/editorial/chat-support-home-photo.jpg', root);
  assert.ok(existsSync(homePhoto));
  assert.equal(createHash('sha256').update(readFileSync(homePhoto)).digest('hex'), '9f94343f9edcd8f9f113019001c6e9081987890eb7d60233cdf7cac31e15e521');
  assert.match(site, /chat-support-home-photo\.jpg/);
  assert.match(layout, /chat-support-home-photo\.jpg/);
  assert.doesNotMatch(layout, /chat-support-home-hero-v2\.jpg/);
  assert.match(site, /Customer support professional wearing a headset while working at a laptop/);
  assert.doesNotMatch(home, /Illustrative chat support workflow scene|<figcaption>/);
  assert.doesNotMatch(services, /service-summary|Role at a glance|Review the inputs/);
  assert.match(services, /<ServiceHero /);
  assert.match(approvedServices, /<ServiceHero /);
  assert.match(serviceHero, /className="service-page-hero-copy"/);
  assert.match(serviceCss, /grid-template-columns: minmax\(0, 1fr\) minmax\(0, min\(35%, 420px\)\)/);
  assert.match(serviceCss, /@media \(max-width: 700px\)[\s\S]*?service-page-hero[\s\S]*?grid-template-columns: minmax\(0, 1fr\)/);
});

test('homepage closing CTA pairs preserved conversion copy with responsive approved photography', () => {
  const closing = home.match(/<section className="closing">[\s\S]*?<\/section>/)?.[0];
  assert.ok(closing, 'closing CTA section is missing');
  assert.match(closing, /Start with one recurring conversation/);
  assert.match(closing, /Build a support role that knows what to carry forward\./);
  assert.match(closing, /Bring the queue, knowledge source, and escalation points\. We will help turn them into a focused, reviewable role\./);
  assert.match(closing, /<CTA id="cta-home-closing-schedulecall">Schedule a free call<\/CTA>/);
  assert.match(closing, /src="\/editorial\/home-closing\/support-handoff-shared-desk\.webp"/);
  assert.match(closing, /alt="Two colleagues reviewing support work together on a laptop"/);
  assert.match(closing, /fill sizes="\(max-width: 700px\) 90vw, 42vw"/);
  assert.doesNotMatch(closing, /chat-support-home-photo\.jpg|chat-support-home-hero(?:-v2)?\.jpg|context-thread\/support-colleagues-desktop\.webp/);

  const closingPhoto = new URL('public/editorial/home-closing/support-handoff-shared-desk.webp', root);
  assert.ok(existsSync(closingPhoto), 'dedicated closing CTA photo is missing');
  assert.equal(createHash('sha256').update(readFileSync(closingPhoto)).digest('hex'), '013044c58cbdd4f0bc8c0f25e29cd7dff8c7b6044a103aff2b084d4cadf61b0a');
  assert.match(optimizationReview, /home-closing\/support-handoff-shared-desk\.webp.*1280×960.*Homepage closing CTA.*user-supplied.*Support_handoff_at_a_shared_desk\.png.*e98fcf6e0de5bb30ccae52c9d75985f9820eb967bca885fa2fb80fc0b18dcec7.*013044c58cbdd4f0bc8c0f25e29cd7dff8c7b6044a103aff2b084d4cadf61b0a/);

  assert.match(globals, /\.closing\{display:grid;grid-template-columns:minmax\(0,1fr\) minmax\(320px,\.9fr\)/);
  assert.match(globals, /\.closing-photo\{[^}]*aspect-ratio:4\/3/);
  assert.match(globals, /@media \(max-width:700px\)\{\.closing\{grid-template-columns:1fr/);
  assert.match(globals, /\.closing-photo img\{[^}]*object-position:58% center\}/);
});

test('Context Thread and service pages use distinct route-appropriate hero media', () => {
  const contextDesktop = new URL('public/editorial/context-thread/support-colleagues-desktop.webp', root);
  const contextMobile = new URL('public/editorial/context-thread/support-colleagues-mobile.webp', root);
  assert.ok(existsSync(contextDesktop), 'desktop Context Thread photo is missing');
  assert.ok(existsSync(contextMobile), 'mobile Context Thread photo is missing');
  assert.match(home, /<picture>/);
  assert.match(home, /media="\(max-width: 700px\)" srcSet="\/editorial\/context-thread\/support-colleagues-mobile\.webp" type="image\/webp"/);
  assert.match(home, /src="\/editorial\/context-thread\/support-colleagues-desktop\.webp"/);
  assert.match(home, /alt="Two colleagues reviewing a laptop together at a shared workstation"/);
  assert.match(home, /width="1200" height="1000" loading="lazy" decoding="async"/);
  assert.doesNotMatch(home, /source-conversation-owner\.svg/);
  assert.match(home, /workflow-image workflow-photo/);
  assert.match(imageCredits, /https:\/\/unsplash\.com\/photos\/UTw3j_aoIKM/);
  assert.match(imageCredits, /Christina @ wocintechchat\.com/);
  assert.match(imageCredits, /https:\/\/unsplash\.com\/license/);
  const serviceImages = [...site.matchAll(/image: '(\/editorial\/services-detail\/[^']+\.webp)'/g)].map((match) => match[1]);
  assert.equal(serviceImages.length, 6);
  assert.equal(new Set(serviceImages).size, 6);
  for (const image of serviceImages) {
    assert.ok(existsSync(new URL(`public${image}`, root)), `${image} must exist`);
  }
  const serviceImageHashes = serviceImages.map((image) => createHash('sha256').update(readFileSync(new URL(`public${image}`, root))).digest('hex'));
  assert.equal(new Set(serviceImageHashes).size, 6);
  assert.equal((site.match(/imagePosition:/g) || []).length, 6);
  assert.doesNotMatch(site, /image: '\/editorial\/service-[^']+\.svg'/);
  assert.match(globals, /\.workflow-image img\{object-fit:contain\}/);
  assert.match(globals, /\.workflow-photo img\{object-fit:cover;object-position:center\}/);
  assert.match(globals, /\.workflow-photo picture,\.workflow-photo img\{position:absolute;inset:0;width:100%;height:100%\}/);
  assert.match(globals, /\.service-detail-photo img\{object-fit:cover\}/);
  assert.match(globals, /\.service-hero--escalation \.service-detail-photo img\{object-fit:cover;object-position:center\}/);
});

test('Escalation coordination preserves the verified photo and service links in the shared hero', () => {
  const hero = new URL('public/editorial/services-detail/customer-escalation.webp', root);
  const indexThumbnail = new URL('public/editorial/services-index/customer-escalation.webp', root);
  assert.ok(existsSync(hero));
  assert.equal(createHash('sha256').update(readFileSync(indexThumbnail)).digest('hex'), 'f46ba7b3dfe5fff5fb3ab67105c9f0292b737b3de19dcebc233be6bd3380931b');
  assert.match(site, /slug: 'customer-escalation', name: 'Escalation coordination', short: 'Keep high context issues visible until the accountable owner resolves them\.'/);
  assert.match(site, /imageAlt: 'Two colleagues coordinating a handoff over a shared tablet'/);
  assert.match(servicesIndex, /'customer-escalation':[\s\S]*?src: '\/editorial\/services-index\/customer-escalation\.webp'/);
  assert.match(services, /<ServiceHero[^>]+imagePosition=\{service\.imagePosition\}/s);
  assert.match(serviceHero, /style=\{\{ objectPosition: imagePosition \}\}/);
  assert.match(serviceHero, /href="\/services"/);
  assert.match(serviceHero, /href="\/contact-us"/);
  assert.match(services, /Discuss this role in a free call/);
  assert.match(serviceCss, /service-page-hero-photo img[\s\S]*?object-fit: cover/);
});

test('all service workflows use complete route-matched icon tuples while preserving ordered-list semantics', () => {
  const expectedIconMap = {
    'live-chat-support': ['ClipboardCheckIcon', 'UserCheckIcon', 'DocumentTextIcon', 'AlertCircleIcon'],
    'helpdesk-triage': ['DocumentTextIcon', 'ClipboardCheckIcon', 'AlertCircleIcon', 'UserCheckIcon'],
    'knowledge-base-support': ['ClipboardCheckIcon', 'AlertCircleIcon', 'DocumentTextIcon', 'UserCheckIcon'],
    'qa-review-support': ['ClipboardCheckIcon', 'AlertCircleIcon', 'DocumentTextIcon', 'UserCheckIcon'],
    'customer-escalation': ['AlertCircleIcon', 'DocumentTextIcon', 'UserCheckIcon', 'ClipboardCheckIcon'],
    'multichannel-support': ['AlertCircleIcon', 'UserCheckIcon', 'DocumentTextIcon', 'ClipboardCheckIcon'],
  };
  for (const [slug, iconNames] of Object.entries(expectedIconMap)) {
    assert.match(services, new RegExp(`'${slug}': \\[${iconNames.join(', ')}\\]`));
  }
  assert.match(services, /const workflowIcons = serviceWorkflowIcons\[service\.slug as ServiceWorkflowSlug\]/);
  assert.match(services, /if \(!workflowIcons \|\| workflowIcons\.length !== service\.workflow\.length\) throw new Error\(`Workflow icon count mismatch for \$\{service\.slug\}`\)/);
  assert.match(services, /<ol className="service-workflow-list">/);
  assert.match(services, /<li key=\{item\}><span className="service-workflow-icon" aria-hidden="true"><WorkflowIcon \/><\/span><p>\{item\}<\/p><\/li>/);
  assert.doesNotMatch(services, /role="(?:none|presentation)"/);
  assert.doesNotMatch(services, /String\(index \+ 1\)\.padStart/);
  for (const name of ['AlertCircleIcon', 'DocumentTextIcon', 'UserCheckIcon', 'ClipboardCheckIcon']) {
    assert.match(icons, new RegExp(`export function ${name}\\(\\)`));
  }
  assert.equal((icons.match(/focusable="false"/g) || []).length >= 4, true);
  assert.match(globals, /\.service-workflow-list\{list-style:none/);
  assert.match(globals, /\.service-workflow-icon\{[^}]*width:2\.5rem;height:2\.5rem;[^}]*color:var\(--primary\)/);
  assert.match(globals, /\.service-workflow-icon svg\{[^}]*width:1\.5rem;height:1\.5rem;[^}]*fill:none;stroke:currentColor/);
  assert.match(globals, /\.service-workflow-list li\{display:grid;grid-template-columns:2\.5rem 1fr/);
  assert.doesNotMatch(servicesIndex, /service-workflow-icon|serviceWorkflowIcons/);
});

test('wide service and editorial heroes retain useful tracks without nested viewport padding', () => {
  assert.doesNotMatch(servicesIndex, /<figcaption>|Illustrative support operations scene/);
  assert.doesNotMatch(services, /<figcaption>|Illustrative .* workflow scene/);
  assert.doesNotMatch(blogIndex, /<figcaption>|Editorial illustration/);
  assert.doesNotMatch(researchIndex, /<figcaption>|Editorial illustration/);
  assert.match(globals, /\.service-hero,\.editorial-index-hero\{width:min\(calc\(100% - 10vw\),var\(--content-max\)\);padding-inline:0/);
  assert.match(globals, /\.service-hero-copy h1\{[^}]*overflow-wrap:normal;word-break:normal;hyphens:none/);
  assert.match(globals, /@media\(max-width:1100px\)\{\.service-hero,\.editorial-index-hero\{grid-template-columns:1fr/);
});

test('service detail chapters share the hero gutter and stay left aligned at every breakpoint', () => {
  assert.match(globals, /\.service-manual\{width:min\(calc\(100% - 10vw\),var\(--content-max\)\);margin-inline:auto;padding-inline:0;text-align:left\}/);
  assert.match(globals, /\.service-prose\{width:min\(100%,1020px\);margin:0;text-align:left\}/);
  assert.match(globals, /\.service-prose :is\(h2,h3,p,ul,ol,details,\.button\)\{text-align:left\}/);
  assert.match(globals, /@media\(max-width:700px\)\{\.service-manual\{width:100%;padding-inline:5vw\}\}/);
});

test('blog and research category controls filter published cards with history and reset support', () => {
  for (const source of [blogIndex, researchIndex]) {
    assert.match(source, /CategoryFilter/);
    assert.match(source, /data-editorial-card data-category=/);
    assert.match(source, /editorial-empty/);
  }
  assert.match(categoryFilter, /aria-pressed=\{active === option\.name\}/);
  assert.match(categoryFilter, /window\.history\.pushState/);
  assert.match(categoryFilter, /addEventListener\('popstate'/);
  assert.match(categoryFilter, /category === 'All'.*searchParams\.delete\('category'\)/s);
  assert.match(categoryFilter, /card\.hidden = !matchesCategory/);
  assert.match(globals, /\.category-button\{min-height:44px/);
  assert.match(globals, /\.editorial-card-grid \[data-editorial-card\]\[hidden\]\{display:none!important\}/);
});

test('footer exposes grouped navigation and a readable mobile flow', () => {
  assert.match(chrome, /className="site-footer"/);
  assert.match(chrome, /aria-label="Explore"/);
  assert.match(chrome, /aria-label="Support services"/);
  assert.match(chrome, /site\.services\.map/);
  assert.match(chrome, /href="\/contact-us">Discuss a support role/);
  assert.match(globals, /\.footer-main\{[^}]*grid-template-columns:minmax\(260px,1\.15fr\) minmax\(150px,\.55fr\) minmax\(300px,1fr\)/);
  assert.match(globals, /@media\(max-width:700px\).*?\.footer-main\{grid-template-columns:1fr/s);
});

test('buyer journey pages expose distinct decision support and verified conversion guidance', () => {
  for (const requirement of ['Who this works for', 'Common chat workflows', 'Onboarding and escalation', 'Buyer decision support']) assert.match(home, new RegExp(requirement));
  assert.match(home, /src="\/brand-studio\/cover\.webp"/);
  assert.match(servicesIndex, /<ServiceCatalog directory notes=\{/);
  assert.match(servicesIndex, /s\.problem, \.\.\.s\.tasks\.slice\(0, 3\)/);
  assert.match(servicesIndex, /Where do customers get stuck\?/);
  assert.match(servicesIndex, /<ApprovedServiceDirectory \/>/);
  assert.match(serviceCatalog, /Find support for the next conversation/);
  assert.match(serviceCatalog, /href=\{`\/services\/\$\{service\.slug\}\x60\}/);
  assert.match(serviceCatalog, /<h3>\{service\.name\}<\/h3><p>\{service\.short\}<\/p>/);
  assert.match(serviceCatalog, /Example assignment/);
  assert.match(serviceCatalog, /\{note && <p>\{note\}<\/p>\}/);
  assert.match(serviceCatalog, /View role/);
  assert.match(contact, /When you submit, your request is sent for review/);
  assert.match(contact, /Validation messages stay beside the form/);
  assert.match(contact, /thank you page, where the existing scheduling flow is available/);
  assert.match(contact, /contact-form-card[\s\S]*<ReviewRail/);
  assert.match(read('app/contact-us/contact.css'), /\.contact-intro,\.contact-form-card,\.contact-fold>\.reviews-block\{grid-column:1;grid-row:auto\}/);
});

test('editorial indexes frame published content by practical use without changing filtering', () => {
  assert.match(blogIndex, /Practical takeaway/);
  assert.match(blogIndex, /Move from a support problem to a practical next step/);
  assert.match(researchIndex, /Operational question/);
  assert.match(researchIndex, /They do not present original measured results/);
  assert.match(read('components/ArticleLayout.tsx'), /Operational question and proposed evidence path/);
  assert.match(globals, /aspect-ratio:16\/9;object-fit:cover/);
  assert.match(globals, /max-width:68ch/);
});

test('footer includes core journeys plus grouped company and legal destinations', () => {
  for (const href of ['/services', '/blog', '/research', '/contact-us', '/about', '/privacy', '/terms']) assert.match(chrome, new RegExp(`href="\\${href}"`));
  assert.match(chrome, /aria-label="Company and legal"/);
  assert.match(globals, /footer-main\{grid-template-columns:minmax\(230px,1\.1fr\)/);
});

test('editorial routes use the shared article system with TOC and supporting sidebar', () => {
  assert.match(read('app/blog/[slug]/page.tsx'), /ArticleLayout/);
  assert.match(read('app/research/[slug]/page.tsx'), /ArticleLayout/);
  assert.ok(existsSync(new URL('components/ArticleLayout.tsx', root)));
  assert.match(globals, /\.article-body>section>div\[id\]\{scroll-margin-top:calc\(var\(--header-height\) \+ 2rem\)\}/);
});

test('forbidden decorative labels and visible dash punctuation are absent from commercial templates', () => {
  for (const source of visibleSources) {
    assert.doesNotMatch(source, /0\{index\s*\+\s*1\}|>0[1-9]</);
    assert.doesNotMatch(source, /[—–]/);
  }
});

test('contact has an intentional FAQ treatment and compact desktop full-form layout', () => {
  assert.match(contactCss, /\.contact-faq\{/);
  assert.match(contactCss, /\.contact-form-card \.lead-form/);
  assert.match(contactCss, /@media\(min-width:1051px\)/);
  assert.match(contactCss, /grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(globals, /\.lead-form label\{display:block/);
});

test('public endpoints enforce bounded input, content type, timeouts, and basic abuse protection', () => {
  const leadRoute = read('app/api/submit-lead/handler.ts');
  const contactLeadRoute = read('app/api/submit-lead/contact/route.ts');
  const leadForm = read('components/LeadForm.tsx');
  const trackingRoute = read('app/ingest/track/route.ts');
  assert.match(contactLeadRoute, /handleLead\(request, true\)/);
  assert.match(leadForm, /submit-lead\/contact/);
  assert.match(leadRoute, /new Set\(keys\)\.size !== keys\.length/);
  for (const source of [leadRoute, trackingRoute]) {
    assert.match(source, /readBoundedBody/);
    assert.match(source, /content-type/i);
    assert.match(source, /\.allow\(/);
    assert.match(source, /AbortSignal\.timeout/);
    assert.match(source, /catch/);
  }
});

test('editorial source avoids the rejected template paragraphs', () => {
  const blog = read('lib/content.ts');
  const research = read('lib/october-12/researchPosts.ts');
  assert.doesNotMatch(blog, /Recurring work becomes fragile when status lives in inboxes/);
  assert.doesNotMatch(blog, /Use the first review to narrow the role before you expand it/);
  assert.doesNotMatch(research, /research question HCS-R-\d+-\d+ asks whether[^\n]+Reviewers retain original customer wording[^\n]+Report numerators with denominators/);
});

test('official assets, subsidiary icon, and security headers are configured', () => {
  for (const asset of ['public/stealth-agents-team.webp', 'public/stealth-agents-logo-black.png', 'app/icon.svg']) {
    assert.ok(existsSync(new URL(asset, root)), `${asset} missing`);
  }
  for (const header of ['Strict-Transport-Security', 'Content-Security-Policy', 'X-Content-Type-Options', 'Referrer-Policy', 'Permissions-Policy']) {
    assert.match(nextConfig, new RegExp(header));
  }
  assert.doesNotMatch(layout, /TimedLeadModal/);
});
