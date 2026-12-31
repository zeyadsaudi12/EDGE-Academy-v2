import React from "react";
import SiteFooter from "../components/SiteFooter.jsx";
import CatalogHeader from "../components/CatalogHeader.jsx";
import { SubjectsDirectory } from "../components/CatalogDirectories.jsx";
export default function Page() {
  return (
    <React.Fragment>
      <CatalogHeader active="subjects" />
      <SubjectsDirectory />
      <SiteFooter />
    </React.Fragment>
  );
}
