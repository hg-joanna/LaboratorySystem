const seat_container = document.getElementById("seats");

for (let i = 0; i < 4; i++)
{
    const row = document.createElement("div");
    row.classList.add("seat_row");

    for (let j = 1; j <= 10; j++)
    {
        const seat = document.createElement("div");
        seat.classList.add("seat");

        /*seat number formatting*/
        const seat_no = i * 10 + j;
        seat.textContent = String(seat_no).padStart(2, '0');
        row.appendChild(seat);

        /*middle partition*/
        if (j == 5)
        {
            row.appendChild(document.createElement("div"));
        }
    }

    seat_container.appendChild(row);

    if (i == 0 || i == 2)
    {
        const table_row = document.createElement("div");
        table_row.classList.add("table_rows");

        for (let k = 0; k < 2; k++)
        {
            const table = document.createElement("div");
            table.classList.add("tables");
            table_row.appendChild(table);
        }

        seat_container.appendChild(table_row);
    }

    if (i == 1)
    {
        const spacer = document.createElement("div");
        spacer.classList.add("spacer_table");
        seat_container.appendChild(spacer);
    }
}


/*for checking in console*/
console.log("JS loaded");


/* FOR SEATS: https://getbootstrap.com/docs/5.1/forms/checks-radios/
*/