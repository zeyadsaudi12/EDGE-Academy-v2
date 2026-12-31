import React from "react";
import SiteFooter from "../components/SiteFooter.jsx";
import CatalogHeader from "../components/CatalogHeader.jsx";
import { TeachersDirectory } from "../components/CatalogDirectories.jsx";
export default function Page() {
  return (
    <React.Fragment>
      <CatalogHeader active="teachers" />
      <TeachersDirectory />
      <SiteFooter />
    </React.Fragment>
  );
}
