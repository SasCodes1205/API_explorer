import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Checkbox,
  FormControlLabel,
  Radio,
  RadioGroup,
  FormControl,
  FormLabel,
  Typography,
} from "@mui/material";
import { useFormik, FieldArray, FormikProvider } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store/configureStore";
import { addOrUpdateEndpoint } from "../services/apiModules.services";
import { useNavigate } from "react-router-dom";

interface AttributeDetail {
  attributeDetailName: string;
  description: string;
  isRequired: boolean;
  dataType: string;
}

interface Attribute {
  attributeName: string;
  dataType: string;
  description: string;
  isRequired: boolean;
  attributeDetails?: AttributeDetail[]; 
}

interface FormValues {
  operation: "new" | "update";
  endPointId?: number;
  formName: string;
  formId: number;
  method: string;
  version: string;
  url: string;
  description: string;
  body: string;
  attributes: Attribute[];
}

const validationSchema = Yup.object({
  operation: Yup.string().required("Choose operation"),
  endPointId: Yup.number().when("operation", {
    is: "update",
    then: (schema) => schema.required("Enter Endpoint ID to update"),
  }),
  formName: Yup.string().required("Form Name required"),
  formId: Yup.number().required("Form ID required"),
  method: Yup.string().required("HTTP Method required"),
  version: Yup.string().required("Version required"),
  url: Yup.string().required("URL required"),
  description: Yup.string().required("Description required"),
  body: Yup.string().required("Body content required"),
});

