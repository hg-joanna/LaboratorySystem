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

// --- Embedded JSON Data ---
const embeddedUsers = [ { "idNumber": 12279153, "email": "marr@dlsu.edu.ph", "password": "marr1", "role": "student", "fullname": "Marr Raimund Salcedo", "bio": "I like computers", "birthdate": "2004-08-12", "pronouns": "He/Him", "pfpLocation": "" }, { "idNumber": 12212345, "email": "meia_go@dlsu.edu.ph", "password": "meia2", "role": "labtech", "fullname": "Meia Go", "bio": "", "birthdate": "2001-01-01", "pronouns": "She/Her", "pfpLocation": "" }, { "idNumber": 12312345, "email": "tremayne@dlsu.edu.ph", "password": "tremayne3", "role": "student", "fullname": "Tremayne De Los Santos", "bio": "", "birthdate": "2001-01-01", "pronouns": "He/Him", "pfpLocation": "" }, { "idNumber": 12267890, "email": "joanna_z_hong@dlsu.edu.ph", "password": "joanna4", "role": "labtech", "fullname": "Joanna Z. Hong", "bio": "", "birthdate": "2001-01-01", "pronouns": "She/Her", "pfpLocation": "" } ];

const embeddedLaboratories = [ { "roomCode": "G404", "location": "Gokongwei Hall, 4th Floor", "capacity": 30 }, { "roomCode": "G302A", "location": "Gokongwei Hall, 3rd Floor", "capacity": 30 }, { "roomCode": "G302B", "location": "Gokongwei Hall, 3rd Floor", "capacity": 30 }, { "roomCode": "G211", "location": "Gokongwei Hall, 2nd Floor", "capacity": 30 }, { "roomCode": "G210", "location": "Gokongwei Hall, 2nd Floor", "capacity": 30 } ];

const embeddedG210LabSlots = [ { "reservationReferenceNumber": "RSV1721061759001", "assignedRoomCode": "G210", "date": "2025-06-12", "timeStart": "07:30", "timeEnd": "08:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759002", "assignedRoomCode": "G210", "date": "2025-06-12", "timeStart": "08:30", "timeEnd": "09:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759003", "assignedRoomCode": "G210", "date": "2025-06-12", "timeStart": "09:30", "timeEnd": "10:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759004", "assignedRoomCode": "G210", "date": "2025-06-12", "timeStart": "10:30", "timeEnd": "11:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759005", "assignedRoomCode": "G210", "date": "2025-06-12", "timeStart": "11:30", "timeEnd": "12:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759006", "assignedRoomCode": "G210", "date": "2025-06-12", "timeStart": "12:30", "timeEnd": "13:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759007", "assignedRoomCode": "G210", "date": "2025-06-12", "timeStart": "13:30", "timeEnd": "14:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759008", "assignedRoomCode": "G210", "date": "2025-06-12", "timeStart": "14:30", "timeEnd": "15:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759009", "assignedRoomCode": "G210", "date": "2025-06-12", "timeStart": "15:30", "timeEnd": "16:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759010", "assignedRoomCode": "G210", "date": "2025-06-12", "timeStart": "16:30", "timeEnd": "17:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759011", "assignedRoomCode": "G210", "date": "2025-06-13", "timeStart": "07:30", "timeEnd": "08:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759012", "assignedRoomCode": "G210", "date": "2025-06-13", "timeStart": "08:30", "timeEnd": "09:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759013", "assignedRoomCode": "G210", "date": "2025-06-13", "timeStart": "09:30", "timeEnd": "10:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759014", "assignedRoomCode": "G210", "date": "2025-06-13", "timeStart": "10:30", "timeEnd": "11:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759015", "assignedRoomCode": "G210", "date": "2025-06-13", "timeStart": "11:30", "timeEnd": "12:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759016", "assignedRoomCode": "G210", "date": "2025-06-13", "timeStart": "12:30", "timeEnd": "13:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759017", "assignedRoomCode": "G210", "date": "2025-06-13", "timeStart": "13:30", "timeEnd": "14:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759018", "assignedRoomCode": "G210", "date": "2025-06-13", "timeStart": "14:30", "timeEnd": "15:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759019", "assignedRoomCode": "G210", "date": "2025-06-13", "timeStart": "15:30", "timeEnd": "16:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759020", "assignedRoomCode": "G210", "date": "2025-06-13", "timeStart": "16:30", "timeEnd": "17:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759021", "assignedRoomCode": "G210", "date": "2025-06-14", "timeStart": "07:30", "timeEnd": "08:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759022", "assignedRoomCode": "G210", "date": "2025-06-14", "timeStart": "08:30", "timeEnd": "09:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759023", "assignedRoomCode": "G210", "date": "2025-06-14", "timeStart": "09:30", "timeEnd": "10:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759024", "assignedRoomCode": "G210", "date": "2025-06-14", "timeStart": "10:30", "timeEnd": "11:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759025", "assignedRoomCode": "G210", "date": "2025-06-14", "timeStart": "11:30", "timeEnd": "12:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759026", "assignedRoomCode": "G210", "date": "2025-06-14", "timeStart": "12:30", "timeEnd": "13:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759027", "assignedRoomCode": "G210", "date": "2025-06-14", "timeStart": "13:30", "timeEnd": "14:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759028", "assignedRoomCode": "G210", "date": "2025-06-14", "timeStart": "14:30", "timeEnd": "15:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759029", "assignedRoomCode": "G210", "date": "2025-06-14", "timeStart": "15:30", "timeEnd": "16:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759030", "assignedRoomCode": "G210", "date": "2025-06-14", "timeStart": "16:30", "timeEnd": "17:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1721061759031", "assignedRoomCode": "G210", "date": "2025-06-16", "time": "11:00 - 12:00", "reservedByUserId": null, "status": "available" }, { "reservationReferenceNumber": "RSV1721061759032", "assignedRoomCode": "G210", "date": "2025-06-16", "time": "13:00 - 14:00", "reservedByUserId": null, "status": "available" }, { "reservationReferenceNumber": "RSV1721061759033", "assignedRoomCode": "G210", "date": "2025-06-16", "time": "14:00 - 15:00", "reservedByUserId": null, "status": "available" }, { "reservationReferenceNumber": "RSV1721061759034", "assignedRoomCode": "G210", "date": "2025-06-16", "time": "15:00 - 16:00", "reservedByUserId": null, "status": "available" } ];

