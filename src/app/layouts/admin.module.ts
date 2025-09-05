import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QRCodeModule } from 'angularx-qrcode';
import { NgxBarcodeModule } from 'ngx-barcode';
import { AdminRoutingModule } from './admin.routes';
import {
    SuperAdminComponent, DashboardComponent,
    dashboardChartDetailsComponent,
    dashboardStatusCardComponent,
    barChartComponent, doughnutChartComponent
} from 'app/superadmin';
import { MarketAdminComponent } from 'app/smartMarketAdmin';
import { RetailorAdminComponent } from 'app/retailorAdmin';
import { EmployeeAdminComponent } from 'app/employeeAdmin';
import { ChartsModule } from 'ng2-charts';
import {
    WareHouseComponent,  ProductComponent,
    InventoryManagementComponent, AccountComponent,
    BillingComponent,
    AdminProfileComponent, ReportComponent, UserManagementComponent,
      SupplierComponent,
    PurchaseOrderComponent, PendingPOComponent, createPOComponent,
    createDOComponent, DistributorOrdersComponent,
     MakePaymentComponent, AddProductComponent, AddSupplierComponent,
     AddUserComponent, CustomerLaserReportComponent, AddReturnPolicyComponent,
      AddBankComponent, ReturnTransactionComponent, DistributorLaserReportComponent,
       RevenueReportComponent, GSTR1Component, GSTR2Component, SalesCreditNoteComponent, GSTR3BComponent,
        PurchaseInvoiceReportComponent,
        PurchaseInvoiceComponent,
        AddUPIComponent,
        ReturnPurchaseInvoiceComponent,
        DebitNoteDetailsComponent,
        AddCreditDebitNoteComponent,
        CustomerManagmentComponent,
        AddCustomerComponent,
        AddServicesComponent,
        ServicesManagmentComponent,
        CreateDeliveryChallanComponent,
        DeliveryChallanDetailsComponent,
        CreateProformaInvoiceComponent,
        ProformaInvoiceComponent,
        AddEMIComponent,
        MakeEMIPaymentComponent,
        createPurchaseInvoiceComponent,
        StockReportComponent,
        TrackSerialNoComponent,
        AdminPriceComponent,
        GenerateBarCodeComponent,PurchasePaymentComponent,SupplierLedgerReportComponent, SalesDraftComponent , QuotationComponent, CreateQuotationComponent
} from 'app/commoncomponent';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DistributorAdminComponent } from 'app/distributorAdmin';
import { UploadImageComponent } from 'app/Upload_Images'
import { SharedModule } from './shared.module';
import { CreditNoteDetailsComponent } from 'app/commoncomponent/creditNoteDetails.component';
import { ImageCropperModule } from 'ngx-image-cropper';
import { TabsComponent } from 'app/tabs/tabs.component';
import { TabComponent } from 'app/tabs/tab.component';
import {  AddExpenseComponent, ExpenseManagmentComponent } from 'app/expense';
import { CashBankBookComponent } from 'app/cash-bank/cashBankBook.component';
import { UpdateOrganizationComponent } from 'app/commoncomponent/updateOrganization.component';


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        QRCodeModule,
        AdminRoutingModule,
        ChartsModule,
        SharedModule,
        NgxBarcodeModule,
        ImageCropperModule
    ],
    declarations: [
        SuperAdminComponent,
        DashboardComponent,
        InventoryManagementComponent,
        MarketAdminComponent,
        RetailorAdminComponent,
        EmployeeAdminComponent,
        WareHouseComponent,
        ProductComponent,
        AccountComponent,
        BillingComponent,
        AdminProfileComponent,
        ReportComponent,
        UserManagementComponent,
        SupplierComponent,
        PurchaseOrderComponent,
        PendingPOComponent,
        DistributorAdminComponent,
        createPOComponent,
        dashboardChartDetailsComponent,
        dashboardStatusCardComponent,
        barChartComponent,
        doughnutChartComponent,
        UploadImageComponent,
        createDOComponent,
        DistributorOrdersComponent,
     //   PromotionComponent,
        MakePaymentComponent,
        AddProductComponent,
        AddSupplierComponent,
        AddUserComponent,
       CustomerLaserReportComponent,
       AddBankComponent,
       AddReturnPolicyComponent,
       ReturnTransactionComponent,
       CreditNoteDetailsComponent,
       DistributorLaserReportComponent,
       RevenueReportComponent,
       GSTR1Component,
       TabsComponent,
       TabComponent,
       GSTR2Component,
      SalesCreditNoteComponent,
      GSTR3BComponent,
      PurchaseInvoiceReportComponent,
      PurchaseInvoiceComponent,
      AddUPIComponent,
      ReturnPurchaseInvoiceComponent,
      DebitNoteDetailsComponent,
      AddCreditDebitNoteComponent,
      CustomerManagmentComponent,
      AddCustomerComponent,
      AddServicesComponent,
      ServicesManagmentComponent,
      CreateDeliveryChallanComponent,
      DeliveryChallanDetailsComponent,
      CreateProformaInvoiceComponent,
      ProformaInvoiceComponent,
      AddEMIComponent,
      MakeEMIPaymentComponent,
      createPurchaseInvoiceComponent,
      ExpenseManagmentComponent,
      AddExpenseComponent,
      StockReportComponent,
      CashBankBookComponent,
      StockReportComponent,
      TrackSerialNoComponent,
      GenerateBarCodeComponent,
      AdminPriceComponent,
      PurchasePaymentComponent,
      SupplierLedgerReportComponent,
      UpdateOrganizationComponent,
      SalesDraftComponent,
      QuotationComponent,
      CreateQuotationComponent

    ]
})
export class AdminModule { }
