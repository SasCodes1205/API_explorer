import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";

export default function SwaggerDocs() {
  return (
    <div >
      <SwaggerUI url="/openapi-specs/finance.json" />
      </div>
  );
}
