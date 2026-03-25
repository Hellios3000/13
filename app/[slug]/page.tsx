import { siteData } from '../../data/pages';
import * as Sections from '../../components/Sections';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = (siteData as any)[slug];
  if (!page) return { title: '404' };
  return {
    title: page.title,
    description: page.description,
  };
}

export default async function DynamicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = (siteData as any)[slug];

  if (!page) notFound();

  return (
    <>
      {page.sections.map((section: any, index: number) => {
        const Component = (Sections as any)[section.type];
        return Component ? <Component key={index} {...section} /> : null;
      })}
    </>
  );
}