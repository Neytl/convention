import "convention/app/css/print.css";
import SimpleImage from "convention/components/generalComponents/SimpleImage";

export default function SoloEventPrintEntry({ studentData, schoolSpecific }) {
  return (
    <div className="tableEntry">
      {schoolSpecific ? (
        <div className="tableEntryData schoolSpecific">
          <div className="primaryTableEntryData">
            <SimpleImage src={"/images/account.png"} width={20} height={20} />
            <span>{studentData.fullName}</span>
          </div>
        </div>
      ) : (
        <div className="tableEntryData">
          {!studentData.rank ? null : (
            <div className="primaryTableEntryData">
              <div
                className={
                  (studentData.rank == 1
                    ? "first"
                    : studentData.rank == 2
                      ? "second"
                      : "third") + "Place"
                }
              >
                {studentData.rank}
              </div>
            </div>
          )}
          <div className="primaryTableEntryData">
            <SimpleImage src={"/images/account.png"} width={20} height={20} />
            <span>{studentData.fullName}</span>
          </div>
          <div>
            <SimpleImage src={"/images/school.png"} width={20} height={20} />
            <div className="studentEvents">{studentData.schoolName}</div>
          </div>
        </div>
      )}
    </div>
  );
}
