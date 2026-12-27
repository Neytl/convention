"use client";
import "convention/app/css/print.css";
import { useState, useEffect } from "react";
import SchoolPrintTable from "./SchoolPrintTable";
import EventPrintTable from "./EventPrintTable";
import {
  getLoggedInUserHeaders,
  notAuthorized,
} from "../pageComponents/Content";
import PrintButton from "./PrintButton";
import { getCurrentPage } from "convention/app/library";
import { goHome } from "convention/app/library";
import { globalVariables } from "convention/app/globalVariables";

export default function PrintPage() {
  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    if (!localStorage.getItem("loggedInUser")) {
      goHome();
      return;
    }

    console.log("loading...");
    let pathName = getCurrentPage();

    if (pathName == "/imprimirEscuelas") {
      fetch(
        globalVariables.apiURL + "/MiniConvention/schoolsTables",
        getLoggedInUserHeaders(),
      )
        .then((response) => response.json())
        .then((data) => {
          if (notAuthorized(data)) return;

          let pageData = {
            pathName: pathName,
            tables: data,
          };

          setPageData(pageData);
        });
    } else if (pathName == "/imprimirEscuela") {
      let queryStringSchoolID = new URLSearchParams(window.location.search).get(
        "school",
      );

      fetch(
        globalVariables.apiURL +
          "/MiniConvention/schoolTable/" +
          queryStringSchoolID,
        getLoggedInUserHeaders(),
      )
        .then((response) => response.json())
        .then((data) => {
          if (notAuthorized(data)) return;

          let pageData = {
            pathName: pathName,
            table: data,
          };

          console.log(pageData);
          setPageData(pageData);
        });
    } else if (pathName == "/imprimirEventos") {
      let queryStringSchoolID = new URLSearchParams(window.location.search).get(
        "school",
      );

      if (!queryStringSchoolID) {
        fetch(
          globalVariables.apiURL + "/MiniConvention/eventsTables/",
          getLoggedInUserHeaders(),
        )
          .then((response) => response.json())
          .then((data) => {
            if (notAuthorized(data)) return;

            let pageData = {
              pathName: pathName,
              tables: data,
            };

            setPageData(pageData);
          });
      } else {
        fetch(
          globalVariables.apiURL +
            "/MiniConvention/schoolEventsTables/" +
            queryStringSchoolID,
          getLoggedInUserHeaders(),
        )
          .then((response) => response.json())
          .then((data) => {
            if (notAuthorized(data)) return;

            let pageData = {
              pathName: pathName,
              tables: data,
            };

            setPageData(pageData);
          });
      }
    } else if (pathName == "/imprimirEvento") {
      let queryStringEventID = new URLSearchParams(window.location.search).get(
        "event",
      );

      fetch(
        globalVariables.apiURL +
          "/MiniConvention/eventTable/" +
          queryStringEventID,
        getLoggedInUserHeaders(),
      )
        .then((response) => response.json())
        .then((data) => {
          if (notAuthorized(data)) return;

          let pageData = {
            pathName: pathName,
            table: data,
          };

          setPageData(pageData);
        });
    } else if (pathName == "/imprimirResultados") {
      let queryStringEventID = new URLSearchParams(window.location.search).get(
        "event",
      );

      let url = globalVariables.apiURL + "/MiniConvention/rankingsTables/";
      if (!!queryStringEventID) url += queryStringEventID;

      fetch(url, getLoggedInUserHeaders())
        .then((response) => response.json())
        .then((data) => {
          if (notAuthorized(data)) return;

          let pageData = {
            pathName: pathName,
            tables: data,
          };

          setPageData(pageData);
        });
    }
  }, []);

  if (!pageData) return <div>{"..."}</div>;

  // Show the corresponding tables to print
  if (pageData.pathName == "/imprimirEscuelas") {
    let tables = [];
    pageData.tables.forEach((tableData) => {
      tables.push(
        <SchoolPrintTable
          tableData={tableData}
          key={tableData.tableSchoolID}
        />,
      );
    });

    return (
      <div id="pageContainer">
        {tables}
        <PrintButton />
      </div>
    );
  } else if (pageData.pathName == "/imprimirEscuela") {
    return (
      <div id="pageContainer">
        <SchoolPrintTable tableData={pageData.table} />
        <PrintButton />
      </div>
    );
  } else if (pageData.pathName == "/imprimirEventos") {
    let tables = [];
    let sectionTables = [];
    let currentCategory = "";
    let schoolSpecific = new URLSearchParams(window.location.search).has(
      "school",
    );

    const buildSectionColumns = (sectionTables) => {
      if (sectionTables.length == 0) return;

      let columnOne = [];

      sectionTables.forEach((sectionTable) => {
        columnOne.push(sectionTable);
      });

      return (
        <div key={currentCategory + "headerer"} className="printEventsColumns">
          <div>{columnOne}</div>
        </div>
      );
    };

    pageData.tables.forEach((tableData) => {
      if (tableData.tableData.length == 0) return;

      sectionTables.push(
        <EventPrintTable
          tableData={tableData}
          key={tableData.tableEventID}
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
  } else if (pageData.pathName == "/imprimirEvento") {
    return (
      <div id="pageContainer">
        <EventPrintTable tableData={pageData.table} />
        <PrintButton />
      </div>
    );
  } else if (pageData.pathName == "/imprimirResultados") {
    let tables = [];
    let sectionTables = [];
    let currentCategory = "";

    const buildSectionColumns = (sectionTables) => {
      if (sectionTables.length == 0) return;

      let columnOne = [];

      sectionTables.forEach((sectionTable) => {
        columnOne.push(sectionTable);
      });

      return (
        <div key={currentCategory + "headerer"} className="printEventsColumns">
          <div>{columnOne}</div>
        </div>
      );
    };

    pageData.tables.forEach((tableData) => {
      if (tableData.tableData.length == 0) return;

      sectionTables.push(
        <EventPrintTable
          tableData={tableData}
          key={tableData.tableEventID}
          schoolSpecific={false}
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
  }

  return <div>Cargando...</div>;
}
