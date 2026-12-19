// Registration Close Date
const registrationCloseYear = 2026;
const registrationCloseMonth = 2;
const registrationCloseDay = 19;

// Event Date
const eventYear = 2026;
const eventMonth = 5;
const eventDay = 8;

// Birthday Cutoff Date
const birthdayCutoffYear = 2026;
const birthdayCutoffMonth = 5;
const birthdayCutoffDay = 8;

// Other vars
const minimumAge = 6;
const maximumAge = 12;
const maximumEvents = 7;
const apiURL = "https://localhost:44398/api";
//const apiURL = "https://mini-convention-beedavbxfwa0fdcj.mexicocentral-01.azurewebsites.net/api";

// ***************************************************************************
// ***************************************************************************
// ***************************************************************************
// Do no touch
export const globalVariables = {
  minimumAge,
  maximumAge,
  maximumEvents,
  eventYear,
  registrationCloseDate: new Date(
    registrationCloseYear,
    registrationCloseMonth - 1,
    registrationCloseDay,
  ),
  eventDate: new Date(eventYear, eventMonth - 1, eventDay),
  birthdayCutoffYear,
  birthdayCutoffMonth,
  birthdayCutoffDay,
  apiURL: apiURL,
};
