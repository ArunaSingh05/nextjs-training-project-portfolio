'use client'

import Image from 'next/image';

export default function MarketingProjects() {
  const images = Array.from({ length: 40 }, (_, index) => ({
    id: index,
    // 600x400 random images from picsum
    src: `https://picsum.photos/seed/${index + 1}/600/400`,
    alt: `Project image ${index + 1}`,
  }));

  return (
    <main className="py-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight">Marketing Projects</h1>
          <p className="text-sm text-gray-500 mt-1">A gallery of recent work (4 x 10).</p>
        </div>

        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((img) => (
            <article
              key={img.id}
              className="group rounded-xl border border-gray-200/60 dark:border-gray-800 bg-white/70 dark:bg-gray-900/60 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex h-40 items-center justify-center p-0 overflow-hidden rounded-t-xl">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform"
                />
              </div>
              <div className="border-t border-gray-200/60 dark:border-gray-800 px-4 py-3">
                <p className="text-sm text-gray-600 dark:text-gray-300">{img.alt}</p>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
