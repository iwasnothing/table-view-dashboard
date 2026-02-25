export type DataRecord = { [key: string]: string | number | boolean | null };

export interface TabConfig {
  id: string;
  label: string;
  icon: string;
  listEndpoint: string;
  detailEndpoint: (id: string) => string;
  itemEndpoint: (id: string, itemId: string) => string;
  idField: string;
  detailIdField: string;
}

export type ViewLevel = 'list' | 'detail' | 'item';

export interface ViewState {
  level: ViewLevel;
  selectedId: string | null;
  selectedItemId: string | null;
}