export default function AddSectionForm() {
  const dispatch = useDispatch<AppDispatch>();
  const [operation, setOperation] = useState<"new" | "update">("new");
  const navigate = useNavigate();

  const user = useSelector((state: RootState) => state.auth.user);

  const formik = useFormik<FormValues>({
    initialValues: {
      operation: "new",
      endPointId: undefined,
      formName: "",
      formId: 0,
      method: "",
      version: "",
      url: "",
      description: "",
      body: "",
      attributes: [],
    },
    validationSchema,
    onSubmit: (values) => {
      const payload = {
        endPointId: values.operation === "update" ? values.endPointId || 0 : 0,
        formName: values.formName,
        formId: values.formId,
        method: values.method,
        version: values.version,
        url: values.url,
        description: values.description,
        body: values.body,
        attributes: values.attributes.map((a) => ({
        attributeName: a.attributeName,
        dataType: a.dataType,
        description: a.description,
        isRequired: a.isRequired,
        attributeDetails: a.dataType.toLowerCase() === "object"
          ? a.attributeDetails?.map((d) => ({
              attributeDetailName: d.attributeDetailName,
              description: d.description,
              dataType: d.dataType,
              isRequired: d.isRequired,
            })) || []
          : undefined,
      })),

      };

      console.log("Submitting Payload:", payload);
      dispatch(addOrUpdateEndpoint(payload));
      alert("Check console for payload JSON!");
    },
  });

  if (!user || user.role !== "Admin") {
  return (
    <Box sx={{ p: 6, display: "flex", justifyContent: "center", alignItems: "center", height: "80vh", textAlign: "center" }}>
      <Typography variant="h5" color="error" fontWeight={600}>
        Unauthorized Action <br />
        You don’t have permission to view this page.
      </Typography>
    </Box>
  );
}

  return (
    <FormikProvider value={formik}>
      <Box
        component="form"
        onSubmit={formik.handleSubmit}
        sx={{ display: "flex", flexDirection: "column", gap: 2, p: 4 }}
      >
        <Button
          variant="outlined"
          color="secondary"
          onClick={() => navigate("/docs")}
        >
          Close
        </Button>

        {/* new/update endpoint button */}
        <FormControl component="fieldset">
          <FormLabel component="legend">Operation</FormLabel>
          <RadioGroup
            row
            name="operation"
            value={operation}
            onChange={(e) => {
              const value = e.target.value as "new" | "update";
              setOperation(value);
              formik.setFieldValue("operation", value);
            }}
          >
            <FormControlLabel value="new" control={<Radio />} label="New" />
            <FormControlLabel value="update" control={<Radio />} label="Update" />
          </RadioGroup>
        </FormControl>

        {/* Endpoint ID if updating */}
        {operation === "update" && (
          <TextField
            label="Endpoint ID"
            name="endPointId"
            type="number"
            value={formik.values.endPointId || ""}
            onChange={formik.handleChange}
            error={formik.touched.endPointId && Boolean(formik.errors.endPointId)}
            helperText={formik.touched.endPointId && formik.errors.endPointId}
          />
        )}

        <TextField
          label="Form Name"
          name="formName"
          value={formik.values.formName}
          onChange={formik.handleChange}
          error={formik.touched.formName && Boolean(formik.errors.formName)}
          helperText={formik.touched.formName && formik.errors.formName}
        />
        <TextField
          label="Form ID"
          name="formId"
          type="number"
          value={formik.values.formId}
          onChange={formik.handleChange}
          error={formik.touched.formId && Boolean(formik.errors.formId)}
          helperText={formik.touched.formId && formik.errors.formId}
        />
        <TextField
          label="HTTP Method"
          name="method"
          value={formik.values.method}
          onChange={formik.handleChange}
        />
        <TextField
          label="Version"
          name="version"
          value={formik.values.version}
          onChange={formik.handleChange}
        />
        <TextField
          label="URL"
          name="url"
          value={formik.values.url}
          onChange={formik.handleChange}
        />
        <TextField
          label="Description"
          name="description"
          value={formik.values.description}
          onChange={formik.handleChange}
        />
        <TextField
          label="Body"
          name="body"
          value={formik.values.body}
          onChange={formik.handleChange}
        />

        {/* Attributes Section */}
        <FieldArray
          name="attributes"
          render={(arrayHelpers) => (
            <div>
              {formik.values.attributes.map((attr, index) => (
                <Box
                  key={index}
                  sx={{ display: "flex", flexDirection: "column", gap: 1, mb: 2, p: 1, border: '1px solid #ccc', borderRadius: 1 }}
                >
                  <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                    <TextField
                      label="Attribute Name"
                      name={`attributes.${index}.attributeName`}
                      value={attr.attributeName}
                      onChange={formik.handleChange}
                    />
                    <TextField
                      label="Datatype"
                      name={`attributes.${index}.dataType`}
                      value={attr.dataType}
                      onChange={formik.handleChange}
                    />
                    <TextField
                      label="Description"
                      name={`attributes.${index}.description`}
                      value={attr.description}
                      onChange={formik.handleChange}
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          name={`attributes.${index}.isRequired`}
                          checked={attr.isRequired}
                          onChange={formik.handleChange}
                        />
                      }
                      label="Required"
                    />
                    <Button color="error" onClick={() => arrayHelpers.remove(index)}>
                      Delete
                    </Button>
                  </Box>

                  {/* Nested FieldArray if datatype is object */}
                  {attr.dataType.toLowerCase() === "object" && (
                    <FieldArray name={`attributes.${index}.attributeDetails`}>
                      {nestedHelpers => (
                        <Box sx={{ pl: 4, mt: 1 }}>
                          {attr.attributeDetails?.map((detail, detailIndex) => (
                            <Box key={detailIndex} sx={{ display: "flex", gap: 2, mb: 1, alignItems: "center" }}>
                              <TextField
                                label="Attribute Detail Name"
                                name={`attributes.${index}.attributeDetails.${detailIndex}.attributeDetailName`}
                                value={detail.attributeDetailName}
                                onChange={formik.handleChange}
                              />
                              <TextField
                                label="Description"
                                name={`attributes.${index}.attributeDetails.${detailIndex}.description`}
                                value={detail.description}
                                onChange={formik.handleChange}
                              />
                              <TextField
                                label="Data Type"
                                name={`attributes.${index}.attributeDetails.${detailIndex}.dataType`}
                                value={detail.dataType}
                                onChange={formik.handleChange}
                              />
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    name={`attributes.${index}.attributeDetails.${detailIndex}.isRequired`}
                                    checked={detail.isRequired}
                                    onChange={formik.handleChange}
                                  />
                                }
                                label="Required"
                              />
                              <Button color="error" onClick={() => nestedHelpers.remove(detailIndex)}>
                                Delete
                              </Button>
                            </Box>
                          ))}

                          <Button
                            onClick={() =>
                              nestedHelpers.push({
                                attributeDetailName: "",
                                description: "",
                                isRequired: false,
                              })
                            }
                          >
                            Add Detail Attribute
                          </Button>
                        </Box>
                      )}
                    </FieldArray>
                  )}
                </Box>
              ))}

              <Button
                onClick={() =>
                  arrayHelpers.push({
                    attributeName: "",
                    dataType: "",
                    description: "",
                    isRequired: false,
                    attributeDetails: [], 
                  })
                }
              >
                Add Attribute
              </Button>
            </div>
          )}
        />


        <Button type="submit" variant="contained" color="primary">
          Save
        </Button>
      </Box>
    </FormikProvider>
  );
}

