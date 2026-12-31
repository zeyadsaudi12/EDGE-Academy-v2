import React from "react";
import SiteFooter from "../components/SiteFooter.jsx";
import CatalogHeader from "../components/CatalogHeader.jsx";
import { CoursesDirectory } from "../components/CatalogDirectories.jsx";
export default function Page() {
  return (
    <React.Fragment>
      <CatalogHeader active="courses" />
      <CoursesDirectory />
      <SiteFooter />
    </React.Fragment>
  );
}