const embeddedG211LabSlots = [ { "reservationReferenceNumber": "RSV1750145445066", "assignedRoomCode": "G211", "date": "2025-06-12", "timeStart": "07:30", "timeEnd": "08:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145446098", "assignedRoomCode": "G211", "date": "2025-06-12", "timeStart": "08:30", "timeEnd": "09:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145447131", "assignedRoomCode": "G211", "date": "2025-06-12", "timeStart": "09:30", "timeEnd": "10:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145448160", "assignedRoomCode": "G211", "date": "2025-06-12", "timeStart": "10:30", "timeEnd": "11:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145449204", "assignedRoomCode": "G211", "date": "2025-06-12", "timeStart": "11:30", "timeEnd": "12:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145450235", "assignedRoomCode": "G211", "date": "2025-06-12", "timeStart": "12:30", "timeEnd": "13:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145451261", "assignedRoomCode": "G211", "date": "2025-06-12", "timeStart": "13:30", "timeEnd": "14:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145452292", "assignedRoomCode": "G211", "date": "2025-06-12", "timeStart": "14:30", "timeEnd": "15:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145453325", "assignedRoomCode": "G211", "date": "2025-06-12", "timeStart": "15:30", "timeEnd": "16:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145454350", "assignedRoomCode": "G211", "date": "2025-06-12", "timeStart": "16:30", "timeEnd": "17:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145455375", "assignedRoomCode": "G211", "date": "2025-06-13", "timeStart": "07:30", "timeEnd": "08:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145456403", "assignedRoomCode": "G211", "date": "2025-06-13", "timeStart": "08:30", "timeEnd": "09:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145457431", "assignedRoomCode": "G211", "date": "2025-06-13", "timeStart": "09:30", "timeEnd": "10:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145458461", "assignedRoomCode": "G211", "date": "2025-06-13", "timeStart": "10:30", "timeEnd": "11:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145459487", "assignedRoomCode": "G211", "date": "2025-06-13", "timeStart": "11:30", "timeEnd": "12:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145460515", "assignedRoomCode": "G211", "date": "2025-06-13", "timeStart": "12:30", "timeEnd": "13:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145461543", "assignedRoomCode": "G211", "date": "2025-06-13", "timeStart": "13:30", "timeEnd": "14:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145462572", "assignedRoomCode": "G211", "date": "2025-06-13", "timeStart": "14:30", "timeEnd": "15:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145463602", "assignedRoomCode": "G211", "date": "2025-06-13", "timeStart": "15:30", "timeEnd": "16:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145464633", "assignedRoomCode": "G211", "date": "2025-06-13", "timeStart": "16:30", "timeEnd": "17:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145465662", "assignedRoomCode": "G211", "date": "2025-06-14", "timeStart": "07:30", "timeEnd": "08:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145466690", "assignedRoomCode": "G211", "date": "2025-06-14", "timeStart": "08:30", "timeEnd": "09:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145467718", "assignedRoomCode": "G211", "date": "2025-06-14", "timeStart": "09:30", "timeEnd": "10:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145468748", "assignedRoomCode": "G211", "date": "2025-06-14", "timeStart": "10:30", "timeEnd": "11:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145469777", "assignedRoomCode": "G211", "date": "2025-06-14", "timeStart": "11:30", "timeEnd": "12:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145470803", "assignedRoomCode": "G211", "date": "2025-06-14", "timeStart": "12:30", "timeEnd": "13:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145471832", "assignedRoomCode": "G211", "date": "2025-06-14", "timeStart": "13:30", "timeEnd": "14:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145472861", "assignedRoomCode": "G211", "date": "2025-06-14", "timeStart": "14:30", "timeEnd": "15:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145473887", "assignedRoomCode": "G211", "date": "2025-06-14", "timeStart": "15:30", "timeEnd": "16:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145474917", "assignedRoomCode": "G211", "date": "2025-06-14", "timeStart": "16:30", "timeEnd": "17:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" } ];

