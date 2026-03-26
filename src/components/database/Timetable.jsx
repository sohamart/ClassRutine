// Monday
export const monday = {
  day: "Monday",
  classes: [
    { subject: "MP", teacher: "AT/PGR/SS/TKP", time: "10:00 - 11:00" },
    { subject: "SE", teacher: "SS", time: "11:00 - 12:00" },

    { subject: "TIFFIN", teacher: "-", time: "12:00 - 12:30", type: "break" },

    { subject: "OS", teacher: "PGP", time: "12:30 - 1:30" },
    { subject: "CN", teacher: "TKP", time: "1:30 - 2:30" }
  ]
};

// Tuesday
export const tuesday = {
  day: "Tuesday",
  classes: [
    { subject: "OS", teacher: "PGR", time: "10:00 - 11:00" },
    { subject: "CN", teacher: "TKP", time: "11:00 - 12:00" },

    { subject: "TIFFIN", teacher: "-", time: "12:00 - 12:30", type: "break" },

    { subject: "CN", teacher: "TKP", time: "12:30 - 1:30" },
    { subject: "OS-LAB", teacher: "PGR", time: "1:30 - 3:00" }
  ]
};

// Wednesday
export const wednesday = {
  day: "Wednesday",
  classes: [
    { subject: "OOP", teacher: "AT", time: "10:00 - 11:00" },
    { subject: "DBMS", teacher: "SS", time: "11:00 - 12:00" },

    { subject: "TIFFIN", teacher: "-", time: "12:00 - 12:30", type: "break" },

    { subject: "OOP-LAB", teacher: "AT/RG", time: "12:30 - 3:00" }
  ]
};

// Thursday
export const thursday = {
  day: "Thursday",
  classes: [
    { subject: "DBMS-LAB", teacher: "SS/ND", time: "11:00 - 12:00" },
    { subject: "CN-LAB", teacher: "TKP/RG", time: "12:00 - 1:00" },

    { subject: "TIFFIN", teacher: "-", time: "1:00 - 1:30", type: "break" },

    { subject: "CN-LAB", teacher: "TKP/RG", time: "1:30 - 2:30" }
  ]
};

// Friday
export const friday = {
  day: "Friday",
  classes: [
    { subject: "SE", teacher: "SS", time: "10:00 - 11:00" },
    { subject: "OOP", teacher: "AT", time: "11:00 - 12:00" },

    { subject: "TIFFIN", teacher: "-", time: "12:00 - 12:30", type: "break" },

    { subject: "DBMS", teacher: "SS", time: "12:30 - 1:30" }
  ]
};

// Saturday
export const saturday = {
  day: "Saturday",
  classes: [
    { subject: "MP", teacher: "AT/PGR/SS/TKP", time: "10:00 - 1:00" }
  ]
};

// All together
const timetable = {
  monday,
  tuesday,
  wednesday,
  thursday,
  friday,
  saturday
};

export default timetable;