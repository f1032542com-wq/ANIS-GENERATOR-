
export enum ImageStyle {
  None = "None",
  Illustration = "2D Illustration",
  ThreeDRender = "3D Render",
  Photography = "Realistic Photography",
  Painting = "Artistic Painting",
  Anime = "Cartoon / Anime",
}

export type AspectRatio = "1:1" | "16:9" | "9:16" | "4:3" | "3:4";

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}