const embeddedG302ALabSlots = [ { "reservationReferenceNumber": "RRSV1750145723547", "assignedRoomCode": "G302A", "date": "2025-06-12", "timeStart": "07:30", "timeEnd": "08:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145724586", "assignedRoomCode": "G302A", "date": "2025-06-18", "timeStart": "08:30", "timeEnd": "09:00", "reservedByUserId": 12279153, "status": "reserved", "seatNumber": 6, "requestDetails": "ITSSDLC Consulation" }, { "reservationReferenceNumber": "RSV1750145725616", "assignedRoomCode": "G302A", "date": "2025-06-12", "timeStart": "09:30", "timeEnd": "10:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145726645", "assignedRoomCode": "G302A", "date": "2025-06-12", "timeStart": "10:30", "timeEnd": "11:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145727671", "assignedRoomCode": "G302A", "date": "2025-06-12", "timeStart": "11:30", "timeEnd": "12:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145728701", "assignedRoomCode": "G302A", "date": "2025-06-12", "timeStart": "12:30", "timeEnd": "13:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145729730", "assignedRoomCode": "G302A", "date": "2025-06-12", "timeStart": "13:30", "timeEnd": "14:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145730761", "assignedRoomCode": "G302A", "date": "2025-06-12", "timeStart": "14:30", "timeEnd": "15:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145731792", "assignedRoomCode": "G302A", "date": "2025-06-12", "timeStart": "15:30", "timeEnd": "16:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145732820", "assignedRoomCode": "G302A", "date": "2025-06-12", "timeStart": "16:30", "timeEnd": "17:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145733847", "assignedRoomCode": "G302A", "date": "2025-06-13", "timeStart": "07:30", "timeEnd": "08:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145734874", "assignedRoomCode": "G302A", "date": "2025-06-13", "timeStart": "08:30", "timeEnd": "09:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145735904", "assignedRoomCode": "G302A", "date": "2025-06-13", "timeStart": "09:30", "timeEnd": "10:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145736933", "assignedRoomCode": "G302A", "date": "2025-06-13", "timeStart": "10:30", "timeEnd": "11:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145737962", "assignedRoomCode": "G302A", "date": "2025-06-13", "timeStart": "11:30", "timeEnd": "12:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145738988", "assignedRoomCode": "G302A", "date": "2025-06-13", "timeStart": "12:30", "timeEnd": "13:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145740019", "assignedRoomCode": "G302A", "date": "2025-06-13", "timeStart": "13:30", "timeEnd": "14:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145741047", "assignedRoomCode": "G302A", "date": "2025-06-13", "timeStart": "14:30", "timeEnd": "15:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145742079", "assignedRoomCode": "G302A", "date": "2025-06-13", "timeStart": "15:30", "timeEnd": "16:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145743105", "assignedRoomCode": "G302A", "date": "2025-06-13", "timeStart": "16:30", "timeEnd": "17:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145744136", "assignedRoomCode": "G302A", "date": "2025-06-14", "timeStart": "07:30", "timeEnd": "08:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145745163", "assignedRoomCode": "G302A", "date": "2025-06-14", "timeStart": "08:30", "timeEnd": "09:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145746193", "assignedRoomCode": "G302A", "date": "2025-06-14", "timeStart": "09:30", "timeEnd": "10:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145747225", "assignedRoomCode": "G302A", "date": "2025-06-14", "timeStart": "10:30", "timeEnd": "11:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145748253", "assignedRoomCode": "G302A", "date": "2025-06-14", "timeStart": "11:30", "timeEnd": "12:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145749281", "assignedRoomCode": "G302A", "date": "2025-06-14", "timeStart": "12:30", "timeEnd": "13:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145750310", "assignedRoomCode": "G302A", "date": "2025-06-14", "timeStart": "13:30", "timeEnd": "14:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145751339", "assignedRoomCode": "G302A", "date": "2025-06-14", "timeStart": "14:30", "timeEnd": "15:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145752370", "assignedRoomCode": "G302A", "date": "2025-06-14", "timeStart": "15:30", "timeEnd": "16:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750145753396", "assignedRoomCode": "G302A", "date": "2025-06-14", "timeStart": "16:30", "timeEnd": "17:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" } ];

