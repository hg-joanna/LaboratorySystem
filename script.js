

// Return button
$(document).ready(function() {
    $('#return_button').on('click', function() {
        history.back();
    });
});


// Looping of Seats
$(document).ready(function(){

    const $seat_container = $("#seats");

    for (let i = 0; i < 4; i++) {
        const $row = $("<div>").addClass("seat_row");

        for (let j = 1; j <= 10; j++) {

            /*seat numbering*/
            const seat_no = i * 10 + j;

            /*creating a button seat, then naming convention*/
            const $seat = $("<button>").addClass("seat").text(String(seat_no).padStart(2, '0'));
            $row.append($seat);

            /* space between rows*/
            if (j == 5) {
                $row.append($("<div>"));
            }
        }

        $seat_container.append($row);

        /*division of seats and tables formatting*/
        if (i == 0 || i == 2) {
            const $table_row = $("<div>").addClass("table_rows");
            for (let k = 0; k < 2; k++) {
                const $table = $("<div>").addClass("tables");
                $table_row.append($table);
            }
            $seat_container.append($table_row);
        }

        /*space between 11 and 21's row*/
        if (i == 1) {
            const $spacer = $("<div>").addClass("spacer_table");
            $seat_container.append($spacer);
        }
    }

    /*If seat is chosen, .toggled*/
    $seat_container.on("click", ".seat", function(){
        $(this).toggleClass("toggled");
    })

    
        
});

function updateSelectedSeats()
{
    var selected = [];

}

/*for checking in console*/
console.log("JS loaded");
