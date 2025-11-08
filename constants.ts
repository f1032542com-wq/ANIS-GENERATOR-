
import { ImageStyle, AspectRatio } from './types';

export const IMAGE_STYLES: { value: ImageStyle; label: string, promptPrefix: string }[] = [
  { value: ImageStyle.None, label: "Default", promptPrefix: "" },
  { value: ImageStyle.Illustration, label: "🧍 2D Illustration", promptPrefix: "2D illustration, digital art, clean lines, vibrant colors. " },
  { value: ImageStyle.ThreeDRender, label: "🧊 3D Render", promptPrefix: "3D render, photorealistic, cinematic lighting, octane render, unreal engine. " },
  { value: ImageStyle.Photography, label: "🌍 Realistic Photo", promptPrefix: "Realistic photography, hyperdetailed, dramatic lighting, 50mm lens. " },
  { value: ImageStyle.Painting, label: "🖌️ Artistic Painting", promptPrefix: "Artistic painting, oil on canvas, expressive brushstrokes, impressionistic style. " },
  { value: ImageStyle.Anime, label: "🎭 Cartoon / Anime", promptPrefix: "Anime style, vibrant, detailed, manga art, Studio Ghibli inspired. " },
];

export const ASPECT_RATIOS: AspectRatio[] = ["1:1", "16:9", "9:16", "4:3", "3:4"];