const embeddedG302BLabSlots = [ { "reservationReferenceNumber": "RSV1750146147557", "assignedRoomCode": "G302B", "date": "2025-06-12", "timeStart": "07:30", "timeEnd": "08:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146148583", "assignedRoomCode": "G302B", "date": "2025-06-12", "timeStart": "08:30", "timeEnd": "09:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146149620", "assignedRoomCode": "G302B", "date": "2025-06-12", "timeStart": "09:30", "timeEnd": "10:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146150645", "assignedRoomCode": "G302B", "date": "2025-06-12", "timeStart": "10:30", "timeEnd": "11:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146151677", "assignedRoomCode": "G302B", "date": "2025-06-12", "timeStart": "11:30", "timeEnd": "12:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146152702", "assignedRoomCode": "G302B", "date": "2025-06-12", "timeStart": "12:30", "timeEnd": "13:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146153728", "assignedRoomCode": "G302B", "date": "2025-06-12", "timeStart": "13:30", "timeEnd": "14:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146154756", "assignedRoomCode": "G302B", "date": "2025-06-12", "timeStart": "14:30", "timeEnd": "15:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146155787", "assignedRoomCode": "G302B", "date": "2025-06-12", "timeStart": "15:30", "timeEnd": "16:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146156819", "assignedRoomCode": "G302B", "date": "2025-06-12", "timeStart": "16:30", "timeEnd": "17:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146157849", "assignedRoomCode": "G302B", "date": "2025-06-13", "timeStart": "07:30", "timeEnd": "08:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146158878", "assignedRoomCode": "G302B", "date": "2025-06-13", "timeStart": "08:30", "timeEnd": "09:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146159904", "assignedRoomCode": "G302B", "date": "2025-06-13", "timeStart": "09:30", "timeEnd": "10:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146160934", "assignedRoomCode": "G302B", "date": "2025-06-13", "timeStart": "10:30", "timeEnd": "11:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146161962", "assignedRoomCode": "G302B", "date": "2025-06-13", "timeStart": "11:30", "timeEnd": "12:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146162988", "assignedRoomCode": "G302B", "date": "2025-06-13", "timeStart": "12:30", "timeEnd": "13:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146164019", "assignedRoomCode": "G302B", "date": "2025-06-13", "timeStart": "13:30", "timeEnd": "14:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146165047", "assignedRoomCode": "G302B", "date": "2025-06-13", "timeStart": "14:30", "timeEnd": "15:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146166079", "assignedRoomCode": "G302B", "date": "2025-06-13", "timeStart": "15:30", "timeEnd": "16:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146167107", "assignedRoomCode": "G302B", "date": "2025-06-13", "timeStart": "16:30", "timeEnd": "17:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146168136", "assignedRoomCode": "G302B", "date": "2025-06-14", "timeStart": "07:30", "timeEnd": "08:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146169165", "assignedRoomCode": "G302B", "date": "2025-06-14", "timeStart": "08:30", "timeEnd": "09:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146170191", "assignedRoomCode": "G302B", "date": "2025-06-14", "timeStart": "09:30", "timeEnd": "10:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146171221", "assignedRoomCode": "G302B", "date": "2025-06-14", "timeStart": "10:30", "timeEnd": "11:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146172249", "assignedRoomCode": "G302B", "date": "2025-06-14", "timeStart": "11:30", "timeEnd": "12:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146173276", "assignedRoomCode": "G302B", "date": "2025-06-14", "timeStart": "12:30", "timeEnd": "13:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146174306", "assignedRoomCode": "G302B", "date": "2025-06-14", "timeStart": "13:30", "timeEnd": "14:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146175336", "assignedRoomCode": "G302B", "date": "2025-06-14", "timeStart": "14:30", "timeEnd": "15:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146176366", "assignedRoomCode": "G302B", "date": "2025-06-14", "timeStart": "15:30", "timeEnd": "16:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146177395", "assignedRoomCode": "G302B", "date": "2025-06-14", "timeStart": "16:30", "timeEnd": "17:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" } ];

