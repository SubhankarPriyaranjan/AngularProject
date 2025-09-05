
export class GroupingDetailsModel {
    HSNCODE: any;
    Taxable_Amount: number;
    CGSTPercentage: number;
    SGSTPercentage: number;
    GSTPercentage: number;
    IGSTPercentage: number;
    CESSPercentage: number;
    CGST_Amount: number;
    SGST_Amount: number;
    IGST_Amount: number;
    GST_Amount: number;
    Cess_Amount: number;
    Tax_Amount: number;
    constructor() {
        // this.HSNCODE = '';
        this.Taxable_Amount = 0;
        this.CGSTPercentage = 0;
        this.SGSTPercentage = 0;
        this.GSTPercentage = 0;
        this.IGSTPercentage = 0;
        this.CGST_Amount = 0;
        this.SGST_Amount = 0;
        this.IGST_Amount = 0;
        this.GST_Amount = 0;
        this.Cess_Amount = 0;
        this.Tax_Amount = 0;
        this.CESSPercentage = 0;


    }
}
export class HsnGrouping {
    private nullArr: any[] = [];
    private hsnArr: any[] = [];
    private taxDetailsByHsnCode: GroupingDetailsModel[];
    private taxDetailsByGstPercentage: GroupingDetailsModel[];
    taxDetails: GroupingDetailsModel[] = [];
    private servisesDetails: any[];
    private transactionDetails: any[];
    constructor(data: any[], data2: any, propertyName1: string, propertyName2: string) {
        this.transactionDetails = data;
        this.servisesDetails = data2;
        this.filterHsnAndNullArray(this.transactionDetails, propertyName1);
        this.filterHsnAndNullArray(this.servisesDetails, propertyName1);
        this.taxDetailsByHsnCode = this.groupArrayByPropertyNameHSN(this.hsnArr, propertyName1);
        this.taxDetailsByGstPercentage = this.groupArrayByPropertyName(this.nullArr, propertyName2);
        this.taxDetails = [...this.taxDetailsByHsnCode, ...this.taxDetailsByGstPercentage]

    }
    private filterHsnAndNullArray(allData: any[], propertyName: string) {
        allData.forEach((data, i) => {
            if (data[propertyName]) {
                this.hsnArr.push(data);
            }
            else {
                this.nullArr.push(data);
            }
        })
    }

