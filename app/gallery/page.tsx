import MouseScaleGallery from '@/components/MouseScaleGallery';

export default function GalleryPage() {
  return (
    <main className="bg-black min-h-screen pt-32 pb-24">
      <div className="px-4 md:px-12 lg:px-24 mb-24">
        <h1 className="text-6xl md:text-[8vw] leading-[0.85] font-display font-bold uppercase tracking-tighter">
          Gallery
        </h1>
        <p className="text-gray-400 font-mono mt-8 uppercase tracking-widest">
          [ Selected Works ]
        </p>
      </div>
      <div className="px-4 md:px-12 lg:px-24">
        <MouseScaleGallery />
      </div>
    </main>
  );
}
