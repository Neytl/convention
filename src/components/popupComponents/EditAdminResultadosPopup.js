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
  const updateRankings = () => {
    // // Build the new event data payload
    let payload = {
      eventID: popupData.eventID,
      ageGroup: popupData.ageGroup,
      rankings: [],
    };

    const inputNames = ["", "first", "second", "third"];
    const addedValues = [];
    for (let i = 1; i <= 3; i++) {
      let value = document.getElementById(inputNames[i] + "PlaceInput").value;
      if (value == "— Sin Asignar —") continue;
      if (addedValues.includes(value)) {
        if (popupData.isTeamEvent || popupData.isSchoolEvent)
          alert("No se puede poner el mismo equipo en dos lugares.");
        else alert("No se puede poner el mismo alumno en dos lugares.");
        return;
      }

      addedValues.push(value);
      if (value.includes("@")) {
        // Team event
        payload.rankings.push({
          schoolID: value.split("@")[0],
          team: value.split("@")[1],
          studentID: "",
          rank: i + "",
          eventID: "",
        });
      } else if (popupData.isSchoolEvent) {
        payload.rankings.push({
          schoolID: value,
          studentID: "",
          rank: i + "",
          eventID: "",
        });
      } else {
        // Solo event
        payload.rankings.push({
          studentID: value,
          rank: i + "",
          eventID: "",
        });
      }
    }

    // Make the request
    updateDataEntry(
      "rankings",
      null,
      payload,
      (responseData, setViewData, updatedData) => {
        // Success
        let tableData = updatedData.tables[0].tableData;
        let primaryKeyValue = responseData.eventID;

        for (let i = 0; i < tableData.length; i++) {
          if (primaryKeyValue == tableData[i].eventID) {
            // Found the event to edit
            let eventTable = tableData[i];
            const oldUniqueAgeGroups = new Set(
              eventTable.rankings.map((participant) => participant.ageGroup),
            ).size;

            // Update the height if needed
            let shrinkHeightNeeded =
              eventTable.rankings.length > 0 &&
              responseData.rankings.length == 0;

            let growHeightNeeded =
              eventTable.rankings.length == 0 &&
              responseData.rankings.length > 0;

            if (shrinkHeightNeeded) {
              document
                .getElementById(responseData.eventID + "PrintButton")
                .classList.add("hidden");
            }

            if (growHeightNeeded) {
              document
                .getElementById(responseData.eventID + "PrintButton")
                .classList.remove("hidden");
            }

            if (shrinkHeightNeeded || growHeightNeeded) {
              let entryElement = document.getElementById(
                "entry" + responseData.eventID,
              );

              entryElement.style.height =
                entryElement.children[0].offsetHeight +
                entryElement.children[1].offsetHeight +
                "px";
            }

            // Remove previous rankings for this event
            eventTable.rankings = eventTable.rankings.filter(
              (participant) => participant.ageGroup != responseData.ageGroup,
            );

            // Add the new rankings
            eventTable.rankings.push(...responseData.rankings);

            // Update the stats
            const newUniqueAgeGroups = new Set(
              eventTable.rankings.map((participant) => participant.ageGroup),
            ).size;

            const difference = newUniqueAgeGroups - oldUniqueAgeGroups;
            if (difference != 0) {
              updatedData.stats[0].value =
                parseInt(updatedData.stats[0].value) + difference;
              updatedData.stats[1].value =
                parseInt(updatedData.stats[1].value) - difference;
            }

            setViewData(updatedData);
            return;
          }
        }
      },
    );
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
              ? participantOrGroup.schoolID + "@" + participantOrGroup.team
              : popupData.isSchoolEvent
                ? participantOrGroup.schoolID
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
      } else if (popupData.isSchoolEvent) {
        rankings.push(match.schoolID);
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
        <div onClick={updateRankings} className="submitPopupButton">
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
