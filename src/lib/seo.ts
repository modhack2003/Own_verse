import type { Metadata } from 'next';

export const SITE_URL = 'https://bikram-cyber.vercel.app';
export const SITE_NAME = 'Bikram Dey';
export const SITE_TITLE = `${SITE_NAME} | Cybersecurity Specialist & Penetration Tester`;
export const SITE_DESCRIPTION =
  'Explore Bikram Dey’s cybersecurity portfolio, including web application testing projects, bug bounty findings, certifications and security articles.';
export const PERSON_ID = `${SITE_URL}/#person`;

export function publicMetadata(title: string, description: string, path: string): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', siteName: SITE_NAME, images: [{ url: `${SITE_URL}/social-preview.jpg`, width: 1280, height: 640, alt: 'Bikram Dey — cybersecurity portfolio' }] },
    twitter: { card: 'summary_large_image', title, description, images: [`${SITE_URL}/social-preview.jpg`] },
  };
}
/** Escape markup before embedding any content-controlled text in a JSON-LD script. */
export const jsonLd = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');

export function profileJsonLd(profile: {
  name: string;
  title: string;
  github: string;
  linkedin: string;
} | null) {
  const home = `${SITE_URL}/`;
  const websiteId = `${home}#website`;
  return jsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': websiteId, name: SITE_NAME, url: home, publisher: { '@id': PERSON_ID } },
      {
        '@type': 'ProfilePage',
        url: home,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        isPartOf: { '@id': websiteId },
        mainEntity: {
          '@type': 'Person',
          '@id': PERSON_ID,
          name: profile?.name || SITE_NAME,
          url: home,
          jobTitle: profile?.title.split('|')[0].trim() || 'Cybersecurity Specialist',
          sameAs: [profile?.github, profile?.linkedin].filter(Boolean),
        },
      },
    ],
  });
}
