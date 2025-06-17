// Date calculator
function formatDateToYYYYMMDD(dateObject) {
    if (!(dateObject instanceof Date) || isNaN(dateObject.getTime())) {
        return '';
    }
    const year = dateObject.getFullYear();
    const month = String(dateObject.getMonth() + 1).padStart(2, '0');
    const day = String(dateObject.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// --- Global Data Variables ---
let allUsers = []; // This will be populated after fetching
let dismissed_tooltips = [];

// Function to initialize user data, now loading from external JSON if not in localStorage
async function initializeDataFromStorageOrFile() {
    if (!localStorage.getItem("allUsers")) {
        console.log("No users found in localStorage. Attempting to load from users.json...");
        try {
            // Adjust the path if your users.json is in a subdirectory (e.g., './data/users.json')
            const response = await fetch('./users.json'); //

            if (!response.ok) {
                // Check for HTTP errors (e.g., 404 Not Found)
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const initialUsers = await response.json(); //
            localStorage.setItem("allUsers", JSON.stringify(initialUsers)); //
            console.log("Users loaded from users.json and saved to localStorage.");
        } catch (error) {
            console.error("Failed to load users from users.json:", error);
            alert("Error loading initial user data. Please check console.");
            // Fallback: Initialize with an empty array if loading fails
            localStorage.setItem("allUsers", JSON.stringify([]));
        }
    }
    // Load dismissed tooltips
    if (!localStorage.getItem("dismissed_tooltips")) {
        let defaultTooltips = [{ editLabReservationsNotice_isDismissed: false }];
        localStorage.setItem("dismissed_tooltips", JSON.stringify(defaultTooltips));
    }

    // Now, load the data from localStorage into the global variables
    allUsers = JSON.parse(localStorage.getItem("allUsers")) || [];
    dismissed_tooltips = JSON.parse(localStorage.getItem("dismissed_tooltips")) || [];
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

    // NOTE: This loggedInUserId should eventually come from your login page
    let loggedInUserId = 12279153;

    let displayUserId;
    let selUserIdx = -1; // Initialize with -1

    // Main initialization function, now async
    async function initializeFormAndLoadData() {
        await initializeDataFromStorageOrFile(); // Ensure data is loaded first

        // Determine if a 'uid' URL parameter is specified.
        const accPageParams = new URLSearchParams(window.location.search);
        if (accPageParams.has('uid')) {
            const uidFromUrl = accPageParams.get('uid');
            const parsedUid = Number(uidFromUrl);
            if (!isNaN(parsedUid)) {
                displayUserId = parsedUid;
            } else {
                console.error("Invalid 'uid' parameter in URL:", uidFromUrl);
                displayUserId = loggedInUserId; // Fallback to loggedInUserId
            }
        } else {
            displayUserId = loggedInUserId;
        }

        // Find the index of the user to display in the allUsers array
        selUserIdx = allUsers.findIndex(user => user.idNumber === displayUserId);

        if (dismissed_tooltips[0].editLabReservationsNotice_isDismissed === false) {
            editLabReservationsNotice.show();
        } else if (dismissed_tooltips[0].editLabReservationsNotice_isDismissed === true) {
            editLabReservationsNotice.hide();
        }

        // Hide owner-specific options if viewing someone else's profile
        if (loggedInUserId !== displayUserId) {
            account_owner_options.hide();
            editLabReservations.hide();
            accountOwnerNotices.hide();
        }

        if (selUserIdx < 0) { // Check if the user was found
            $('body').html('<div class="modal fade" id="invalidAccProfileModal" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="deletedAccModalLabel" aria-hidden="true">' +
                '<div class="modal-dialog modal-dialog-scrollable modal-dialog-centered">' +
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h1 class="modal-title fs-5" id="modalLabel">Cannot find this user</h1>' +
                '</div>' +
                '<div class="modal-body">' +
                "When this happens, it's usually because you are attempting to display a profile page of a certain non-existent user or a certain user that has already been deleted." +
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
            loadData(); // Load data for the found user
            setFormEditable(false);
        }
    }

    // Function to toggle form editability
    function setFormEditable(isEditable) {
        acc_name_err_msg.addClass('d-none');
        pfp_selector_formFile_errMsg.addClass('d-none');

        if (isEditable) {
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
            if (loggedInUserId === displayUserId) {
                account_details_subtitle.text("Account details");
            } else {
                account_details_subtitle.text("Viewing Profile");
            }
            lab_reservations_pane.show();
            navbar_home_btn.removeAttr('disabled');
            navbar_return_btn.removeAttr('disabled');
            pfp_selector.hide();
        }
    }

    // Load data into the form fields
    function loadData() {
        const currentUser = allUsers[selUserIdx]; // Get the current user object

        if (currentUser.pfpLocation === '') {
            account_pfp.attr('src', './images/pfp.jpg');
        } else {
            account_pfp.attr('src', currentUser.pfpLocation);
        }

        account_name.text(currentUser.fullname);
        if (currentUser.role === 'student') {
            account_role.text("Student");
        } else if (currentUser.role === 'labtech') {
            account_role.text("Laboratory Technician");
        }

        account_bio.text(currentUser.bio);
        if (currentUser.bio === '') {
            account_bio.html('<i>No Bio has been added</i>');
        }

        edit_schoolEmail.val(currentUser.email);
        edit_idNum.val(currentUser.idNumber);
        edit_account_name.val(currentUser.fullname);
        edit_birthdate.val(currentUser.birthdate);
        edit_pronouns.val(currentUser.pronouns);
        edit_account_bio.text(currentUser.bio);
        pronouns_lbl.text(currentUser.pronouns);
    }

    // Save account/profile changes
    function save_changes() {
        let isInputCorrect = true;
        if (edit_account_name.val() === '') {
            edit_account_name.addClass('is-invalid');
            acc_name_err_msg.removeClass('d-none');
            acc_name_err_msg.text("You need to put in a name.");
            isInputCorrect = false;
        }

        if (isInputCorrect) {
            // Update the user object directly in the allUsers array
            allUsers[selUserIdx].fullname = edit_account_name.val();
            allUsers[selUserIdx].bio = edit_account_bio.val();
            allUsers[selUserIdx].birthdate = edit_birthdate.val();
            allUsers[selUserIdx].pronouns = edit_pronouns.val();
            allUsers[selUserIdx].pfpLocation = account_pfp.attr('src');

            localStorage.setItem("allUsers", JSON.stringify(allUsers)); // Save the updated allUsers array
            edit_idNum.removeClass('is-invalid');
            location.reload(); // Reload the page to display updated data
        }
    }

    // Event Listeners
    dismiss_editLabReservationsNotice.on('click', function() {
        dismissed_tooltips[0].editLabReservationsNotice_isDismissed = true;
        localStorage.setItem("dismissed_tooltips", JSON.stringify(dismissed_tooltips));
    });

    pfp_selector_formFile.on('change', function(event) {
        const newPfp = event.target.files[0];
        if (newPfp && newPfp.type.startsWith('image/')) {
            pfp_selector_formFile_errMsg.addClass('d-none');
            pfp_selector_formFile.removeClass('is-invalid');
            const reader = new FileReader();

            reader.onload = function(e) {
                const img = new Image();
                img.src = e.target.result;
                img.onload = function() {
                    if (img.naturalWidth === img.naturalHeight) {
                        account_pfp.attr('src', e.target.result);
                    } else {
                        pfp_selector_formFile.addClass('is-invalid');
                        pfp_selector_formFile_errMsg.removeClass('d-none');
                        pfp_selector_formFile_errMsg.text('The selected image is not a square.');
                    }
                };
                img.onerror = function() {
                    pfp_selector_formFile.addClass('is-invalid');
                    pfp_selector_formFile_errMsg.removeClass('d-none');
                    pfp_selector_formFile_errMsg.text('Could not load image. Please try again.');
                };
            };

            reader.onerror = function() {
                pfp_selector_formFile.addClass('is-invalid');
                pfp_selector_formFile_errMsg.removeClass('d-none');
                pfp_selector_formFile_errMsg.text('Failed to read image file.');
            };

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
        if (!confirm("Are you sure you want to delete this account? This action cannot be undone.")) {
            return;
        }

        let allUsersFromStorage = JSON.parse(localStorage.getItem("allUsers"));
        // Filter out the user to be deleted based on loggedInUserId
        allUsersFromStorage = allUsersFromStorage.filter(user => user.idNumber !== loggedInUserId);
        localStorage.setItem("allUsers", JSON.stringify(allUsersFromStorage)); //

        // localStorage.removeItem('loggedInUserId'); // Uncomment this when you have actual login/logout flow

        $('body').html('<div class="modal fade" id="deletedAccProfileModal" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="deletedAccModalLabel" aria-hidden="true">' +
            '<div class="modal-dialog modal-dialog-scrollable modal-dialog-centered">' +
            '<div class="modal-content">' +
            '<div class="modal-header">' +
            '<h1 class="modal-title fs-5" id="modalLabel">Account Deleted</h1>' +
            '</div>' +
            '<div class="modal-body">' +
            "You will be automatically redirected to the login page in a few moments." +
            '</div>' +
            '</div>' +
            '</div>');
        $('#deletedAccProfileModal').modal('show');
        setTimeout(function() {
            window.location.href = 'login.html';
        }, 3000);
    });

    save_changes_btn.on('click', function() {
        save_changes();
    });

    // Make body visible after JS loads to prevent FOUC (Flash Of Unstyled Content)
    $('body').removeAttr('hidden');
    initializeFormAndLoadData(); // Call the async initialization function
});