import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect } from 'react';
import { commonServices } from '../services'; 
import { RootState } from '../reducers';
import { AnyAction } from 'redux';
import { ThunkDispatch } from 'redux-thunk';

const useUICustomizer = (formId: string,productInformationDefaultFormFields:any) => {
  const dispatch: ThunkDispatch<any, any, AnyAction> = useDispatch();
  const uiCustomizerDetailsList = useSelector((state: RootState) => state.common.uiCustomizerDetailsList);
  const rulesList = useSelector((state: RootState) => state.common.rulesList);
  const [elements, setFormElements] = useState<any>(productInformationDefaultFormFields.elements);

  interface FormConfig {
    Required: string[];
    Disabled: string[];
    Hidden: string[];
    Renamed: { Id: string; Value: string }[];
    FieldCollection: any[];
  }

  const [formConfig, setFormConfig] = useState<FormConfig>({
    Required: [],
    Disabled: [],
    Hidden: [],
    Renamed: [],
    FieldCollection: [],
  });

  useEffect(() => {
       dispatch(commonServices.getUICustomizerDetails({formId:formId}));
       dispatch(commonServices.getRules({formId:formId}));
  }, [dispatch]);


  useEffect(() => {
    if (uiCustomizerDetailsList["data"]) {
      // Add logic to check or filter based on `formId` if necessary
      setFormConfig({
        Required: uiCustomizerDetailsList["data"].Required.map((item: any) => item.Id),
        Renamed: uiCustomizerDetailsList["data"].Renamed.map((item: { Id: string; Value: string | null }) => ({
          Id: item.Id,
          Value: item.Value,
        })),
        Hidden: uiCustomizerDetailsList["data"].Hidden.map((item: any) => item.Id),
        Disabled: uiCustomizerDetailsList["data"].Disabled.map((item: any) => item.Id),
        FieldCollection: uiCustomizerDetailsList["data"].FieldCollection.map((item: any) => ({
          SectionElementName: item.SectionElementName,
          Fields: item.Fields,
        })),
      });

      const newElements = [
        ...elements,
        ...uiCustomizerDetailsList["data"].Sections.map((item: any) => ({
          id: item.SectionElementName,
          DisplayName: item.DisplayName,
          ClosestSectionName: item.ClosestSectionName,
          TabElementName:item.TabElementName,
          fields: [],
        })),
      ];

      if (newElements.length > 0) {
        const updatedElements = newElements.map((element) => {
          const field = uiCustomizerDetailsList["data"].FieldCollection.find(
            (field) => field.SectionElementName === element.id
          );

          if (field) {
            return {
              ...element,
              fields: [
                ...element.fields,
                ...field.Fields.map((item: any) => ({
                  DisplayName: item.DisplayName,
                  ElementName: item.ElementName,
                  FieldId: item.FieldId,
                  ProcessId: item.ProcessId,
                  ListValues: item.ListValues,
                  FieldType: item.FieldType,
                  "IsDynamic" : true,
                })),
              ],
            };
          }
          return element;
        });

        setFormElements(updatedElements);
      }
    }
  }, [uiCustomizerDetailsList["data"], formId]); 

  const getRenameLabel = (id: string, defaultLabel: string) => {
    const renamedField = formConfig.Renamed.find((item) => item.Id === id);
    return renamedField ? renamedField.Value : defaultLabel;
  };

  const Tabs = (rulesList.Tabs)?rulesList.Tabs:[]

  return { elements, formConfig, getRenameLabel,Tabs};
};

 export default useUICustomizer;
