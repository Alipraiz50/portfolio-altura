// data/portfolio.js

export const ABOUT_TEXT = `I’m Altura, a content creator, video editor, and creative director driven by visual storytelling and clean, cinematic style. I specialize in transforming ideas into memorable digital experiences—whether it’s product videos, lifestyle visuals, brand stories, or short-form content that grabs attention instantly.

With a strong background in film direction and editing, I blend creativity with strategy to produce visuals that not only look good but connect. Every project I take on is built with intention: sharp framing, thoughtful pacing, powerful emotion, and a clear message.

I’ve worked across multiple industries, helping brands communicate their identity with high-quality content that stands out in a crowded digital space. From concept development to final delivery, I bring a polished, professional approach that elevates every project.

My work is bold. My style is intentional. My goal is simple: to create visuals that people feel, remember, and share.`;

export const WORK_INTRO = {
  title: "Aafro Shots – My Creative Playground",
  description: "Aafro Shots is the visual archive of my latest work—an evolving collection of photography, behind-the-scenes moments, product shoots, lifestyle sessions, and cinematic stills. It’s where I showcase the raw creativity behind my projects and experiment with new ideas, styles, and techniques. This page reflects the heart of my process—capturing authentic moments, striking compositions, and the energy behind each shoot. Whether it’s brand photography, portraits, or creative experiments, Afro Shots gives viewers a closer look at the visuals that inspire my next big idea."
};

// Using the URLs from your prompt. 
// In a real production, download these and put them in your public folder for better performance.
export const GALLERY_ITEMS = [
  { type: 'video', src: 'https://files.catbox.moe/dummy_video1.mp4', poster: 'https://i.imgur.com/placehold.jpg', span: 'col-span-1 row-span-2' }, // Placeholder for the Phone Notification Video
  { type: 'image', src: 'https://i.imgur.com/uR1u2tT.jpeg', span: 'col-span-1 row-span-1' }, // Man reading magazine
  { type: 'video', src: 'https://files.catbox.moe/dummy_video2.mp4', span: 'col-span-2 row-span-2' }, // Placeholder for Perfume Commercial (Big feature)
  { type: 'image', src: 'https://i.imgur.com/8zXlqCg.jpeg', span: 'col-span-1 row-span-1' }, // Man bending
  { type: 'image', src: 'https://i.imgur.com/qE4Jv9s.jpeg', span: 'col-span-1 row-span-1' }, // Man standing
  { type: 'video', src: 'https://files.catbox.moe/dummy_video3.mp4', span: 'col-span-2 row-span-1' }, // Placeholder for Cooking Video
];

// Note: Since I cannot extract direct raw video links from the chat interface effectively, 
// please replace the 'src' strings above with the local paths to your downloaded videos (e.g., '/videos/perfume.mp4').