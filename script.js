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

// Hardcoded Sample Data (The ID numbers here are not actual ID numbers of my groupmates, except for mine)
if (!localStorage.getItem("users")) {
  let users = [
    { idNumber: 12279153, email: "marr@dlsu.edu.ph", password: "marr1", role: "student" },
    { idNumber: 12212345, email: "meia_go@dlsu.edu.ph", password: "meia2", role: "labtech" },
    { idNumber: 12312345, email: "tremayne@dlsu.edu.ph", password: "tremayne3", role: "student" },
    { idNumber: 12267890, email: "joanna_z_hong@dlsu.edu.ph", password: "joanna4", role: "labtech" },
  ];

  localStorage.setItem("users", JSON.stringify(users));
}

// Hardcoded Sample Data (The ID numbers here and birthdays are not actual ID numbers of my groupmates, except for mine)
if(!localStorage.getItem("user_details")) {
    let user_details = [
    {   
        idNumber: 12279153,
        fullname: "Marr Raimund Salcedo", 
        bio: "I like computers",
        birthdate: formatDateToYYYYMMDD(new Date(2004, 11, 8)),
        pronouns: "He/Him",
        pfpLocation: 'https://scontent.fmnl4-4.fna.fbcdn.net/v/t39.30808-1/241213937_3202479459979895_2265256663392577399_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=102&ccb=1-7&_nc_sid=e99d92&_nc_eui2=AeFzBvtcRYWKG0x_bnU9MPnSEps7GD9kCt4SmzsYP2QK3nc8aaL0t10k9g7C23Um7MUnymqo-65MD0PssQc8snZx&_nc_ohc=tkZMhGgxR-kQ7kNvwHiE77F&_nc_oc=AdmaaAn98y7ktHTi7wz7cx6_d6ccI3XFtZZwQ1-pSO-zb7ZO71abensywW2c1Ktu97Wu_9wdctRWN4ln9EZNHyWg&_nc_zt=24&_nc_ht=scontent.fmnl4-4.fna&_nc_gid=5BB9E_6xLCWpbPS8XEK2Cg&oh=00_AfPYZWNIhv0luakFYoVSgh8U63y-bb6P-YLV_b9ClTZRvQ&oe=68508FD9'
    },

    {   
        idNumber: 12212345,
        fullname: "Meia Go", 
        bio: "",
        birthdate: formatDateToYYYYMMDD(new Date(2001, 0, 1)),
        pronouns: "She/Her",
        pfpLocation: ''
    }
  ];

  localStorage.setItem("user_details", JSON.stringify(user_details));
}

if(!localStorage.getItem("dismissed_tooltips")) {
    let dismissed_tooltips = [
    {  editLabReservationsNotice_isDismissed: false }
  ];

  localStorage.setItem("dismissed_tooltips", JSON.stringify(dismissed_tooltips));
}

