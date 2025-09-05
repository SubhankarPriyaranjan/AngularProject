export class StringUtility {
    errorMessage = 'We are facing technical difficulties,\n  Please try after sometime.';
    unAvailableMessage = 'No Data Available'
    successMessage = 'Great!';
    loadingMessage = 'Loading...';
    waitingMessage = 'Please Wait...';
    orderTokenInvalid='Order Token is Invalid.'
    loading: boolean;
    UserTypeValue = '';

    static isEmpty(str: any) {
        if (str != null && typeof str === 'string') {
            str = str.trim();
                return !str.length;
        } else {
            return true;
        }
    }

    
}

