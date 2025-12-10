import "./globals.css";

export const metadata = {
  title: 'Altura | Creative Director',
  description: 'Visual Storytelling and Cinematic Editing',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Load Fonts via CDN to avoid build errors */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&family=Syne:wght@400..800&display=swap" 
          rel="stylesheet" 
        />
      </head>
      
      {/* 
        We manually set the CSS variables here so Tailwind can still use 
        font-display (Syne) and font-sans (Manrope) without breaking.
      */}
      <body 
        className="bg-black text-white font-sans overflow-x-hidden"
        style={{
          '--font-syne': "'Syne', sans-serif",
          '--font-manrope': "'Manrope', sans-serif"
        }}
      >
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12 flex justify-between items-center mix-blend-difference">
          
          {/* LOGO AT TOP LEFT */}
          <a href="#" className="relative w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden border border-white/20 hover:border-orange-500 transition-colors">
            <img 
              src="/logo.jpg" 
              alt="Altura" 
              className="w-full h-full object-cover" 
            />
          </a>
          
          <div className="flex gap-6 md:gap-8 text-xs md:text-sm uppercase tracking-widest font-bold text-gray-300">
            <a href="#about" className="hover:text-orange-500 transition-colors">About</a>
            <a href="#work" className="hover:text-orange-500 transition-colors">Work</a>
            <a href="mailto:contact@altura.com" className="hover:text-orange-500 transition-colors">Contact</a>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}