$(document).ready(function() {
    // Get references to the HTML elements through JQuery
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
    var acc_name_err_msg = $('#acc_name_err_msg');
    var lab_reservations_pane = $('#LabReservations');
    var navbar_return_btn = $('#return-btn');
    var navbar_home_btn = $('#home-btn');
    var editLabReservationsNotice = $('#editLabReservationsNotice');
    var dismiss_editLabReservationsNotice = $('#dismiss_editLabReservationsNotice');
    var account_owner_options = $('#accountOwner');
    var editLabReservations = $('#editLabReservations');
    var accountOwnerNotices = $('#accountOwnerNotices');
    var pfp_selector = $('#pfp-selector');
    var pfp_selector_formFile = $('#pfp-selector-formFile');
    var pfp_selector_formFile_errMsg = $('#pfp-selector-formFile-err-msg');

    // Load hardcoded sample data stored on a persistent JSON array (localstorage)
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let user_details = JSON.parse(localStorage.getItem("user_details")) || [];
    let dismissed_tooltips = JSON.parse(localStorage.getItem("dismissed_tooltips")) || [];

    let loggedInUserId = 12279153; // Change this later to: let loggedInUserId = localStorage.getItem('loggedInUserId')
    let displayUserId;

    // Determine if a 'uid' URL parameter is specified. This will be used when displaying someone else's user profile/account using your own account that the user is currently signed in.
    const accPageParams = new URLSearchParams(window.location.search);
    if(accPageParams.has('uid')) {
        displayUserId = Number(accPageParams.get('uid'));   
    } else {
        displayUserId = loggedInUserId;
    }

    let selJSONAccIdx = users.findIndex(users => users.idNumber === displayUserId);
    let selJSONUserDetailsIdx = user_details.findIndex(user_details => user_details.idNumber === displayUserId);

     function setFormEditable(isEditable) {
        acc_name_err_msg.addClass('d-none');
        pfp_selector_formFile_errMsg.addClass('d-none');

        if(isEditable) {
            // Unlock form and make certain fields editable
            edit_account_name.show();
            account_name.hide();
            edit_account_bio.show();
            account_bio.hide();
            account_role.hide();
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
            pfp_selector.show();
        } else {
            // Lock form
            edit_account_name.hide();
            account_name.show();
            edit_account_bio.hide();
            account_bio.show();
            edit_pronouns.hide();
            account_role.show();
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
            pfp_selector.hide();
        }
     }

     // Tasks to do when the page loads
     function initializeForm() {
        if(dismissed_tooltips[0].editLabReservationsNotice_isDismissed === false) {
            editLabReservationsNotice.show();
        } else if(dismissed_tooltips[0].editLabReservationsNotice_isDismissed === true) {
            editLabReservationsNotice.hide();
        }

        if(loggedInUserId != displayUserId) {
            account_owner_options.hide();
            editLabReservations.hide();
            accountOwnerNotices.hide();
        }

        if(selJSONAccIdx < 0) {
            $('body').html('<div class="modal fade" id="invalidAccProfileModal" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="deletedAccModalLabel" aria-hidden="true">' +
            '<div class="modal-dialog modal-dialog-scrollable modal-dialog-centered">' +
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                    '<h1 class="modal-title fs-5" id="modalLabel">Cannot find this user</h1>' +
                '</div>' +
                '<div class="modal-body">' +
                    "When this happens, it's usually because you are attempting to display a profile page of a certain user that has already been deleted or a certain user hasn't been created yet." +
                    '<br><br>' +
                    "Click OK to return to the home page." +
                '</div>' +
                '<div class="modal-footer">' +
                    '<button type="button" class="btn btn-primary" data-bs-dismiss="modal" onclick="window.location.href=\'homepage.html\';">OK</button>' +
                '</div>' +
                '</div>' +
            '</div>');
        $('#invalidAccProfileModal').modal('show');
        } else {
            loadData(users, user_details);
            setFormEditable(false);
        }
     }

     // Load "hard-coded" data
     function loadData(users, user_details) {

        if(user_details[selJSONUserDetailsIdx].pfpLocation === '') {
            account_pfp.attr('src', './images/pfp.jpg');
        } else {
            account_pfp.attr('src', user_details[selJSONUserDetailsIdx].pfpLocation);
        }
        
        account_name.text(user_details[selJSONUserDetailsIdx].fullname)
        if(users[selJSONAccIdx].role === 'student') {
            account_role.text("Student");
        } else if(users[selJSONAccIdx].role === 'labtech') {
            account_role.text("Laboratory Technician");
        }
        
        account_bio.text(user_details[selJSONUserDetailsIdx].bio);

        if(user_details[selJSONUserDetailsIdx].bio === '') {
            account_bio.html('<i>No Bio has been added</i>');
        }

        edit_schoolEmail.val(users[selJSONAccIdx].email);
        edit_idNum.val(user_details[selJSONUserDetailsIdx].idNumber);
        edit_account_name.val(user_details[selJSONUserDetailsIdx].fullname);
        edit_birthdate.val(user_details[selJSONUserDetailsIdx].birthdate);
        edit_pronouns.val(user_details[selJSONUserDetailsIdx].pronouns);
        edit_account_bio.text(user_details[selJSONUserDetailsIdx].bio);
        pronouns_lbl.val(user_details[selJSONUserDetailsIdx].pronouns);
     }

     // Save new account/profile changes     
     function save_changes(user_details) {
        let isInputCorrect = true;
        if(edit_account_name.val() === '') {
            edit_account_name.addClass('is-invalid');
            acc_name_err_msg.removeClass('d-none');
            acc_name_err_msg.text("You need to put in a name.");
            isInputCorrect = false;
        }

        if(isInputCorrect) {
            user_details[selJSONUserDetailsIdx].fullname = edit_account_name.val();
            user_details[selJSONUserDetailsIdx].bio = edit_account_bio.val();
            user_details[selJSONUserDetailsIdx].birthdate = edit_birthdate.val();
            user_details[selJSONUserDetailsIdx].pronouns = edit_pronouns.val();
            user_details[selJSONUserDetailsIdx].pfpLocation = account_pfp.attr('src');
            localStorage.setItem("user_details", JSON.stringify(user_details));
            edit_idNum.removeClass('is-invalid');
            location.reload();
        }
    }

     // Event Listeners
     dismiss_editLabReservationsNotice.on('click', function () { 
        dismissed_tooltips[0].editLabReservationsNotice_isDismissed = true;
        localStorage.setItem("dismissed_tooltips", JSON.stringify(dismissed_tooltips));
     })

     pfp_selector_formFile.on('change', function(event) {
        const newPfp = event.target.files[0];
        if (newPfp && newPfp.type.startsWith('image/')) {
            pfp_selector_formFile_errMsg.addClass('d-none');
            pfp_selector_formFile.removeClass('is-invalid');
            // Create a new FileReader object
            const reader = new FileReader();

            // Set up the FileReader's onload event handler
            reader.onload = function(e) {
                const img = new Image();
                img.src = e.target.result;
                img.onload = function() {
                    if (img.naturalWidth === img.naturalHeight) {
                        // If width and height are the same, display the image
                        account_pfp.attr('src', e.target.result);
                    } else {
                        // If dimensions are not equal, show an error
                        pfp_selector_formFile.addClass('is-invalid');
                        pfp_selector_formFile_errMsg.removeClass('d-none');
                        pfp_selector_formFile_errMsg.text('The selected image is not a square.');
                    }
                };
                img.onerror = function() {
                    pfp_selector_formFile.addClass('is-invalid');
                    pfp_selector_formFile_errMsg.removeClass('d-none');
                    pfp_selector_formFile_errMsg.text('Could not load image. Please try again.');
                }
            };

            reader.onerror = function() {
                pfp_selector_formFile.addClass('is-invalid');
                pfp_selector_formFile_errMsg.removeClass('d-none');
                pfp_selector_formFile_errMsg.text('Failed to read image file.');
            };

            // Read the file as a Data URL (base64 encoded string)
            reader.readAsDataURL(newPfp);
        } else {
           pfp_selector_formFile.addClass('is-invalid');
           pfp_selector_formFile_errMsg.removeClass('d-none');
           pfp_selector_formFile_errMsg.text('Please select a valid image file.');
        }
     });

     edit_profile_details_btn.on('click', function() {
        setFormEditable(true);
     });

     cancel_btn.on('click', function() {
        location.reload();
     });

      deleteAcc_button.on('click', function() {
        let allUsersFromStorage = JSON.parse(localStorage.getItem("users"));
        let allUserDetailsFromStorage = JSON.parse(localStorage.getItem("user_details"));
        allUsersFromStorage = allUsersFromStorage.filter(users => users.idNumber !== loggedInUserId);
        allUserDetailsFromStorage = allUsersFromStorage.filter(user_details => user_details.idNumber !== loggedInUserId);
        localStorage.setItem("users", JSON.stringify(allUsersFromStorage));
        localStorage.setItem("user_details", JSON.stringify(allUserDetailsFromStorage));

        //  localStorage.removeItem('loggedInUserId'); // Clear the logged-in status <-- code that can be used for logging out.
        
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
        save_changes(user_details);
     });

    $('body').removeAttr('hidden');
    initializeForm();
});