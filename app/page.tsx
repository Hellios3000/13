import { siteData } from '../data/pages';
import * as Sections from '../components/Sections';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: siteData.home.title,
  description: siteData.home.description,
};

export default function HomePage() {
  const data = siteData.home;
  
  return (
    <>
      {data.sections.map((section: any, index: number) => {
        const Component = (Sections as any)[section.type];
        return Component ? <Component key={index} {...section} /> : null;
      })}
    </>
  );
}