import React from "react";
import CatalogHeader from "../components/CatalogHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import TeacherProfile from "../components/TeacherProfile.jsx";
export default function Page() {
  return (
    <>
      <CatalogHeader active="teachers" />
      <TeacherProfile />
      <SiteFooter />
    </>
  );
}
