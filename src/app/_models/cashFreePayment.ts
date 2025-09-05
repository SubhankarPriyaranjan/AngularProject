export class CashFreeCreateOrder{
    customer_details:PayCustomerDetails;
    order_meta=new OrderMetaUrl();
    order_amount:number;
    order_currency:string='INR';
    order_expiry_time:string='2022-05-06T00:00:00Z';
    order_note:string;
    order_id:string;
}
export class PayCustomerDetails{
    customer_id:string;
    customer_name:string;
    customer_email:string;
    customer_phone:string;
    constructor(data){
        this.customer_id= data.customer_id;
        this.customer_email=data.customer_email;
        this.customer_name = data.customer_name;
        this.customer_phone = data.customer_phone;
    }
}
export class OrderMetaUrl{
    return_url:string='https://localhost:4200/#/outer/returnPaymentUrl?order_id={order_id}&order_token={order_token}';
    notify_url:string='https://localhost:4200/#/outer/notifyPaymentUrl';
   
}
export class OrderMetaDetails{
    return_url:string='https://localhost:4200/#/outer/returnPaymentUrl?order_id={order_id}&order_token={order_token}';
    notify_url:string='https://localhost:4200/#/outer/notifyPaymentUrl';
    constructor(data){
        this.return_url=data.return_url;
        this.notify_url=data.notify_url;
    }
}
export class payUrl{
    url:string;
    constructor(data){
        this.url=data.url;
    }
}

export class CashFreeOrderDetails{
    cf_order_id:number;
    created_at:string;
    order_id:string;
    entity:string;
    order_currency:string;
    order_amount:number;
    order_expiry_time:string;
    customer_details:PayCustomerDetails;
    order_meta:OrderMetaDetails;
    settlements:payUrl;
    payments:payUrl;
    refunds:payUrl;
    order_status:string;
    order_token:string;
    order_note:string;
    payment_link:string;
    order_tags:any;
    order_splits:any[];

    constructor(data){
        this.cf_order_id=data.cf_order_id;
        this.created_at = data.created_at;
        this.order_id = data.order_id;
        this.entity = data.entity;
        this.order_currency = data.order_currency;
        this.order_amount = data.order_amount;
        this.order_expiry_time = data.order_expiry_time;
        this.customer_details = new PayCustomerDetails(data.customer_details);
        this.order_meta = new OrderMetaDetails(data.order_meta);
        this.settlements=new payUrl(data.settlements);
        this.payments = new payUrl(data.payments);
        this.refunds = new payUrl(data.refunds);
        this.order_status = data.order_status;
        this.order_token = data.order_token;
        this.order_note = data.order_note;
        this.payment_link = data.payment_link;
        this.order_tags = data.order_tags;
        this.order_splits = data.order_splits;
    }

}

