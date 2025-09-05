import { BaseServiceAPI, DefaultImageUrl } from 'app/constants/AllConstrants';
import { Address } from './user';
import { AddressDetails } from './Product';

export class DistributorOrder{
    orderDetails:DoProductDetails[];
}
export class DoProductDetails{
    DODetailsId:number;
    ProductName:string;
    ImagePath:string;
    ProductImageUrl:string;
    ProductId:number;
    ProductCode:string;
    ManufactureDate:Date;
    ExpiryDate:Date;
    Quantity:number;
    Rate:number;
    IsPackaged:number;
    HSNCode:number;
    DOCreatedQty:number;
    TotalSoldQty:number;
    AvailableQuantity:number;
    PackedByDOCreated:number;
    LooseByDOCreated:number;
    PackedByAvailable:number;
    LooseByAvailable:number;
    PackedByReturnToInventory:number;
    LooseByReturnToInventory:number;
    PackedByTotalSoldQty:number;
    LooseByTotalSoldQty:number;
    constructor(data:any){
        this.DODetailsId = data.DODetailsId;
        this.ProductName = data.ProductName;
        this.ImagePath = data.ImagePath;
        this.ProductImageUrl = (this.ImagePath)?(BaseServiceAPI.BaseImageApi + this.ImagePath):(DefaultImageUrl.ProductImageUrl);
        this.ProductId = data.ProductId;
        this.ProductCode = data.ProductCode;
        this.ManufactureDate = data.ManufactureDate;
        this.ExpiryDate = data.ExpiryDate;
        this.Quantity = data.Quantity;
        this.Rate = data.Rate;
        this.IsPackaged = data.IsPackaged;
        this.HSNCode = data.HSNCode;
        this.DOCreatedQty = data.DOCreatedQty;
        this.TotalSoldQty = data.TotalSoldQty;
        this.AvailableQuantity = data.AvailableQuantity;
        this.PackedByDOCreated = data.PackedByDOCreated;
        this.LooseByDOCreated= data.LooseByDOCreated;
        this.PackedByAvailable = data.PackedByAvailable;
        this.LooseByAvailable = data.LooseByAvailable;
        this.PackedByReturnToInventory = data.PackedByReturnToInventory;
        this.LooseByReturnToInventory = data.LooseByReturnToInventory;
        this.PackedByTotalSoldQty = data.PackedByTotalSoldQty;
        this.LooseByTotalSoldQty = data.LooseByTotalSoldQty;

    }
}

export class DoPostProductDetails{
    ProductId:number;
    ManufactureDate:Date;
    ExpiryDate:Date;
    Quantity:number;
    Rate:number;
    constructor(data){
        this.ProductId = data.ProductId;
        this.ManufactureDate = data.ManufactureDate;
        this.ExpiryDate = data.ExpiryDate;
        this.Quantity = data.Quantity;
        this.Rate = data.Rate;
    }
}

export class DoProductCostDetails{
    ProductId: number;
    ProductName: string;
    ProductDesc: string;
    Quantity: number;
    ProductCode: string;
    Rate: number;
    Amount: number;
    GSTPercentage: number;
    IGSTPercentage: number;
    CGSTPercentage: number;
    SGSTPercentage: number;
    Discount: number;
    GST_Amount: number;
    Subtotal: number;
    TotalQuantity: number;
    IsClick: boolean;
    BatchId: string;
    IsQtyEdit: boolean;
    ProductImagePath: string;
    ProductImageUrl: string;
    CGST_Amount:number;
    IGST_Amount:number;
    SGST_Amount:number;
    Discount_Amount:number;
    IsPackaged:number;
    PackedSalePrice:number;
    PackedQty:number;
    LooseQty:number;
    NoOfUnitPerPacket:number;
    IsPackedQtyEdit:boolean;
    IsLooseQtyEdit:boolean;
    ExpiryAlertDate:number;
    Cess:number;
    NonGst_Tax:number;
    GstTypeId:number;
    CessAmount:number;
    NonGst_TaxAmount:number;
    constructor(data) {
        this.ProductId = data.ProductId;
        this.ProductName = data.ProductName;
        this.ProductDesc = data.ProductDesc;
        this.CGSTPercentage = data.CGSTPercentage;
        this.IGSTPercentage = data.IGSTPercentage;
        this.SGSTPercentage = data.SGSTPercentage;
        this.GSTPercentage = data.GSTPercentage;
        this.Discount = data.Discount;
        this.Rate = data.Sale_Price;
        this.TotalQuantity = data.TotalQuantity;
        this.ProductCode = data.ProductCode;
        this.IsQtyEdit = false;
        this.IsPackedQtyEdit = false;
        this.IsLooseQtyEdit = false;
        this.BatchId = data.BatchId;
        this.IsClick = false;
        this.ProductImagePath = data.ProductImagePath;
        this.ProductImageUrl = data.ProductImageUrl;
        this.IsPackaged = data.IsPackaged;
        this.PackedSalePrice = data.PackedSalePrice;
        this.NoOfUnitPerPacket = data.NoOfUnitPerPacket;
        this.ExpiryAlertDate = data.ExpiryAlertDate;
        this.Cess = data.Cess;
        this.GstTypeId = data.GstTypeId;
        this.NonGst_Tax = data.NonGst_Tax;
        if(this.TotalQuantity >= this.NoOfUnitPerPacket){
        this.Quantity = this.NoOfUnitPerPacket;
        }else{
        this.Quantity = this.TotalQuantity
        }
        this.PackedQty = Math.floor(this.Quantity / this.NoOfUnitPerPacket);
        this.LooseQty = (this.Quantity % this.NoOfUnitPerPacket);
    }

}

export class DistributorOrderDetails{
    DistributorOrderId:number;
    OrderDate:Date;
    TotalItem:number;
    OrganisationName:string;
    CreatedBy:string;
    ModifiedBy:string;
    DistributorName:string;
    DistributorId:string;
    Mobile:string;
    EmailId:string;
    ImagePath:string;
    DistributorImageUrl:string;
    Address:Address;
    TotalQty:number;
    TotalDOPrice:number;
    lstProductDetails:DoProductDetails[];
    constructor(data:any){
        this.DistributorOrderId = data.DistributorOrderId;
        this.OrderDate = data.OrderDate;
        this.TotalItem = data.TotalItem;
        this.OrganisationName = data.OrganisationName;
        this.CreatedBy = data.CreatedBy;
        this.ModifiedBy = data.ModifiedBy;
        this.DistributorName = data.DistributorName;
        this.DistributorId = data.DistributorId;
        this.Mobile = data.Mobile;
        this.EmailId = data.EmailId;
        this.ImagePath = data.ImagePath;
        this.TotalQty = data.TotalQty;
        this.TotalDOPrice = data.TotalDOPrice;

        this.DistributorImageUrl = (this.ImagePath)? (BaseServiceAPI.BaseImageApi + data.ImagePath):(DefaultImageUrl.UserImageUrl);
        this.Address = new AddressDetails(data.Address)
        this.lstProductDetails = data.lstProductDetails;
        if(this.lstProductDetails && this.lstProductDetails.length){
            const proarry = [];
            this.lstProductDetails.forEach(pro => proarry.push(new DoProductDetails(pro)));
            this.lstProductDetails = proarry;
        }

    }

}