const embeddedG404LabSlots = [ { "reservationReferenceNumber": "RSV1750146349523", "assignedRoomCode": "G404", "date": "2025-06-18", "timeStart": "08:30", "timeEnd": "09:00", "reservedByUserId": 12279153, "status": "reserved", "seatNumber": 4, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146351301", "assignedRoomCode": "G404", "date": "2025-06-12", "timeStart": "08:30", "timeEnd": "09:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146353304", "assignedRoomCode": "G404", "date": "2025-06-12", "timeStart": "09:30", "timeEnd": "10:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146354329", "assignedRoomCode": "G404", "date": "2025-06-12", "timeStart": "10:30", "timeEnd": "11:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146355358", "assignedRoomCode": "G404", "date": "2025-06-12", "timeStart": "11:30", "timeEnd": "12:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146356391", "assignedRoomCode": "G404", "date": "2025-06-12", "timeStart": "12:30", "timeEnd": "13:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146357416", "assignedRoomCode": "G404", "date": "2025-06-12", "timeStart": "13:30", "timeEnd": "14:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146358447", "assignedRoomCode": "G404", "date": "2025-06-12", "timeStart": "14:30", "timeEnd": "15:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146359475", "assignedRoomCode": "G404", "date": "2025-06-12", "timeStart": "15:30", "timeEnd": "16:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146360503", "assignedRoomCode": "G404", "date": "2025-06-12", "timeStart": "16:30", "timeEnd": "17:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146361530", "assignedRoomCode": "G404", "date": "2025-06-13", "timeStart": "07:30", "timeEnd": "08:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146362556", "assignedRoomCode": "G404", "date": "2025-06-13", "timeStart": "08:30", "timeEnd": "09:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146363584", "assignedRoomCode": "G404", "date": "2025-06-13", "timeStart": "09:30", "timeEnd": "10:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146364612", "assignedRoomCode": "G404", "date": "2025-06-13", "timeStart": "10:30", "timeEnd": "11:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146365640", "assignedRoomCode": "G404", "date": "2025-06-13", "timeStart": "11:30", "timeEnd": "12:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146366670", "assignedRoomCode": "G404", "date": "2025-06-13", "timeStart": "12:30", "timeEnd": "13:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146367699", "assignedRoomCode": "G404", "date": "2025-06-13", "timeStart": "13:30", "timeEnd": "14:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146368728", "assignedRoomCode": "G404", "date": "2025-06-13", "timeStart": "14:30", "timeEnd": "15:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146369759", "assignedRoomCode": "G404", "date": "2025-06-13", "timeStart": "15:30", "timeEnd": "16:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146370786", "assignedRoomCode": "G404", "date": "2025-06-13", "timeStart": "16:30", "timeEnd": "17:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146371815", "assignedRoomCode": "G404", "date": "2025-06-14", "timeStart": "07:30", "timeEnd": "08:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146372842", "assignedRoomCode": "G404", "date": "2025-06-14", "timeStart": "08:30", "timeEnd": "09:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146373873", "assignedRoomCode": "G404", "date": "2025-06-14", "timeStart": "09:30", "timeEnd": "10:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146374900", "assignedRoomCode": "G404", "date": "2025-06-14", "timeStart": "10:30", "timeEnd": "11:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146375931", "assignedRoomCode": "G404", "date": "2025-06-14", "timeStart": "11:30", "timeEnd": "12:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146376959", "assignedRoomCode": "G404", "date": "2025-06-14", "timeStart": "12:30", "timeEnd": "13:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146377987", "assignedRoomCode": "G404", "date": "2025-06-14", "timeStart": "13:30", "timeEnd": "14:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146379015", "assignedRoomCode": "G404", "date": "2025-06-14", "timeStart": "14:30", "timeEnd": "15:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146380041", "assignedRoomCode": "G404", "date": "2025-06-14", "timeStart": "15:30", "timeEnd": "16:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" }, { "reservationReferenceNumber": "RSV1750146381072", "assignedRoomCode": "G404", "date": "2025-06-14", "timeStart": "16:30", "timeEnd": "17:00", "reservedByUserId": null, "status": "available", "seatNumber": null, "requestDetails": "" } ];

// --- Global Data Variables ---
let allUsers = embeddedUsers;
let dismissed_tooltips = [];
let laboratories = embeddedLaboratories.reduce((acc, lab) => {
    acc[lab.roomCode] = lab;
    return acc;
}, {});
let allLabSlotsData = {
    'G210': embeddedG210LabSlots,
    'G211': embeddedG211LabSlots,
    'G302A': embeddedG302ALabSlots,
    'G302B': embeddedG302BLabSlots,
    'G404': embeddedG404LabSlots
};

const LAB_SLOT_FILES = []; // No longer needed for fetching

// Function to initialize all data (users, tooltips, labs, lab slots)
async function initializeDataFromStorageOrFile() {
    // 1. Initialize Users
    if (localStorage.getItem("allUsers")) {
        allUsers = JSON.parse(localStorage.getItem("allUsers"));
    } else {
        localStorage.setItem("allUsers", JSON.stringify(allUsers));
        console.log("Users initialized from embedded data and saved to localStorage.");
    }

    // 2. Initialize Dismissed Tooltips
    if (!localStorage.getItem("dismissed_tooltips")) {
        let defaultTooltips = [{ editLabReservationsNotice_isDismissed: false }];
        localStorage.setItem("dismissed_tooltips", JSON.stringify(defaultTooltips));
    }
    dismissed_tooltips = JSON.parse(localStorage.getItem("dismissed_tooltips")) || [];

    // 3. Initialize Laboratories
    if (localStorage.getItem("laboratories")) {
        const loadedLabsArray = JSON.parse(localStorage.getItem("laboratories"));
        laboratories = loadedLabsArray.reduce((acc, lab) => {
            acc[lab.roomCode] = lab;
            return acc;
        }, {});
    } else {
        localStorage.setItem("laboratories", JSON.stringify(embeddedLaboratories));
        console.log("Laboratories initialized from embedded data and saved to localStorage.");
    }

    // 4. Initialize Lab Slots (for each room)
    for (const roomCode in allLabSlotsData) {
        const localStorageKey = `${roomCode.toLowerCase()}_lab_slots`;
        if (localStorage.getItem(localStorageKey)) {
            allLabSlotsData[roomCode] = JSON.parse(localStorage.getItem(localStorageKey));
        } else {
            localStorage.setItem(localStorageKey, JSON.stringify(allLabSlotsData[roomCode]));
            console.log(`Slots for ${roomCode} initialized from embedded data and saved to localStorage.`);
        }
    }
    console.log("All data initialized.");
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
    var dismiss_editLabReservationsNotice = $('#dismiss_editLabReservationsNotice');
    var editLabReservationsNotice = $('#editLabReservationsNotice');
    var account_owner_options = $('#accountOwner');
    var editLabReservations = $('#editLabReservations');
    var accountOwnerNotices = $('#accountOwnerNotices');
    var pfp_selector = $('#pfp-selector');
    var pfp_selector_formFile = $('#pfp-selector-formFile');
    var pfp_selector_formFile_errMsg = $('#pfp-selector-formFile-err-msg');
    var labReservationsTableBody = $('#lab-reservations-tabular-list');
    var editColumnHeader = $('#editColumnHeader');
    var noReservationsMessage = $('#noReservationsMessage');

    let loggedInUserId = 12279153; // Change this later to: let loggedInUserId = localStorage.getItem('loggedInUserId')

    let displayUserId;
    let selUserIdx = -1; // Initialize with -1


    // Main async initialization function
    async function initializeFormAndLoadData() {
        await initializeDataFromStorageOrFile(); // Ensure ALL data is loaded first

        // Determine if a 'uid' URL parameter is specified.
        const accPageParams = new URLSearchParams(window.location.search);
        if (accPageParams.has('uid')) {
            const uidFromUrl = accPageParams.get('uid');
            const parsedUid = Number(uidFromUrl);
            if (!isNaN(parsedUid)) {
                displayUserId = parsedUid;
            } else {
                displayUserId = loggedInUserId;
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
            // Change subtitle for viewing other profiles
            account_details_subtitle.text("Viewing Profile");
        } else {
             account_details_subtitle.text("Account details");
        }


        if (selUserIdx < 0) { // Check if the user was found
            $('body').html('<div class="modal fade" id="invalidAccProfileModal" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="deletedAccModalLabel" aria-hidden="true">' + '<div class="modal-dialog modal-dialog-scrollable modal-dialog-centered">' + '<div class="modal-content">' + '<div class="modal-header">' + '<h1 class="modal-title fs-5" id="modalLabel">Cannot find this user</h1>' + '</div>' + '<div class="modal-body">' + "When this happens, it's usually because you are attempting to display a profile page of a certain non-existent user or a certain user that has already been deleted." + '<br><br>' + "Click OK to return to the home page." + '</div>' + '<div class="modal-footer">' + '<button type="button" class="btn btn-primary" data-bs-dismiss="modal" onclick="window.location.href=\'homepage.html\';">OK</button>' + '</div>' + '</div>' + '</div>');
            $('#invalidAccProfileModal').modal('show');
        } else {
            loadProfileData(); // Load profile data for the found user
            loadReservationsTable(); // Load reservations for the found user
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
            lab_reservations_pane.hide(); // Hide reservations table in edit mode
            navbar_home_btn.prop('disabled', true);
            navbar_return_btn.prop('disabled', true);
            pfp_selector.show();
        } else {
            edit_account_name.hide();
            account_name.show();
            edit_account_bio.hide();
            account_bio.show();
            account_role.show();
            edit_pronouns.hide();
            pronouns_lbl.removeClass('d-none');
            edit_birthdate.attr('readonly', true);
            edit_idNum.show();
            edit_schoolEmail.show();
            idNoLbl.show();
            emailLbl.show();
            normalModeOptions.removeClass('d-none');
            editAccountModeOptions.addClass('d-none');
            account_details_subtitle.text("Account details");
            lab_reservations_pane.show(); // Show reservations table in view mode
            navbar_home_btn.prop('disabled', false);
            navbar_return_btn.prop('disabled', false);
            pfp_selector.hide();
        }
    }

    // Load User Profile Data
    function loadProfileData() {
        if (selUserIdx < 0) return; // Should not happen if check above is correct

        const user = allUsers[selUserIdx];
        account_name.text(user.fullname);
        account_role.text(user.role);
        account_bio.text(user.bio);
        pronouns_lbl.val(user.pronouns);
        edit_birthdate.val(user.birthdate);
        edit_idNum.val(user.idNumber);
        edit_schoolEmail.val(user.email);
        edit_account_name.val(user.fullname);
        edit_account_bio.val(user.bio);
        edit_pronouns.val(user.pronouns);
        // Load profile picture
        if (user.pfpLocation) {
            account_pfp.attr('src', user.pfpLocation);
        } else {
            account_pfp.attr('src', './images/pfp.jpg'); // Default pfp
        }

        if (user.role === 'student') {
            account_role.text("Student");
        } else if (user.role === 'labtech') {
            account_role.text("Lab Technician");
        }

    }

    // Function to load reservations table
    function loadReservationsTable() {
        if (selUserIdx < 0) return;
        const user = allUsers[selUserIdx];
        let userReservations = [];

        // Iterate through all lab slot data to find reservations made by the current user
        for (const roomCode in allLabSlotsData) {
            const slots = allLabSlotsData[roomCode];
            slots.forEach(slot => {
                if (slot.status === 'reserved' & slot.reservedByUserId == displayUserId) {
                    userReservations.push(slot);
                } else if (slot.status === 'reserved' & user.role === "labtech") {
                    userReservations.push(slot);
                }
            });
        }

        if (userReservations.length === 0) {
            noReservationsMessage.show();
            labReservationsTableBody.empty();
        } else {
            noReservationsMessage.hide();
            labReservationsTableBody.empty(); // Clear existing rows

            userReservations.forEach(reservation => {
                const row = `
                    <tr>
                        <td>${reservation.assignedRoomCode}</td>
                        <td>${reservation.seatNumber}</td>
                        <td>${reservation.requestDetails || '<i>No specific request</i>'}</td>
                        <td>Reserved at ${reservation.date} (${reservation.timeStart} to ${reservation.timeEnd})</td>
                    </tr>
                `;
                labReservationsTableBody.append(row);
            });
        }

        // Show/hide edit column header based on ownership
        if (loggedInUserId === displayUserId) {
            editColumnHeader.show();
        } else {
            editColumnHeader.hide();
        }
    }

    // Event Listeners for buttons and input changes
    edit_profile_details_btn.on('click', function() {
        setFormEditable(true);
    });

    cancel_btn.on('click', function() {
        loadProfileData(); // Reload original data
        setFormEditable(false);
    });

    dismiss_editLabReservationsNotice.on('click', function() {
        dismissed_tooltips[0].editLabReservationsNotice_isDismissed = true;
        localStorage.setItem("dismissed_tooltips", JSON.stringify(dismissed_tooltips));
        editLabReservationsNotice.hide();
    });

    // Update Profile Picture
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

    function save_changes() {
        const user = allUsers[selUserIdx];
        const newFullname = edit_account_name.val().trim();
        const newBio = edit_account_bio.val().trim();
        const newPronouns = edit_pronouns.val();
        const newBirthdate = edit_birthdate.val();
        const newPfpLocation = account_pfp.attr('src'); // Get current src of pfp

        // Validate fullname
        if (newFullname === "") {
            acc_name_err_msg.text('Full Name cannot be empty.').removeClass('d-none');
            return;
        } else {
            acc_name_err_msg.addClass('d-none');
        }

        user.fullname = newFullname;
        user.bio = newBio;
        user.pronouns = newPronouns;
        user.birthdate = newBirthdate;
        user.pfpLocation = newPfpLocation === './images/pfp.jpg' ? '' : newPfpLocation; // Save empty string if default

        // Update allUsers in localStorage
        localStorage.setItem("allUsers", JSON.stringify(allUsers));
        loadProfileData(); // Reload data to reflect changes
        setFormEditable(false); // Exit edit mode
    }


    deleteAcc_button.on('click', function() {
        // Remove the user from the allUsers array
        const loggedInUser = allUsers[selUserIdx];
        allUsers = allUsers.filter(user => user.idNumber !== loggedInUser.idNumber);
        localStorage.setItem("allUsers", JSON.stringify(allUsers));

        // Clear any reservations made by the deleted user
        for (const roomCode in allLabSlotsData) {
            if (allLabSlotsData[roomCode]) {
                allLabSlotsData[roomCode].forEach(slot => {
                    if (slot.reservedByUserId === loggedInUser.idNumber) {
                        slot.status = "available";
                        slot.reservedByUserId = null;
                        slot.requestDetails = "";
                    }
                });
                localStorage.setItem(`${roomCode.toLowerCase()}_lab_slots`, JSON.stringify(allLabSlotsData[roomCode]));
            }
        }


        // localStorage.removeItem('loggedInUserId'); // Uncomment this when you have actual login/logout flow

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
        save_changes();
    });

    $('body').removeAttr('hidden');
    initializeFormAndLoadData();
});