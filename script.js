$(document).ready(function () {

  function checkEmpty(input, error) {
    if ($(input).val().trim() === "") {
      $(input).addClass("input-error");
      $(error).removeClass("d-none");
      return false;
    } else {
      $(input).removeClass("input-error");
      $(error).addClass("d-none");
      return true;
    }
  }

  $("#myForm").submit(function (e) {
    e.preventDefault();

    let ok = true;

    ok &= checkEmpty("#username", "#usernameErr");
    ok &= checkEmpty("#email", "#emailErr");
    ok &= checkEmpty("#password", "#passwordErr");
    ok &= checkEmpty("#confirmPassword", "#confirmErr");

    // Password match
    if ($("#password").val() !== $("#confirmPassword").val()) {
      $("#confirmPassword").addClass("input-error");
      $("#mismatchErr").removeClass("d-none");
      ok = false;
    } else {
      $("#mismatchErr").addClass("d-none");
    }

    // Topics
    if ($(".topic:checked").length === 0) {
      $("#topicErr").removeClass("d-none");
      ok = false;
    } else {
      $("#topicErr").addClass("d-none");
    }

    // Gender
    if ($("#gender").val() === "") {
      $("#genderErr").removeClass("d-none");
      ok = false;
    } else {
      $("#genderErr").addClass("d-none");
    }

    if (ok) {
      alert("Form submitted successfully!");
    }
  });

});
