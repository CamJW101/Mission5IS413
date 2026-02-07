// Guitar Lesson Calculator - jQuery
$(document).ready(function () {
    // Calculate total when button is clicked
    $("#calculateBtn").on("click", function () {
        // Get the number of hours entered
        var hoursInput = $("#hours").val();
        var hours = parseFloat(hoursInput);

        // Validate: must be a positive number
        if (isNaN(hours) || hours <= 0 || hoursInput.trim() === "") {
            $("#hoursError").show();
            $("#total").val("");
            $("#hours").addClass("is-invalid");
            return;
        }

        // Clear any previous errors
        $("#hoursError").hide();
        $("#hours").removeClass("is-invalid");

        // Get the hourly rate
        var rate = parseFloat($("#rate").val());

        // Calculate and display the total
        var total = (hours * rate).toFixed(2);
        $("#total").val("$" + total);
    });

    // Clear error styling when user starts typing
    $("#hours").on("input", function () {
        $("#hoursError").hide();
        $(this).removeClass("is-invalid");
    });
});
