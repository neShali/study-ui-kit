import { IconName } from '../../icons/generated';

export interface IMiniMenuItem {
  active?: boolean;
  className?: string;
  disabled?: boolean;
  href?: string;
  iconName?: IconName;
  id: string | number;
  label: string;
  onClick?: () => void;
}
