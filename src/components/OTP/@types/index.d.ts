export interface OtpProps {
  code: string;
  pinCount?: number;
  setCode: (_res: string) => void;
  onFillCode: (_filledCode: string) => void;
}
