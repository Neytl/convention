let tables = [];
let sectionTables = [];
let currentCategory = "";
let schoolSpecific = new URLSearchParams(window.location.search).has("school");

const buildSectionColumns = (sectionTables) => {
  if (sectionTables.length == 0) return;

  // Get the total height
  let totalHeight = 0;
  sectionTables.forEach((sectionTable) => {
    totalHeight += parseInt(sectionTable.key.split("$")[0]);
  });

  // totalHeight += 1; // +1 to prioritize elements on the left side
  let idealSplit = totalHeight / 2;
  let runningHeight = 0;
  let columnOne = [];
  let columnTwo = [];
  let split = false;

  sectionTables.forEach((sectionTable) => {
    // Decide when to split
    if (!split) {
      if (runningHeight > idealSplit) {
        split = true;
      } else {
        let currentElementHeight = parseInt(sectionTable.key.split("$")[0]);
        let currentDistance = idealSplit - runningHeight;

        if (
          currentDistance < currentElementHeight &&
          currentDistance < runningHeight + currentElementHeight - idealSplit
        ) {
          split = true;
        } else {
          runningHeight += currentElementHeight;
        }
      }
    }

    if (split) {
      columnTwo.push(sectionTable);
    } else {
      columnOne.push(sectionTable);
    }
  });

  return (
    <div key={currentCategory + "headerer"} className="printEventsColumns">
      <div>{columnOne}</div>
      <div>{columnTwo}</div>
    </div>
  );
};

pageData.tables.forEach((tableData) => {
  if (tableData.tableData.length == 0) return;

  // Look for a new section
  if (tableData.tableCategory != currentCategory) {
    // Biuld the section columns
    tables.push(buildSectionColumns(sectionTables, currentCategory));

    // Add the new section header
    currentCategory = tableData.tableCategory;
    sectionTables = [];
    tables.push(
      <div className="eventCategoryPrint Header" key={currentCategory}>
        {currentCategory}
      </div>,
    );
  }

  let height = tableData.tableData.length + 2;
  sectionTables.push(
    <EventPrintTable
      tableData={tableData}
      key={height + "$" + tableData.tableEventID}
      schoolSpecific={schoolSpecific}
    />,
  );
});

tables.push(buildSectionColumns(sectionTables, currentCategory));

return (
  <div id="pageContainer" className="eventsPrintPage">
    {tables}
    <PrintButton />
  </div>
);
