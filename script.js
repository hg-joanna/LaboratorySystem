function editProfileDetails() {
    var account_details_subtitle = $('#account_details_subtitle');
    var edit_pronouns = $('#edit-pronouns');
    var pronouns_lbl = $('#pronouns');
    var edit_birthdate = $('#setBirthdate');
    var edit_idNum = $('#idNumber');
    var edit_schoolEmail = $('#email');
    var normalModeOptions = $('#NormalMode');
    var editAccountModeOptions = $('#EditAccountMode');

    edit_pronouns.removeAttr('hidden');
    pronouns_lbl.addClass('d-none');
    edit_birthdate.removeAttr('readonly');
    edit_idNum.removeAttr('readonly');
    edit_schoolEmail.removeAttr('readonly');
    normalModeOptions.addClass('d-none');
    editAccountModeOptions.removeClass('d-none');
    account_details_subtitle.text("Change account details");
}

function cancelEditProfile() {

}