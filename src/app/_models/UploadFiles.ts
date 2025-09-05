import { GovtIdTypes } from './Icommon';

export class UploadFile{
    index:number;
    fileData: File ;
    previewUrl: any;
    IsOpenGovType:boolean = false;
    GovType:GovtIdTypes;
    IsUploaded:boolean = false;
    UploadStatus:boolean = false;
}