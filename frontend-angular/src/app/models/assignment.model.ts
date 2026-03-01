export interface Assignment {
  readonly id?: number;
  title: string;
  description: string;
  fileDownloadUri?: string;
  uploaderName?: string;
}
