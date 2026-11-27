import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Annisa Fathimatuz Zahra | Informatics Graduate • Frontend Developer',
  description: 'Portofolio resmi Annisa Fathimatuz Zahra (A.Md.Kom) - Lulusan D3 Teknik Informatika Politeknik Negeri Indramayu (IPK 3,94/4,00). Berpengalaman sebagai Frontend Developer (Next.js, React, Figma) dengan ketertarikan pada IT Technical Writing dan Software QA.',
  keywords: [
    'Annisa Fathimatuz Zahra',
    'Frontend Developer',
    'IT Technical Writer',
    'Software Quality Assurance',
    'Technical Documentation',
    'Politeknik Negeri Indramayu',
    'Polindra D3 Teknik Informatika',
    'Next.js',
    'Figma',
    'UML & Flowchart'
  ],
  authors: [{ name: 'Annisa Fathimatuz Zahra' }],
  creator: 'Annisa Fathimatuz Zahra',
  openGraph: {
    title: 'Annisa Fathimatuz Zahra | Informatics Graduate • Frontend Developer',
    description: 'Lulusan D3 Teknik Informatika dengan pengalaman Frontend Development, penyusunan dokumentasi teknis/UML, dan pengujian perangkat lunak dasar.',
    type: 'website',
    locale: 'id_ID',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=JetBrains+Mono:wght@400;500;600&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body>
        <div className="noise-overlay" aria-hidden="true"></div>
        {children}
      </body>
    </html>
  );
}
