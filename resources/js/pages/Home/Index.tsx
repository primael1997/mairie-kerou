import HeroBanner from '@/components/HeroBanner';
import StatsSection from '@/components/StatSection';
import SectionTitle from '@/components/SectionTitle';
import Section from '@/components/Section';
import PublicLayout from '@/components/layouts/PublicLayout';
import ServicesSection, { ServiceCategoryData } from '@/components/ServicesSection';
import NewsSection, { NewsItem } from '@/components/NewsSection';
import ProjectsSection from '@/components/ProjetSection';
import DocumentsSection from '@/components/DocumentSection';
import PartnersSection from '@/components/PartenaireSection';
import Newsletter from '@/components/Newsletter';
import { ProjectCardProps } from '@/components/ProjetCard';
import { DocumentItem } from '@/components/DocumentCard';

interface IndexProps {
    categories: ServiceCategoryData[];
    projets: ProjectCardProps[];
    posts: NewsItem[];
    documents: DocumentItem[];
}

const news = [
    { id: 1, title: '[Titre de l’actualité 1]', date: '[DATE]', category: 'Mairie', href: '/publications/actualites/1' },
    { id: 2, title: '[Titre de l’actualité 2]', date: '[DATE]', category: 'Projets', href: '/publications/actualites/2' },
    { id: 3, title: '[Titre de l’actualité 3]', date: '[DATE]', category: 'Culture', href: '/publications/actualites/3' },
];

export default function Index({ categories, projets, posts, documents }: IndexProps) {

    return (
        <>
            <PublicLayout>

                <HeroBanner image="/images/hero.jpg" news={news}/>

                <StatsSection />

                <ServicesSection categories={categories} />

                <NewsSection posts={posts} />

                <ProjectsSection projets={projets} />

                <DocumentsSection documents={documents}/>

                <PartnersSection />

                <Newsletter />

            </PublicLayout>

        </>
    );
}
