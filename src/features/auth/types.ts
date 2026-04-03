export interface PhoneNumberTextBoxProps {
  phone: string;
  onChangePhone: (value: string) => void;
}

export interface OTPTextboxProps {
  otp: string;
  onChangeOTP: (value: string) => void;
  otpLength?: number;
}

export interface LoginButtonProps {
  disabled: boolean;
  onPress: () => void;
}

export interface LetsGoButtonProps {
  onPress: () => void;
}
