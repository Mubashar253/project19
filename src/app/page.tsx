import Image from "next/image";

const images = [
  "/MH.jpg",
  "/Malik.jpg",
  "/M.jpg",
  "/hassan.jpg",
  "/mubashar.jpg",
  "/Malik M.jpg",
];

export default function Gallery() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold text-center text-blue-600 mb-10">
        My Image Gallery
      </h1>

      <p className="text-center max-w-2xl mx-auto text-gray-700 mb-8">
        Hi, I’m <span className="font-semibold">Malik Mubashar Hassan</span>. 
        This is a simple **image gallery project** built with Next.js 15, TypeScript, 
        and Tailwind CSS. It displays images in a responsive grid layout with hover effects.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((src, index) => (
          <div
            key={index}
            className="relative aspect-square w-full overflow-hidden rounded-lg shadow hover:scale-105 transition-transform duration-300"
          >
            <Image
              src={src}
              alt={`Gallery Image ${index + 1}`}
              fill
              className="object-cover"
              priority={index < 3}
            />
          </div>
        ))}
      </div>
    </main>
  );
}
