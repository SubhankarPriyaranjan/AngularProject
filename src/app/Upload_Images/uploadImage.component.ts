import { Component,  Output, EventEmitter, Input, OnInit } from '@angular/core';
import { AlertUtility } from 'app/Utils';
import { File_Size_Limit, Messsage } from 'app/constants/AllConstrants';
import { base64ToFile, Dimensions, ImageCroppedEvent, ImageTransform } from 'ngx-image-cropper';

@Component({
  selector: 'img-upload',
  moduleId: module.id,
  templateUrl: 'uploadImage.component.html'
})
export class UploadImageComponent implements OnInit{
  @Output() onUpload = new EventEmitter();
  @Input() fileUploadProgress: string = null;
  @Input() IsProgress: boolean = false;
  fileData: File = null;
 // previewUrl: any = null;
  uploadedFilePath: string = null;
  alertUtility = new AlertUtility();
  fileType: string;
  fileSize: number;
  fileUploadPreviewText:string;
  imageChangedEvent: any = '';
  canvasRotation = 0;
  rotation = 0;
  scale = 1;
  croppedImage: any = '';
  showCropper = false;
  containWithinAspectRatio = false;
  transform: ImageTransform = {};
  ngOnInit(){
    this.fileUploadPreviewText = Messsage.File_Upload_Preview_Msg;
  // this.previewUrl = null;
    this.IsProgress = false;
    this.croppedImage = null;
    this.fileUploadProgress = null;
    this.fileData = null;
  }


  fileProgress(fileInput: any) { 
    this.imageChangedEvent = fileInput;
    this.IsProgress = false;
    this.fileUploadProgress = '';
    this.fileData = <File>fileInput.target.files[0];
    this.fileType = this.fileData.type
    if(this.fileType.match(/image\/*/)){
      this.fileSize = this.fileData.size;
      if(this.fileSize > File_Size_Limit.ALL_IMAGE){
     //   this.previewUrl = null;
     this.croppedImage = null;
        alert(Messsage.IMAGE_FILE_SIZE_EXCEED_MSG);
        return false;
      }
    }else {
      alert(Messsage.IMAGE_INVALID_FORMAT_MSG);
      return false;
    }
  //  this.preview();
    return true;
  }

  preview() {
    // Show preview 
   // const mimeType = this.fileData.type;
   //   if(size > 1000000)  
    if (this.fileType.match(/image\/*/) == null) {
      return;
    }

    const reader = new FileReader();

    reader.readAsDataURL(this.fileData);
    reader.onload = (_event) => {
   //   this.previewUrl = reader.result;
    }
  }

  onSubmit() {
    if(this.fileData != null){
     if(this.fileType.match(/image\/*/) == null){
      alert(Messsage.IMAGE_INVALID_FORMAT_MSG); 
      return false;
     }else if(this.fileSize > File_Size_Limit.ALL_IMAGE){
      alert(Messsage.IMAGE_FILE_SIZE_EXCEED_MSG);  
      return false;  
     }
    // this.fileData.
    this.onUpload.emit(this.fileData);
    return true;
    }else {
      alert(Messsage.IMAGE_FILE_NOT_UPLOADED_MSG);
      return false;
    }
  }

  
  imageCropped(event: ImageCroppedEvent) {
    this.croppedImage = event.base64;

    console.log(event, base64ToFile(event.base64));
    const base64 = this.croppedImage;
const imageName = this.fileData.name;
const imageBlob = base64ToFile(base64);
const imageFile = new File([imageBlob], imageName, { type: this.fileData.type });
this.fileData = imageFile;
}

imageLoaded() {
    this.showCropper = true;
    console.log('Image loaded');
}

cropperReady(sourceImageDimensions: Dimensions) {
    console.log('Cropper ready', sourceImageDimensions);
}

loadImageFailed() {
    console.log('Load failed');
}

rotateLeft() {
    this.canvasRotation--;
    this.flipAfterRotate();
}

rotateRight() {
    this.canvasRotation++;
    this.flipAfterRotate();
}

private flipAfterRotate() {
    const flippedH = this.transform.flipH;
    const flippedV = this.transform.flipV;
    this.transform = {
        ...this.transform,
        flipH: flippedV,
        flipV: flippedH
    };
}


flipHorizontal() {
    this.transform = {
        ...this.transform,
        flipH: !this.transform.flipH
    };
}

flipVertical() {
    this.transform = {
        ...this.transform,
        flipV: !this.transform.flipV
    };
}

resetImage() {
    this.scale = 1;
    this.rotation = 0;
    this.canvasRotation = 0;
    this.transform = {};
}

zoomOut() {
    this.scale -= .1;
    this.transform = {
        ...this.transform,
        scale: this.scale
    };
}

zoomIn() {
    this.scale += .1;
    this.transform = {
        ...this.transform,
        scale: this.scale
    };
}

toggleContainWithinAspectRatio() {
    this.containWithinAspectRatio = !this.containWithinAspectRatio;
}

updateRotation() {
    this.transform = {
        ...this.transform,
        rotate: this.rotation
    };
}
cancelUpload(){
  this.IsProgress = false;
  this.croppedImage = null;
  this.fileUploadProgress = null;
  this.fileData = null;
}


}
