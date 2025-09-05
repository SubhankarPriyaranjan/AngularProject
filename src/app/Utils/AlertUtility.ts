import Swal from 'sweetalert2';
import { Key_Name, Status_Code, Messsage } from '../constants/AllConstrants'
export class AlertUtility {
    errorAlertMessage = 'Something went wrong!';
    successAlertMessage = 'success';
    warningAlertMessage = 'Please check once';
    deleteAlertMessage = 'deleted';
    deleteWarningMessage = `You won't be able to revert this!`
    cancelAlertMessage = 'Cancelled';
    customImageUrl = 'https://unsplash.it/400/200'


    errorAlert(status?) {
        if (status) {
            switch (status) {
                case Status_Code.UNAUTHORISED: {
                    this.errorAlertMessage = Messsage.UNAUTHORISED;
                    break;
                }
                case Status_Code.EXPECTATION_FAILED: {
                    this.errorAlertMessage = Messsage.EXPECTION_FAILED;
                    break;
                }
                case Status_Code.NOT_FOUND: {
                    // TODO : error message update should handle by the caller as per the requirement.
                    // TODO : comments for future implementations
                    this.errorAlertMessage = Messsage.RESOURCE_NOT_EXIST_MSG;
                    break;
                }
                case Status_Code.BAD_PARAM: {
                    this.errorAlertMessage = Messsage.RESOURCE_EXIST_INPUT_WRONG_MSG;
                    break;
                }
                case Status_Code.Gateway_Timeout_Error: {
                  this.errorAlertMessage =Messsage.Gateway_Timeout_ERROR;
                  break;
              }
                default: {
                    console.log('AlertUtility','errorAlert()',status)
                    if (typeof status === 'string') {
                        this.errorAlertMessage = status;
                    } else {
                        this.errorAlertMessage = Messsage.DEFAULT_ERROR_MSG;
                    }
                }
            }
        } else {
            if (status === Status_Code.NET_ERROR) {
                this.errorAlertMessage = Messsage.NET_ERROR;
            }
        }
        Swal.fire({
            type: 'error',
            title: Key_Name.ERROR_TITLE,
            text: this.errorAlertMessage
        });
    }

    successAlert(data?) {
        if (data) {
            switch (data) {
                case Key_Name.SUBMIT: {
                    this.successAlertMessage = Messsage.SUBMIT;
                    break;
                }
                case Key_Name.SUCCESS: {
                    this.successAlertMessage = Messsage.SUCCESS_MSG;
                    break;
                }
                case Key_Name.UPDATE: {
                    this.successAlertMessage = Messsage.UPDATED;
                    break;
                }
                case Key_Name.DELETE: {
                    this.successAlertMessage = Messsage.DELETEED;
                    break;
                }
                case Key_Name.DELETEPRODUCT: {
                    this.successAlertMessage = Messsage.DELETEPRODUCT;
                    break;
                }
                case Key_Name.UPLOAD_Image: {
                    this.successAlertMessage = Messsage.UPLOAD_PRODUCT_MSG;
                    break;
                }
                case Key_Name.ADD: {
                    this.successAlertMessage = Messsage.ADDED;
                    break;
                }
                case Key_Name.SAVE: {
                    this.successAlertMessage = Messsage.SAVE_DRAFT;
                    break;
                }
                case Key_Name.VERIFY_EMAIL: {
                  this.successAlertMessage = Messsage.Verification_Email_Msg;
                  break;
              }
                default: {
                    this.successAlertMessage = data;
                }
            }
        }
        Swal.fire({
            title: Key_Name.SUCCESS_TITLE,
            text: this.successAlertMessage,
            imageUrl: 'assets/images/smile1.png',
            imageWidth: 60,
            imageHeight: 60,
            buttonsStyling: false
        });
    }

    warningAlert(data?) {
        if (data) {
            this.warningAlertMessage = data;
        }
        Swal.fire({
            type: 'warning',
            title: Key_Name.WARNING_TITLE,
            text: this.warningAlertMessage
        })

    }
    sweetAlert(data?) {
        if (data) {
            Swal.fire(data);

        } else {
            Swal.fire({
                type: 'success',
                title: 'sweet',
                text: `God job`
            });
        }
    }

    customImageAlert(data?) {
        if (data) {
            this.customImageUrl = data;
        }
        Swal.fire({
            title: 'Sweet!',
            text: 'Modal with a custom image.',
            imageUrl: this.customImageUrl,
            imageWidth: 400,
            imageHeight: 200,
            imageAlt: 'Custom image',
            animation: false
        });
    }

    deleteWarningAlert(data?) {
        if (data) {
            this.deleteWarningMessage = data;
        }
        const swalWithBootstrapButtons = Swal.mixin({
            customClass: {
                confirmButton: 'btn btn-success',
                cancelButton: 'btn btn-danger'
            },
            buttonsStyling: false
        })
        swalWithBootstrapButtons.fire({
            title: 'Are you sure?',
            text: this.deleteWarningMessage,
            type: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!',
            cancelButtonText: 'No, cancel!',
            reverseButtons: true
        }).then((result) => {
            if (result.value) {
                swalWithBootstrapButtons.fire(
                    this.deleteAlertMessage,
                    'Your file has been deleted.',
                    'success'
                )
            } else if (
                result.dismiss === Swal.DismissReason.cancel
            ) {
                swalWithBootstrapButtons.fire(
                    this.cancelAlertMessage,
                    'Your imaginary file is safe :)',
                    'error'
                )
            }
        })
    }

    ajaxRequestMessageAlert() {
        Swal.fire({
            title: 'Submit your Github username',
            input: 'text',
            inputAttributes: {
                autocapitalize: 'off'
            },
            showCancelButton: true,
            confirmButtonText: 'Look up',
            showLoaderOnConfirm: true,
            preConfirm: (login) => {
                return fetch(`//api.github.com/users/${login}`)
                    .then(response => {
                        if (!response.ok) {
                            throw new Error(response.statusText)
                        }
                        return response.json()
                    })
                    .catch(error => {
                        Swal.showValidationMessage(
                            `Request failed: ${error}`
                        )
                    })
            },
            allowOutsideClick: () => !Swal.isLoading()
        }).then((result) => {
            if (result.value) {
                Swal.fire({
                    title: `${result.value.login}'s avatar`,
                    imageUrl: result.value.avatar_url
                })
            }
        })
    }

    chaningModalsAlert() {
        Swal.mixin({
            input: 'text',
            confirmButtonText: 'Next &rarr;',
            showCancelButton: true,
            progressSteps: ['1', '2', '3']
        }).queue([
            {
                title: 'Question 1',
                text: 'Chaining swal2 modals is easy'
            },
            'Question 2',
            'Question 3'
        ]).then((result) => {
            if (result.value) {
                Swal.fire({
                    title: 'All done!',
                    html:
                        'Your answers: <pre><code>' +
                        JSON.stringify(result.value) +
                        '</code></pre>',
                    confirmButtonText: 'Lovely!'
                })
            }
        })
    }

}
