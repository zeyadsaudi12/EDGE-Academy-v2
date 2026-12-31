import React from "react";
import CatalogHeader from "../components/CatalogHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import CourseDetails from "../components/CourseDetails.jsx";
export default function Page() {
  return (
    <>
      <CatalogHeader active="courses" />
      <CourseDetails />
      <SiteFooter />
    </>
  );
}
