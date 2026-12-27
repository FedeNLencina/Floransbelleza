import React from "react";
import "./pageHeader.css";

type PageHeaderProps = {
  title: string;
  lead?: React.ReactNode;
  children?: React.ReactNode;
};

// Encabezado de las páginas internas: el título grande y una bajada corta,
// alineados a la izquierda.
export function PageHeader({ title, lead, children }: PageHeaderProps) {
  return (
    <header className="pageWrap pageHeader">
      <h1 className="pageTitle">{title}</h1>
      {lead && <p className="pageLead">{lead}</p>}
      {children}
    </header>
  );
}
