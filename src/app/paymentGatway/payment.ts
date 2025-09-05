export class PaymentResponse{
    OrderDetails:OrderDetails;
    TransactionDetails:TransactionDetails;
    constructor(data:any){
        if(data != null){
            this.OrderDetails=new OrderDetails(data.order);
            this.TransactionDetails=new TransactionDetails(data.transaction)
        }
      
    }

}
export class OrderDetails{
    status:string;
    orderId:string;
    message:string;
    errorText:string;
    activePaymentMethod:string;
    constructor(data:any){
        if(data != null){
        this.status=data.status;
        this.orderId=data.orderId;
        this.message=data.message;
        this.errorText=data.errorText;
        this.activePaymentMethod=data.activePaymentMethod;
        }
    }
}

export class TransactionDetails{
    txStatus:string;
    txMsg:string;
    transactionId:number;
    transactionAmount:number;
    constructor(data){
        if(data != null){
            this.txStatus=data.txStatus;
            this.txMsg=data.txMsg;
            this.transactionId=data.transactionId;
            this.transactionAmount=data.transactionAmount;
        }
      
    }
}

export class PostPaymentDetails{
    OrderId:string;
    OrderStatus:string;
    PaymentMethod:string;
    TransactionId:number;
    TransactionAmount:number;
    TransactionStatus:string;
    Transaction_Message:string;
    activatedMessage:string;
    Subscription_Type:number;
    ExpiryTime:number;
    CustomerName:string;
    CustomerMobileNo:string;
    CustomerEmail:string;
    FreeTrial:boolean;
    OrgId:number;
    SubscriptionBasePrice:number;
    planType=1;
}

export class getCashfreePaymentDetails{
    Id:number;
    OrderId:string;
    OrderStatus:string;
    PaymentMethod:string;
    TransactionId:number;
    TransactionAmount:number;
    TransactionStatus:string;
    Transaction_Message:string;
    Subscription_Type:number;
    Organization_Name:number;
    ExpiryTime:number;
    ExpirySubscription:number;
    PaymentDate:Date;
    ActivationTime:Date;
    CustomerName:string;
    CustomerMobileNo:string;
    CustomerEmail:string;
    FreeTrial:boolean;
    OrgId:number;
    SubscriptionAmountLeft:number;
    activationdays:number;
    constructor(data){
        this.Id=data.Id;
        this.OrderId=data.OrderId;
        this.OrderStatus=data.OrderStatus;
        this.PaymentMethod=data.PaymentMethod;
        this.TransactionId=data.TransactionId;
        this.TransactionAmount=data.TransactionAmount;
        this.TransactionStatus=data.TransactionStatus;
        this.Transaction_Message=data.Transaction_Message;
        this.Subscription_Type=data.Subscription_Type;
        this.Organization_Name=data.Organization_Name;
        this.ExpiryTime=data.ExpiryTime;
        this.ExpirySubscription=data.ExpirySubscription;
        this.PaymentDate=data.PaymentDate;
        this.ActivationTime=data.ActivationTime;
        this.CustomerName=data.CustomerName;
        this.CustomerMobileNo=data.CustomerMobileNo;
        this.CustomerEmail=data.CustomerEmail;
        this.FreeTrial=data.FreeTrial;
        this.OrgId=data.OrgId;
        this.SubscriptionAmountLeft=data.SubscriptionAmountLeft;
        this.activationdays=data.activationdays;
    }

}

