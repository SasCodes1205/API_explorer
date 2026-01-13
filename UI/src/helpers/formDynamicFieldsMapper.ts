import * as yup from "yup";

export const formDynamicFieldMapperMethods = {
    formDynamicFieldMapper,
    buildDynamicValidationSchema
};


function formDynamicFieldMapper (initialValues,formConfig,productInformationDetail){
    formConfig?.FieldCollection?.forEach((section: any) => {
        section.Fields.forEach((field: any) => {
  
          const fieldValue = productInformationDetail?.[field.ElementName] || ""; 
          initialValues[field.ElementName] = fieldValue;
  
          // Add the field to DynamicFields with its FieldId, value, and ElementType
          initialValues.DynamicFields.push({
            FieldId: field.FieldId,
            Value: fieldValue,
            ElementType: field.FieldType
          });
        });
      });

      return initialValues;
}

 function buildDynamicValidationSchema(formConfig) {
    const dynamicSchema: Record<string, any> = {};

      formConfig?.FieldCollection?.forEach((section: any) => {
        section.Fields.forEach((field: any) => {
          const isRequired = formConfig?.Required?.includes(field.ElementName) ?? false;
          let validator;

          if (isRequired) {
            if (field.FieldType === 1 || field.FieldType === 2) {
              validator = yup.string().required(field.DisplayName+' field is required');
            } else if (field.FieldType === 7) {
              validator = yup.boolean().required(field.DisplayName+' field is required');
            }
            dynamicSchema[field.ElementName] = validator;
          }
        });
      });

      return yup.object().shape(dynamicSchema);   
    };