import editorial from './archive-editorial.json';
import { site } from './site';
import type { BlogPost, ResearchPost } from './types';
import { november03BlogPosts } from './november03-blog';
import { november04BlogPosts } from './november04-blog';
import { november05BlogPosts } from './november05-blog';
import { november06BlogPosts } from './november06-blog';
import { november09BlogPosts } from './november09-blog';
import { november10BlogPosts } from './november10-blog';
import { november11BlogPosts } from './november11-blog';
import { november16BlogPosts } from './november16-blog';
import { november17BlogPosts } from './november17-blog';
import { november20BlogPosts } from './november20-blog';
import { november22BlogPosts } from './november22-blog';
import { november21BlogPosts } from './november21-blog';
import { november19BlogPosts } from './november19-blog';
import { november18BlogPosts } from './november18-blog';
import { november23BlogPosts } from './november23-blog';
import { november24BlogPosts } from './november24-blog';
import { november08BlogPosts } from './november08-blog';
import { november07BlogPosts } from './november07-blog';
import { november02BlogPosts } from './november02-blog';
import { november01BlogPosts } from './november01-blog';
import { november03ResearchPosts } from './november03-research';
import { november04ResearchPosts } from './november04-research';
import { november05ResearchPosts } from './november05-research';
import { november06ResearchPosts } from './november06-research';
import { november09ResearchPosts } from './november09-research';
import { november10ResearchPosts } from './november10-research';
import { november11ResearchPosts } from './november11-research';
import { november16ResearchPosts } from './november16-research';
import { november17ResearchPosts } from './november17-research';
import { november20ResearchPosts } from './november20-research';
import { november22ResearchPosts } from './november22-research';
import { november21ResearchPosts } from './november21-research';
import { november19ResearchPosts } from './november19-research';
import { november18ResearchPosts } from './november18-research';
import { november23ResearchPosts } from './november23-research';
import { november24ResearchPosts } from './november24-research';
import { november08ResearchPosts } from './november08-research';
import { november07ResearchPosts } from './november07-research';
import { november02ResearchPosts } from './november02-research';
import { november01ResearchPosts } from './november01-research';
import { october12BlogPosts } from './october-12/blogPosts';
import { october12ResearchPosts } from './october-12/researchPosts';
import { october22BlogPosts } from './october22-blog';
import { october22ResearchPosts } from './october22-research';
import { october27BlogPosts } from './october27-blog';
import { october27ResearchPosts } from './october27-research';
import { october28BlogPosts, october28ResearchPosts } from './october28-batch';
import { december18BlogPosts } from './december18-blog';
import { december19BlogPosts } from './december19-blog';
import { december29BlogPosts } from './december29-blog';
import { december30BlogPosts } from './december30-blog';

const allBlogPosts: BlogPost[] = [
  ...december30BlogPosts,
  ...december29BlogPosts,
  ...december19BlogPosts,
  ...december18BlogPosts,
  ...november11BlogPosts, ...november10BlogPosts, ...november09BlogPosts, ...november16BlogPosts, ...november17BlogPosts, ...november20BlogPosts, ...november22BlogPosts, ...november21BlogPosts, ...november19BlogPosts, ...november18BlogPosts, ...november23BlogPosts, ...november24BlogPosts, ...november08BlogPosts, ...november07BlogPosts,
  ...november06BlogPosts, ...november05BlogPosts, ...november03BlogPosts, ...november02BlogPosts, ...november01BlogPosts,
  ...october28BlogPosts,
  ...october27BlogPosts,
  ...october22BlogPosts,
  ...october12BlogPosts,





].sort((a,b)=>String(b.publishedAt).localeCompare(String(a.publishedAt)));
const allResearchPosts: ResearchPost[] = [
  ...november11ResearchPosts, ...november10ResearchPosts, ...november09ResearchPosts, ...november16ResearchPosts, ...november17ResearchPosts, ...november20ResearchPosts, ...november22ResearchPosts, ...november21ResearchPosts, ...november19ResearchPosts, ...november18ResearchPosts, ...november23ResearchPosts, ...november24ResearchPosts, ...november08ResearchPosts, ...november07ResearchPosts,
  ...november06ResearchPosts, ...november05ResearchPosts, ...november03ResearchPosts, ...november02ResearchPosts, ...november01ResearchPosts,
  ...october28ResearchPosts,
  ...october27ResearchPosts,
  ...october22ResearchPosts,
  ...october12ResearchPosts,




















].sort((a,b)=>String(b.publishedAt).localeCompare(String(a.publishedAt)));

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/contact-us', label: 'Contact Us' }
];


const articleEdits: Record<string, { title?: string; description?: string; summary?: string }> = editorial.edits;
const hiddenEditions: Record<string, string> = { ...editorial.earlier, ...editorial.redirects };

function archiveIndex<T extends { slug: string; title: string }>(posts: T[], section: string) {
  const seen = new Set<string>();
  return posts.filter(post => {
    const path = '/' + section + '/' + post.slug;
    Object.assign(post, articleEdits[path]);
    if (seen.has(path) || hiddenEditions[path]) return false;
    seen.add(path);
    return true;
  });
}

export const blogPosts = archiveIndex(allBlogPosts, 'blog');
export const researchPosts = archiveIndex(allResearchPosts, 'research');

export function serviceBySlug(slug: string) { return site.services.find((service) => service.slug === slug); }
export function blogBySlug(slug: string) { return allBlogPosts.find((post) => post.slug === slug); }
export function researchBySlug(slug: string) { return allResearchPosts.find((post) => post.slug === slug); }
