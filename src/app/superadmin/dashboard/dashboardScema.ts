// TODO: Replace hard coded(chart-data) value to actual data
// TODO: Required to Replace with actual Chart-data
export const dashboardSchema = {
    Retailer: {
        StatusCardCssClass: 'status-box retailor-bgcolor',
        StatusCardHeading: " TODAY'S RETAILER",
        StatusCardHeading1:"BEST RETAILER",
        StatusCardPercentage: 28,
        StatusCardSubHeading: 'BRITANNIA BISCUIT',
        StatusCardBody: 'TODAY RETAILER',
        StatusCardBody1: 'BEST RETAILER',
        ChartCardHeading: 'By Retailer',
        TotalBalance: 5000000.00,
        CollectionBalance: 65000.00,
        CreditBalance: 45000.00,
        BusinessBalance: 85000.00
    },
    Product: {
        StatusCardCssClass: 'status-box product-bgcolor',
        StatusCardHeading: " TODAY'S PRODUCT",
        StatusCardHeading1:"BEST PRODUCT",
        StatusCardPercentage: 48,
        StatusCardSubHeading: 'BRITANNIA BISCUIT',
        StatusCardBody: 'TODAY PRODUCT',
        StatusCardBody1: 'BEST PRODUCT',
        ChartCardHeading: 'By Product',
        TotalBalance: 5000000.00,
        CollectionBalance: 65000.00,
        CreditBalance: 45000.00,
        BusinessBalance: 85000.00
    },
    Distributor: {
        StatusCardCssClass: 'status-box  distributor-bgcolor',
        StatusCardHeading: "TODAY'S Employee",
        StatusCardHeading1:"BEST EMPLOYEE",
        StatusCardPercentage: 18,
        StatusCardSubHeading: 'BRITANNIA BISCUIT',
        StatusCardBody: 'TODAY EMPLOYEE',
        StatusCardBody1: 'BEST EMPLOYEE',
        ChartCardHeading: 'By Employee',
        TotalBalance: 5000000.00,
        CollectionBalance: 65000.00,
        CreditBalance: 45000.00,
        BusinessBalance: 85000.00
    },
    BarChart_Labels: ['Year To Date'], //['Dove', 'Pen', 'Pencil', 'Computer', 'cpu', 'moniter'],
    DoughnutChart_Labels: ['Retailer', 'Product', 'Employee'],
    PieChart_Labels: [['Retailer'], ['Product'], ['Employee'],],
    BarChart_Data: [
        { data: [ 30], label: 'Dove' },
        { data: [ 40], label: 'Sunsilk' },
        { data: [ 10], label: 'Lux' },
        { data: [ 65], label: 'Lily' },
        { data: [ 75], label: 'Surf Excel' },
        { data: [ 85], label: 'Wheel' }

    ],
    PieChart_Data: [300, 500, 100],
    DoughnutChart_Data: [350, 450, 465],

    Chart_Key: {
        FONT: 'px Arial',
        FILL_STYLE: 'black',
    },

}
export enum Chart_Types {
    Bar = 'bar',
    Pie = 'pie',
    Doughnut = 'doughnut'
}
export enum DoughnutChartId {
    Retailer = 1,
    Product = 2,
    Distributor =3
}