    private getDistinctArray(fullArr: any[], distinctType: string) {
        // distinct hsn array for hsn 
        let flags: any[] = [];
        let distinctArray: any[] = [];
        fullArr.forEach((data, i) => {
            if (!flags[data[distinctType]]) {
                flags[data[distinctType]] = true;
                const keyName = distinctType
                distinctArray.push(data[distinctType]);
            }
        })


        return distinctArray
    }
    private groupArrayByPropertyName(allDataArray: any[], propertyName: string) {

        let groupingArrToShow: any[] = [];

        const distArray = this.getDistinctArray(allDataArray, propertyName);
        distArray.forEach(distData => {
            const groupingDataModel = new GroupingDetailsModel();

            allDataArray.forEach((allData) => {
                if (allData[propertyName] === distData) {
                    groupingDataModel.HSNCODE = allData.HSNCode,
                    (allData.Taxable_Amount) ? groupingDataModel.Taxable_Amount += allData.Taxable_Amount : groupingDataModel.Taxable_Amount += allData.ServiceBasePrice,
                    //groupingDataModel.Taxable_Amount += allData.Taxable_Amount,
                    groupingDataModel.CGSTPercentage = allData.CGSTPercentage,
                    groupingDataModel.SGSTPercentage = allData.SGSTPercentage,
                    groupingDataModel.GSTPercentage = allData.GSTPercentage,
                    groupingDataModel.IGSTPercentage = allData.IGSTPercentage,
                    (allData.CGST_Amount) ? groupingDataModel.CGST_Amount += allData.CGST_Amount : groupingDataModel.CGST_Amount += allData.CGSTAmount,
                    // groupingDataModel.CGST_Amount += allData.CGST_Amount,
                    (allData.SGST_Amount) ? groupingDataModel.SGST_Amount += allData.SGST_Amount : groupingDataModel.SGST_Amount += allData.SGSTAmount,
                   // groupingDataModel.SGST_Amount += allData.SGST_Amount,
                    (allData.IGST_Amount) ? groupingDataModel.IGST_Amount += allData.IGST_Amount : groupingDataModel.IGST_Amount += allData.IGSTAmount,
                   // groupingDataModel.IGST_Amount += allData.IGST_Amount,
                    (allData.GST_Amount) ? groupingDataModel.GST_Amount += allData.GST_Amount : groupingDataModel.GST_Amount += allData.GSTAmount,
                   // groupingDataModel.GST_Amount += allData.GST_Amount,
                    groupingDataModel.Cess_Amount += allData.Cess_Amount,
                    groupingDataModel.Tax_Amount += allData.Tax_Amount
                }
            });
            groupingArrToShow.push(groupingDataModel);
        })

        return groupingArrToShow;

    }
    private groupArrayByPropertyNameHSN(allDataArray: any[], propertyName: string) {
        let x = allDataArray;
        let y = propertyName;
        let groupingArrToShow: any[] = [];
        const distArray = this.gethsnDistinctArray(allDataArray, propertyName);
        distArray.forEach(distData => {
        const groupingDataModel = new GroupingDetailsModel();
        allDataArray.forEach((allData) => {
            if (allData.HSNCode === distData.HSNCode && allData.GSTPercentage === distData.GSTPercentage) {
                groupingDataModel.HSNCODE = allData.HSNCode,
                (allData.Taxable_Amount) ? groupingDataModel.Taxable_Amount += allData.Taxable_Amount : groupingDataModel.Taxable_Amount += allData.ServiceBasePrice,
                //groupingDataModel.Taxable_Amount += allData.Taxable_Amount,
                groupingDataModel.CGSTPercentage = allData.CGSTPercentage,
                groupingDataModel.SGSTPercentage = allData.SGSTPercentage,
                groupingDataModel.GSTPercentage = allData.GSTPercentage,
                groupingDataModel.IGSTPercentage = allData.IGSTPercentage,
                (allData.CGST_Amount) ? groupingDataModel.CGST_Amount += allData.CGST_Amount : groupingDataModel.CGST_Amount += allData.CGSTAmount,
                // groupingDataModel.CGST_Amount += allData.CGST_Amount,
                (allData.SGST_Amount) ? groupingDataModel.SGST_Amount += allData.SGST_Amount : groupingDataModel.SGST_Amount += allData.SGSTAmount,
                // groupingDataModel.SGST_Amount += allData.SGST_Amount,
                (allData.IGST_Amount) ? groupingDataModel.IGST_Amount += allData.IGST_Amount : groupingDataModel.IGST_Amount += allData.IGSTAmount,
                // groupingDataModel.IGST_Amount += allData.IGST_Amount,
                (allData.GST_Amount) ? groupingDataModel.GST_Amount += allData.GST_Amount : groupingDataModel.GST_Amount += allData.GSTAmount,
                // groupingDataModel.GST_Amount += allData.GST_Amount,
                groupingDataModel.Cess_Amount += allData.Cess_Amount,
                groupingDataModel.Tax_Amount += allData.Tax_Amount
            }
        });
        groupingArrToShow.push(groupingDataModel);
       
        })

        return groupingArrToShow;

    }
    
    private gethsnDistinctArray(fullArr: any[], distinctType: string) {
        let distinctArray: any[] = [];       
        fullArr.filter(function(item){
          var i = distinctArray.findIndex(x => (x.HSNCode == item.HSNCode && x.GSTPercentage == item.GSTPercentage ));
          if(i <= -1){
            distinctArray.push(item);
          }
          return null;
        });
        return distinctArray
    }
}
