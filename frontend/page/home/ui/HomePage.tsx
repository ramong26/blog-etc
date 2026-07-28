import Image from 'next/image';

export function HomePage() {
  return (
    <div className="relative h-screen w-full">
      <Image
        src="/test2.png"
        alt="homepage"
        fill
        className="object-cover"
        priority
      />
    </div>
  );
}
