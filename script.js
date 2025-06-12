$(document).ready(function() {
    const $emailInput = '123@dlsu.edu.ph';
    const $idNumberInput = 12345678;
    const $birthdateInput = 2001-1-1;
    const $pronouns = 'He/Him';

    var account_details_subtitle = $('#account_details_subtitle');
    var edit_pronouns = $('#edit-pronouns');
    var pronouns_lbl = $('#pronouns');
    var edit_birthdate = $('#birthday');
    var edit_idNum = $('#idNumber');
    var edit_schoolEmail = $('#email');
    var normalModeOptions = $('#NormalMode');
    var editAccountModeOptions = $('#EditAccountMode');
    var edit_profile_details_btn = $('#edit-profile-details-btn');
    var cancel_btn = $('#cancel-button');
    var save_changes_btn = $('#save-changes-btn');
    var id_num_err_msg = $('#id_num_err_msg');
    var email_err_msg = $('#email_err_msg');

    let originalValues = {};

     function setFormEditable(isEditable) {
        id_num_err_msg.addClass('d-none');
        email_err_msg.addClass('d-none');
        edit_schoolEmail.removeClass('is-invalid');
        edit_idNum.removeClass('is-invalid');

        if(isEditable) {
            edit_pronouns.show();
            edit_pronouns.val(originalValues.pronouns);
            pronouns_lbl.addClass('d-none');
            edit_birthdate.removeAttr('readonly');
            edit_idNum.removeAttr('readonly');
            edit_schoolEmail.removeAttr('readonly');
            normalModeOptions.addClass('d-none');
            editAccountModeOptions.removeClass('d-none');
            account_details_subtitle.text("Change account details");
        } else {
            edit_pronouns.hide();
            pronouns_lbl.removeClass('d-none');
            pronouns_lbl.val(originalValues.pronouns);
            edit_birthdate.prop('readonly', true);
            edit_idNum.prop('readonly', true);
            edit_schoolEmail.prop('readonly', true);
            normalModeOptions.removeClass('d-none');
            editAccountModeOptions.addClass('d-none');
            account_details_subtitle.text("Account details");
        }
     }

     function initializeForm() {
        originalValues = {
            email: $emailInput,
            idNumber: $idNumberInput,
            birthdate: $birthdateInput,
            pronouns: $pronouns
        };
        setFormEditable(false);
     }

     edit_profile_details_btn.on('click', function() {
        setFormEditable(true);
     });

     cancel_btn.on('click', function() {
        edit_schoolEmail.val(originalValues.email);
        edit_idNum.val(originalValues.idNumber);
        edit_birthdate.val(originalValues.birthdate);
        edit_pronouns.val(originalValues.pronouns);
        setFormEditable(false);
     });

     save_changes_btn.on('click', function() {
        let isInputCorrect = true;

        if(!(/^[^\s@]+@dlsu\.edu\.ph$/.test(edit_schoolEmail.val()))) {
            edit_schoolEmail.addClass('is-invalid');
            email_err_msg.removeClass('d-none');
            email_err_msg.text("Email is not a valid DLSU email format.");
            isInputCorrect = false;
        } 
        if(edit_idNum.val().length != 8) {
            edit_idNum.addClass('is-invalid');
            id_num_err_msg.removeClass('d-none');
            id_num_err_msg.text("School ID must be exactly 8-digits long.");
            isInputCorrect = false;
        }

        if(isInputCorrect) {
            originalValues.email = edit_schoolEmail.val()
            originalValues.idNumber = edit_idNum.val();
            originalValues.birthdate = edit_birthdate.val();
            originalValues.pronouns = edit_pronouns.val();
            edit_idNum.removeClass('is-invalid');
            setFormEditable(false);
        }
     });

       initializeForm();
});