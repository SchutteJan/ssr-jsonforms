import { createFileRoute } from "@tanstack/react-router";
import { JsonForms } from "@jsonforms/react";
import { useState } from "react";
import type { JsonSchema } from "@jsonforms/core";
import {
  materialRenderers,
  materialCells,
} from "@jsonforms/material-renderers";

export const Route = createFileRoute("/")({
  component: FormPage,
});

const dataSchema: JsonSchema = {
  type: "object",
  properties: {
    name: {
      type: "string",
      title: "Name",
    },
  },
};

function FormPage() {
  const [data, setData] = useState({});

  return (
    <JsonForms
      schema={dataSchema}
      uischema={undefined}
      data={data}
      renderers={materialRenderers}
      cells={materialCells}
      onChange={({ data }) => setData(data)}
    />
  );
}
