import "convention/app/css/print.css";
import SimpleImage from "convention/components/generalComponents/SimpleImage";
import IconSpan from "../generalComponents/IconSpan";

export default function TeamEventPrintTable({ tableData }) {
  let includeRankings =
    tableData.tableData.length > 0 && !!tableData.tableData[0].rank;

  // Assign a team ID to each team
  let participants = structuredClone(tableData).tableData;
  participants.forEach((studentData) => {
    studentData.teamID =
      studentData.ageGroup + studentData.schoolName + studentData.teamNumber;
  });

  // Build team data
  let teamData = [];
  let currentParticipants = [];
  let currentTeamID = "";

  participants.forEach((studentData) => {
    if (!currentTeamID) currentTeamID = studentData.teamID;

    // Finished team
    if (studentData.teamID != currentTeamID) {
      teamData.push({
        teamMembers: currentParticipants,
      });

      currentTeamID = studentData.teamID;
      currentParticipants = [];
    }

    currentParticipants.push(studentData);
  });
  teamData.push({
    teamMembers: currentParticipants,
  });

  // Add age/school information to teams
  teamData.forEach((team) => {
    team.teamID = team.teamMembers[0].teamID;
    team.schoolName = team.teamMembers[0].schoolName;
    team.teamNumber = team.teamMembers[0].teamNumber;
    team.ageGroup = team.teamMembers[0].ageGroup;
    team.rank = team.teamMembers[0].rank;
  });

  // Build the table entries
  let tableEntries = [];
  let currentAgeGroup = "";

  teamData.forEach((team) => {
    let currentTeamEntries = [];

    // Look for a new age group header
    if (team.ageGroup != currentAgeGroup) {
      currentAgeGroup = team.ageGroup;
      tableEntries.push(
        <div
          key={currentAgeGroup}
          className={"tableEntryHeader ageGroupTableHeader " + currentAgeGroup}
        >
          {currentAgeGroup}
        </div>,
      );
    }

    // Build the participant elements
    team.teamMembers.forEach((teamMember) => {
      currentTeamEntries.push(
        <div key={teamMember.studentID} className="teamEventParticipant">
          <SimpleImage src={"/images/account.png"} width={20} height={20} />
          <div>{teamMember.fullName}</div>
          <div className="studentAge">{"(" + teamMember.age + ")"}</div>
        </div>,
      );
    });

    // Build the team element
    tableEntries.push(
      buildTeamElement(
        team.schoolName,
        team.teamNumber,
        currentTeamEntries,
        team.ageGroup,
        team.teamID,
        team.rank,
      ),
    );
  });

  // Bulid the table
  return (
    <div className="printTableContainer">
      <div className="eventPrintHeader">
        <SimpleImage src={"/images/event.png"} width={25} height={25} />
        {tableData.tableName}
      </div>
      <div className="teamEventPrintTable">
        <div className="tableHeader">
          <span>Equipo</span>
          <span>Nombre</span>
        </div>
        <div>{tableEntries}</div>
      </div>
    </div>
  );
}

function buildTeamElement(
  currentSchool,
  currentTeamNumber,
  currentTeamEntries,
  ageGroup,
  teamID,
  rank,
) {
  let isMixedAgeGroup = ageGroup == "Edades Mixtas";

  return (
    <div
      key={teamID}
      className={
        !!isMixedAgeGroup ? "eventTeamEntry mixedAges" : "eventTeamEntry"
      }
    >
      <div className="eventTeamHeader">
        {!rank ? null : (
          <div className="primaryTableEntryData">
            <div
              className={
                (rank == 1 ? "first" : rank == 2 ? "second" : "third") + "Place"
              }
            >
              {rank}
            </div>
          </div>
        )}
        <IconSpan imageSrc={"/images/school.png"} text={currentSchool} />
        <div>{"-"}</div>
        <div>{"Equipo " + currentTeamNumber}</div>
      </div>
      <div className="eventTeamParticipants">{currentTeamEntries}</div>
    </div>
  );
}
