export interface IStrapiResponce<T> {
  data: T[];
  meta: IMeta;
}

export type TTitle = "Emperor" | "Empress" | "Grand Duke" | 
"Grand Duchess" | "Duke" | "Princess" 


export interface IPhotoFormat {
  ext: string;
  url: string;
  hash: string;
  mime: string;
  name: string;
  path: null;
  size: number;
  width: number;
  height: number;
  sizeInBytes: number;
}

export interface IPhoto {
  id: number;
  documentId: string;
  name: string;
  alternativeText: null;
  caption: null;
  focalPoint: null;
  width: number;
  height: number;
  formats: IFormats;
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: null;
  provider: string;
  provider_metadata: null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

interface IFormats {
  large: IPhotoFormat;
  small: IPhotoFormat;
  medium: IPhotoFormat;
  thumbnail: IPhotoFormat;
}

export interface IRomanovi {
  id: number;
  documentId: string;
  name: string;
  title: TTitle;
  date_of_birthday: string;
  date_of_death: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  photo: IPhoto;
}

export interface IPagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface IMeta {
  pagination: IPagination;
}