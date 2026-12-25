import { Icon, type IconProps } from "./Icon";

export const BedIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M8.75,12.25V6.75h5.5c1.105,0,2,.895,2,2v3.5" />
    <circle cx="5.25" cy="8.75" r="1" fill="currentColor" />
    <line x1="1.75" y1="3.25" x2="1.75" y2="14.75" />
    <polyline points="1.75 12.25 16.25 12.25 16.25 14.75" />
  </Icon>
);
