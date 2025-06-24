import { TooltipSize } from 'react-native-walkthrough-tooltip';

export interface Props {
  isVisble?: boolean;
  content?: Function;
  arrowStyle?: object;
  children?: any;
  contentStyle?: object;
  setIsVisble?: Function;
  arrowSize?: TooltipSize;
  closeOnContentInteraction?: boolean;
  placement?: 'top' | 'bottom' | 'left' | 'right' | 'center';
}
