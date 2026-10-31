
export interface ImageFile {
    id: string;
    File: File;
    key?: string;
    name: string;
    type: string;
    size: number;
    previewURL?: string;
}
export type UploadImageFileInputType = Omit<ImageFile, 'previewURL' | 'File'>
export type CreateImageFileInputType = Omit<ImageFile, 'id'>;
export type UpdateImageFileInputType = Partial<UploadImageFileInputType>;
export type DeleteImageFileInputType = Omit<ImageFile, 'previewURL' | 'File'>
