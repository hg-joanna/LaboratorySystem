$(document).ready(function() {
    // In the upcoming days, these should be stored in a separate JSON file. JSON will be our data source for phase 1 of this MCO.
    const $pfpLocation = 'https://scontent.fmnl4-4.fna.fbcdn.net/v/t39.30808-1/241213937_3202479459979895_2265256663392577399_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=102&ccb=1-7&_nc_sid=e99d92&_nc_eui2=AeFzBvtcRYWKG0x_bnU9MPnSEps7GD9kCt4SmzsYP2QK3nc8aaL0t10k9g7C23Um7MUnymqo-65MD0PssQc8snZx&_nc_ohc=tkZMhGgxR-kQ7kNvwHiE77F&_nc_oc=AdmaaAn98y7ktHTi7wz7cx6_d6ccI3XFtZZwQ1-pSO-zb7ZO71abensywW2c1Ktu97Wu_9wdctRWN4ln9EZNHyWg&_nc_zt=24&_nc_ht=scontent.fmnl4-4.fna&_nc_gid=5BB9E_6xLCWpbPS8XEK2Cg&oh=00_AfPYZWNIhv0luakFYoVSgh8U63y-bb6P-YLV_b9ClTZRvQ&oe=68508FD9';
    const $fullname = 'Marr Raimund Salcedo';
    const $userRole = 'Lab Technician';
    const $bio = 'I like computers';
    const $emailInput = '123@dlsu.edu.ph';
    const $idNumberInput = 12345678;
    const $birthdateInput = formatDateToYYYYMMDD(new Date(2001, 0, 1));
    const $pronouns = 'He/Him';

    var account_pfp = $('#profile-pic');
    var account_name = $('#account-name');
    var account_role = $('#account-role');
    var account_bio = $('#account-bio');
    var account_details_subtitle = $('#account_details_subtitle');
    var edit_pronouns = $('#edit-pronouns');
    var pronouns_lbl = $('#pronouns');
    var edit_birthdate = $('#birthday');
    var edit_idNum = $('#idNumber');
    var edit_schoolEmail = $('#email');
    var normalModeOptions = $('#NormalMode');
    var editAccountModeOptions = $('#EditAccountMode');
    var edit_profile_details_btn = $('#edit-profile-details-btn');
    var edit_account_name = $('#edit-acc-name');
    // var edit_account_role = $('#edit-role');
    var edit_account_bio = $('#edit-bio');
    var cancel_btn = $('#cancel-button');
    var save_changes_btn = $('#save-changes-btn');
    var id_num_err_msg = $('#id_num_err_msg');
    var email_err_msg = $('#email_err_msg');
    var acc_name_err_msg = $('#acc_name_err_msg');
    var lab_reservations_pane = $('#LabReservations');

    let originalValues = {}; // This should be an empty array in the upcoming days.

     function setFormEditable(isEditable) {
        id_num_err_msg.addClass('d-none');
        email_err_msg.addClass('d-none');
        acc_name_err_msg.addClass('d-none');
        edit_schoolEmail.removeClass('is-invalid');
        edit_idNum.removeClass('is-invalid');

        if(isEditable) {
            edit_account_name.show();
            account_name.hide();
            // edit_account_role.show();
            // account_role.hide();
            edit_account_bio.show();
            account_bio.hide();
            edit_pronouns.show();
            pronouns_lbl.addClass('d-none');
            edit_birthdate.removeAttr('readonly');
            edit_idNum.removeAttr('readonly');
            edit_schoolEmail.removeAttr('readonly');
            normalModeOptions.addClass('d-none');
            editAccountModeOptions.removeClass('d-none');
            account_details_subtitle.text("Change account details");
            lab_reservations_pane.hide();
        } else {
            edit_account_name.hide();
            account_name.show();
            // edit_account_role.hide();
            // account_role.show();
            edit_account_bio.hide();
            account_bio.show();
            edit_pronouns.hide();
            pronouns_lbl.removeClass('d-none');
            edit_birthdate.prop('readonly', true);
            edit_idNum.prop('readonly', true);
            edit_schoolEmail.prop('readonly', true);
            normalModeOptions.removeClass('d-none');
            editAccountModeOptions.addClass('d-none');
            account_details_subtitle.text("Account details");
            lab_reservations_pane.show();
        }
     }

     function initializeForm() {
        originalValues = {
            pfpLink: $pfpLocation,
            name: $fullname,
            role: $userRole,
            bio: $bio,
            email: $emailInput,
            idNumber: $idNumberInput,
            birthdate: $birthdateInput,
            pronouns: $pronouns
        }; // This should be an array of JSON-formatted data from the JSON file in the upcoming days.
        loadData();
        setFormEditable(false);
     }

     function loadData() {
        
        if(originalValues.pfpLink === '') {
            account_pfp.attr('src', './images/pfp.jpg');
        } else {
            account_pfp.attr('src', originalValues.pfpLink);
        }
        
        account_name.text(originalValues.name);
        account_role.text(originalValues.role);
        account_bio.text(originalValues.bio);

        if(originalValues.bio === '') {
            account_bio.html('<i>No Bio has been added</i>');
        }

        edit_account_name.val(originalValues.name);
        // edit_account_role.text(originalValues.role);
        edit_schoolEmail.val(originalValues.email);
        edit_idNum.val(originalValues.idNumber);
        edit_birthdate.val(originalValues.birthdate);
        edit_pronouns.val(originalValues.pronouns);
        pronouns_lbl.val(originalValues.pronouns);
     }

    function formatDateToYYYYMMDD(dateObject) {
        if (!dateObject instanceof Date || isNaN(dateObject.getTime())) {
            return '';
        }
        const year = dateObject.getFullYear();

        const month = String(dateObject.getMonth() + 1).padStart(2, '0');
        const day = String(dateObject.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

     edit_profile_details_btn.on('click', function() {
        setFormEditable(true);
     });

     cancel_btn.on('click', function() {
        edit_idNum.removeClass('is-invalid');
        edit_schoolEmail.removeClass('is-invalid');
        edit_account_name.removeClass('is-invalid');
        loadData();
        setFormEditable(false);
        // location.reload();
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
        if(edit_account_name.val() === '') {
            edit_account_name.addClass('is-invalid');
            acc_name_err_msg.removeClass('d-none');
            acc_name_err_msg.text("You need to put in a name.");
            isInputCorrect = false;
        }

        if(isInputCorrect) {
            originalValues.name = edit_account_name.val();
            // originalValues.role = edit_account_role.val();
            originalValues.bio = edit_account_bio.val();
            originalValues.email = edit_schoolEmail.val()
            originalValues.idNumber = edit_idNum.val();
            originalValues.birthdate = edit_birthdate.val();
            originalValues.pronouns = edit_pronouns.val();
            edit_idNum.removeClass('is-invalid');
            setFormEditable(false);
            loadData();
            // location.reload();
        }
     });

       $('body').removeAttr('hidden');
       initializeForm();
});