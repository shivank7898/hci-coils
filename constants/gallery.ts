const BASE = process.env.EXPO_PUBLIC_GALLERY_BASE_URL || '';

export type GalleryImage = {
    id: string;
    endpoint: string;
};

export const GALLERY_IMAGES: GalleryImage[] = [
    { id: 'IMG_6893', endpoint: '/IMG_6893.jpg' },
    { id: 'IMG_6894', endpoint: '/IMG_6894.jpg' },
    { id: 'IMG_6895', endpoint: '/IMG_6895.jpg' },
    { id: 'IMG_6897', endpoint: '/IMG_6897.jpg' },
    { id: 'IMG_6915', endpoint: '/IMG_6915.jpg' },
    { id: 'IMG_6916', endpoint: '/IMG_6916.jpg' },
    { id: 'IMG_6917', endpoint: '/IMG_6917.jpg' },
    { id: 'IMG_6918', endpoint: '/IMG_6918.jpg' },
    { id: 'IMG_6919', endpoint: '/IMG_6919.jpg' },
    { id: 'IMG_6920', endpoint: '/IMG_6920.jpg' },
    { id: 'IMG_6921', endpoint: '/IMG_6921.jpg' },
    { id: 'IMG_6922', endpoint: '/IMG_6922.jpg' },
    { id: 'IMG_6923', endpoint: '/IMG_6923.jpg' },
    { id: 'IMG_6924', endpoint: '/IMG_6924.jpg' },
    { id: 'IMG_6925', endpoint: '/IMG_6925.jpg' },
];

export const buildGalleryUrl = (endpoint: string) => `${BASE}${endpoint}`;