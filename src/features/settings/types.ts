import { ImageSourcePropType } from 'react-native';

export interface UserInfoCardsProps {
  phone: string;
  learningSince: string;
}

export interface ActionCardProps {
  iconSource: string | number;
  label: string;
  onPress?: () => void;
  showDivider?: boolean;
}

export interface UserInfoCardProps {
  iconSource: ImageSourcePropType;
  label: string;
  value: string;
  showDivider?: boolean;
}

export interface HeaderProps {
  title: string;
  onBackPress: () => void;
}

export interface ActionCardsProps {
  onChatPress?: () => void;
  onSharePress?: () => void;
  onRatePress?: () => void;
  onLogoutPress?: () => void;
}
