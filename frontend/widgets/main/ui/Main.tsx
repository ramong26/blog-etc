import { ReactNode } from 'react';

interface MainProps {
  children: ReactNode;
}
export function Main({ children }: MainProps) {
  return (
    <main className="relative mx-auto my-20 w-full max-w-3xl px-4 has-[#blog-home]:mt-12 has-[#blog-home]:mb-18 has-[#blog-home]:px-5 has-[#note-detail]:mt-12 has-[#note-detail]:mb-18 has-[#note-detail]:max-w-[720px] has-[#note-detail]:px-5 has-[#notes-page]:mt-12 has-[#notes-page]:mb-18 has-[#notes-page]:px-5 has-[#post-detail]:mt-12 has-[#post-detail]:mb-18 has-[#post-detail]:max-w-[720px] has-[#post-detail]:px-5 has-[#posts-page]:mt-12 has-[#posts-page]:mb-18 has-[#posts-page]:px-5 has-[#project-detail]:mt-12 has-[#project-detail]:mb-18 has-[#project-detail]:px-5 has-[#projects-page]:mt-12 has-[#projects-page]:mb-18 has-[#projects-page]:px-5 sm:px-0 sm:has-[#blog-home]:mt-20 sm:has-[#blog-home]:mb-30 sm:has-[#blog-home]:px-6 sm:has-[#note-detail]:mb-30 sm:has-[#note-detail]:px-6 sm:has-[#notes-page]:mt-18 sm:has-[#notes-page]:mb-30 sm:has-[#notes-page]:px-6 sm:has-[#post-detail]:mb-30 sm:has-[#post-detail]:px-6 sm:has-[#posts-page]:mt-18 sm:has-[#posts-page]:mb-30 sm:has-[#posts-page]:px-6 sm:has-[#project-detail]:mb-30 sm:has-[#project-detail]:px-6 sm:has-[#projects-page]:mt-18 sm:has-[#projects-page]:mb-30 sm:has-[#projects-page]:px-6">
      {children}
    </main>
  );
}
