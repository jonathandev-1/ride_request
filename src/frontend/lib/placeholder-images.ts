
export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const PlaceHolderImages: ImagePlaceholder[] = [
  {
    "id": "landing-hero",
    "description": "City skyline at night with car lights",
    "imageUrl": "https://picsum.photos/seed/voyage1/1200/800",
    "imageHint": "city night"
  },
  {
    "id": "driver-avatar",
    "description": "Professional driver portrait",
    "imageUrl": "https://picsum.photos/seed/driver/200/200",
    "imageHint": "man portrait"
  },
  {
    "id": "car-standard",
    "description": "Sleek modern sedan",
    "imageUrl": "https://picsum.photos/seed/car1/400/300",
    "imageHint": "modern car"
  }
];
