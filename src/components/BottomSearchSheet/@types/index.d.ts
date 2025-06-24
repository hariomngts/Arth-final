export type propType = {
  data: Array<any>;
  header?: string;
  extraProps?: Record<string, any>;
  initalValue?: any;
  subHeader?: string;
  onSelect?: (item: any) => void;
  onLeftButtonPress?: () => void;
  onRightButtonPress?: (selected: Array<any>) => void;
};
