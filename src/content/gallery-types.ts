export type GalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
  sourceLabel: string;
  sourceUrl: string;
  position?: string;
  thumbnailFit?: "cover" | "contain";
};

export type GalleryCollection = {
  title: string;
  description: string;
  photos: readonly GalleryPhoto[];
};
