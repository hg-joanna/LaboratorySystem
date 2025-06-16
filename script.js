// Date calculator
function formatDateToYYYYMMDD(dateObject) {  
    if (!dateObject instanceof Date || isNaN(dateObject.getTime())) {
        return '';
    }
    const year = dateObject.getFullYear();

    const month = String(dateObject.getMonth() + 1).padStart(2, '0');
    const day = String(dateObject.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Hardcoded Sample Data 
if (!localStorage.getItem("users")) {
  let users = [
    { email: "marr@dlsu.edu.ph", password: "marr1", role: "student" },
    { email: "meia_go@dlsu.edu.ph", password: "meia2", role: "labtech" },
    { email: "tremayne@dlsu.edu.ph", password: "tremayne3", role: "student" },
    { email: "joanna_z_hong@dlsu.edu.ph", password: "joanna4", role: "labtech" },
  ];

  localStorage.setItem("users", JSON.stringify(users));
}

if(!localStorage.getItem("user_details")) {
    let user_details = [
    {   
        fullname: "Marr Raimund Salcedo", 
        bio: "I like computers",
        idNumber: 12279153,
        birthdate: formatDateToYYYYMMDD(new Date(2004, 11, 8)),
        pronouns: "He/Him",
        pfpLocation: 'https://scontent.fmnl4-4.fna.fbcdn.net/v/t39.30808-1/241213937_3202479459979895_2265256663392577399_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=102&ccb=1-7&_nc_sid=e99d92&_nc_eui2=AeFzBvtcRYWKG0x_bnU9MPnSEps7GD9kCt4SmzsYP2QK3nc8aaL0t10k9g7C23Um7MUnymqo-65MD0PssQc8snZx&_nc_ohc=tkZMhGgxR-kQ7kNvwHiE77F&_nc_oc=AdmaaAn98y7ktHTi7wz7cx6_d6ccI3XFtZZwQ1-pSO-zb7ZO71abensywW2c1Ktu97Wu_9wdctRWN4ln9EZNHyWg&_nc_zt=24&_nc_ht=scontent.fmnl4-4.fna&_nc_gid=5BB9E_6xLCWpbPS8XEK2Cg&oh=00_AfPYZWNIhv0luakFYoVSgh8U63y-bb6P-YLV_b9ClTZRvQ&oe=68508FD9',
    }
  ]

  localStorage.setItem("user_details", JSON.stringify(user_details));
}

$(document).ready(function() {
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
    var edit_account_bio = $('#edit-bio');
    var emailLbl = $('#emailLbl');
    var idNoLbl = $('#idNoLbl');
    var cancel_btn = $('#cancel-button');
    var deleteAcc_button = $('#deleteAcc-button');
    var save_changes_btn = $('#save-changes-btn');
    var id_num_err_msg = $('#id_num_err_msg');
    var email_err_msg = $('#email_err_msg');
    var acc_name_err_msg = $('#acc_name_err_msg');
    var lab_reservations_pane = $('#LabReservations');
    var navbar_return_btn = $('#return-btn');
    var navbar_home_btn = $('#home-btn');

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let user_details = JSON.parse(localStorage.getItem("user_details")) || [];

     function setFormEditable(isEditable) {
        id_num_err_msg.addClass('d-none');
        email_err_msg.addClass('d-none');
        acc_name_err_msg.addClass('d-none');

        if(isEditable) {
            // Unlock form and make certain fields editable
            edit_account_name.show();
            account_name.hide();
            edit_account_bio.show();
            account_bio.hide();
            edit_pronouns.show();
            pronouns_lbl.addClass('d-none');
            edit_birthdate.removeAttr('readonly');
            edit_idNum.hide();
            edit_schoolEmail.hide();
            idNoLbl.hide();
            emailLbl.hide();
            normalModeOptions.addClass('d-none');
            editAccountModeOptions.removeClass('d-none');
            account_details_subtitle.text("Change account details");
            lab_reservations_pane.hide();
            navbar_home_btn.prop('disabled', true);
            navbar_return_btn.prop('disabled', true);
        } else {
            // Lock form
            edit_account_name.hide();
            account_name.show();
            edit_account_bio.hide();
            account_bio.show();
            edit_pronouns.hide();
            pronouns_lbl.removeClass('d-none');
            edit_birthdate.prop('readonly', true);
            edit_idNum.show();
            edit_schoolEmail.show();
            idNoLbl.show();
            emailLbl.show();
            normalModeOptions.removeClass('d-none');
            editAccountModeOptions.addClass('d-none');
            account_details_subtitle.text("Account details");
            lab_reservations_pane.show();
            navbar_home_btn.removeAttr('disabled');
            navbar_return_btn.removeAttr('disabled');
        }
     }

     function initializeForm() {
        loadData(users, user_details, 0);
        setFormEditable(false);
     }

     function loadData(users, user_details, idx) {

        if(user_details[idx].pfpLocation === '') {
            account_pfp.attr('src', './images/pfp.jpg');
        } else {
            account_pfp.attr('src', user_details[idx].pfpLocation);
        }
        
        account_name.text(user_details[idx].fullname)
        if(users[idx].role == 'student') {
            account_role.text("Student");
        } else if(users[idx].role == 'labtech') {
            account_role.text("Student");
        }
        
        account_bio.text(user_details[idx].bio);

        if(user_details[idx].bio === '') {
            account_bio.html('<i>No Bio has been added</i>');
        }

        edit_schoolEmail.val(users[idx].email);
        edit_idNum.val(user_details[idx].idNumber);
        edit_account_name.val(user_details[idx].fullname);
        edit_birthdate.val(user_details[idx].birthdate);
        edit_pronouns.val(user_details[idx].pronouns);
        pronouns_lbl.val(user_details[idx].pronouns);
     }

     edit_profile_details_btn.on('click', function() {
        setFormEditable(true);
     });

     cancel_btn.on('click', function() {
        edit_idNum.removeClass('is-invalid');
        edit_schoolEmail.removeClass('is-invalid');
        edit_account_name.removeClass('is-invalid');
        loadData(users, user_details, 0);
        setFormEditable(false);
        // location.reload();
     });

      deleteAcc_button.on('click', function() {
        originalValues = null;
        $('body').html('<div class="modal fade" id="deletedAccProfileModal" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="deletedAccModalLabel" aria-hidden="true">' +
            '<div class="modal-dialog modal-dialog-scrollable modal-dialog-centered">' +
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                    '<h1 class="modal-title fs-5" id="modalLabel">Account Deleted</h1>' +
                '</div>' +
                '<div class="modal-body">' +
                    "You will be automatically be redirected to the login page in a few moments." +
                '</div>' +
                '</div>' +
            '</div>');
        $('#deletedAccProfileModal').modal('show');
        setTimeout(function() {
            window.location.href = 'login.html';
        }, 3000); 
     });


     save_changes_btn.on('click', function() {
        save_changes(user_details, 0);
     });

     function save_changes(user_details, idx) {
        let isInputCorrect = true;

        // if(!(/^[^\s@]+@dlsu\.edu\.ph$/.test(edit_schoolEmail.val()))) {
        //     edit_schoolEmail.addClass('is-invalid');
        //     email_err_msg.removeClass('d-none');
        //     email_err_msg.text("Email is not a valid DLSU email format.");
        //     isInputCorrect = false;
        // } 
        // if(edit_idNum.val().length != 8) {
        //     edit_idNum.addClass('is-invalid');
        //     id_num_err_msg.removeClass('d-none');
        //     id_num_err_msg.text("School ID must be exactly 8-digits long.");
        //     isInputCorrect = false;
        // }
        if(edit_account_name.val() === '') {
            edit_account_name.addClass('is-invalid');
            acc_name_err_msg.removeClass('d-none');
            acc_name_err_msg.text("You need to put in a name.");
            isInputCorrect = false;
        }

        if(isInputCorrect) {
            user_details[idx].fullname = edit_account_name.val();
            user_details[idx].bio = edit_account_bio.val();
            user_details[idx].birthdate = edit_birthdate.val();
            user_details[idx].pronouns = edit_pronouns.val();
            localStorage.setItem("user_details", JSON.stringify(user_details));
            edit_idNum.removeClass('is-invalid');
            location.reload();
        }
    }

       $('body').removeAttr('hidden');
       initializeForm();
});