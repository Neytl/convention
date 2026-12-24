import { onPopupInput } from "./Popup";
import { useState, useEffect } from "react";

// Module-level variable to hold the trigger function
let openPopupHandler = null;

// Popup Component
export default function EditAdminResultadosPopup({ updateDataEntry }) {
  // Store the active popup data (null means the popup is closed)
  const [popupData, setPopupData] = useState(null);

  useEffect(() => {
    // Link the external handler to this component's state
    openPopupHandler = (data) => setPopupData(data);

    // Clean up when the component unmounts
    return () => {
      openPopupHandler = null;
    };
  }, []);

  if (!popupData) {
    return <div id="edit_admin_resultados_popup" className="hidden"></div>;
  }

  // Submit popup
  const updateEvent = () => {
    // // Build the new event data payload
    // let payload = {
    //   eventName: document.getElementById("editEventName").value,
    // };
    // payload.isTeamEvent = false;
    // // Make the request
    // updateDataEntry("event", "eventID", payload);
  };

  // Add participants
  let inputOptionsList = [];
  inputOptionsList.push([]);
  let rankings = [];
  rankings.push("");

  for (let i = 1; i <= 3; i++) {
    let inputOptions = [];
    inputOptionsList.push(inputOptions);
    inputOptions.push(<option key={i + "SinAsignar"}>— Sin Asignar —</option>);

    popupData.participantStudentsAndGroups.forEach((participantOrGroup) => {
      if (participantOrGroup.ageGroup != popupData.ageGroup) return;

      inputOptions.push(
        <option
          key={
            i +
            "-" +
            participantOrGroup.studentID +
            participantOrGroup.schoolID +
            participantOrGroup.team
          }
          value={
            popupData.isTeamEvent
              ? participantOrGroup.schoolID + "@" + match.team
              : participantOrGroup.studentID
          }
        >
          {participantOrGroup.fullName}
        </option>,
      );
    });

    // Add the rankings to this input
    let match = popupData.rankings.find(
      (participantOrGroup) =>
        participantOrGroup.rank == i &&
        participantOrGroup.ageGroup == popupData.ageGroup,
    );

    if (!match) {
      rankings.push("- Sin Asignar -");
    } else {
      if (popupData.isTeamEvent) {
        rankings.push(match.schoolID + "@" + match.team);
      } else {
        rankings.push(match.studentID);
      }
    }
  }

  return (
    <div id="edit_admin_resultados_popup" className="hidden">
      <form
        className="popupFields"
        key={
          popupData.globalPopupCount +
          popupData.eventID +
          popupData.ageGroup +
          "popup"
        }
      >
        {/* 1st */}
        <div>
          <div className="popupInputLabel">
            <label className="firstPlace" htmlFor="firstPlaceInput">
              1
            </label>
          </div>
          <select
            id="firstPlaceInput"
            defaultValue={rankings[1]}
            className="popupSelect"
          >
            {inputOptionsList[1]}
          </select>
        </div>
        {/* 2nd */}
        <div>
          <div className="popupInputLabel">
            <label className="secondPlace" htmlFor="secondPlaceInput">
              2
            </label>
          </div>
          <select
            id="secondPlaceInput"
            defaultValue={rankings[2]}
            className="popupSelect"
          >
            {inputOptionsList[2]}
          </select>
        </div>
        {/* 3rd */}
        <div>
          <div className="popupInputLabel">
            <label className="thirdPlace" htmlFor="thirdPlaceInput">
              3
            </label>
          </div>
          <select
            id="thirdPlaceInput"
            defaultValue={rankings[3]}
            className="popupSelect"
          >
            {inputOptionsList[3]}
          </select>
        </div>
      </form>

      <div className="popupButtonContainer">
        <div
          onClick={updateEvent}
          className="submitPopupButton"
          onKeyDown={onPopupInput}
        >
          Actualizar
        </div>
      </div>
    </div>
  );
}

let globalPopupCount = 0;

export const setUpResultadosPopup = (data, ageGroup) => {
  if (openPopupHandler) {
    globalPopupCount++;
    data.ageGroup = ageGroup;
    data.globalPopupCount = globalPopupCount;
    console.log("update", data);
    data.participantStudentsAndGroups.sort((a, b) =>
      a.fullName.localeCompare(b.fullName),
    );
    openPopupHandler(data);
  }
};
