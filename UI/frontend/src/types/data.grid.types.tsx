export interface TableData {
    id?: number;
    selected?: boolean;
    select?: string;
    text?: string;
    [key: string]: any;
  }
  
export interface UserColumnData {
    dataKey: any | "actions";
    label: string;
    numeric?: boolean;
    width?: number;
  }
  
export interface AWMSTableData {
    QueueID?: string;
    DocumentID?: string;
    QueuedDateTime?: string;
    PushedDateTime?: string;
    Status?: string;
    ErrorMessage?: string;
    Actions?: string;
    cellType?: string[];
    Respons?:any[];
    class?: string[];
    [key: string]: any;
}
  
export interface TableColumnData<T> {
    dataKey: keyof T | "actions" | "selected" | "select" | "text";
    label: string;
    numeric?: boolean;
    width?: number;
    hasComponent?: boolean;
    fixedPosition?: "left" | "right";
    isResizable?: boolean;
    indexValue?: string;
  }

