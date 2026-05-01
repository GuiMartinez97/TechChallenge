import { ToastEnum } from '../enums/toast.enum';

export interface Toast {
  type?: ToastEnum;
  title?: string;
  body?: string;
  delay?: number;
}
