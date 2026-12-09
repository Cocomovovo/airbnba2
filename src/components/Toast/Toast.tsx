import { forwardRef, useEffect } from "react";
import type { HTMLAttributes } from "react";
import "./Toast.css";

export interface ToastProps extends HTMLAttributes<HTMLDivElement> {
  message: string;
  thumbnailSrc?: string;
  onChange?: () => void;
  onDismiss?: () => void;
  autoDismissMs?: number;
}

export const Toast = forwardRef<HTMLDivElement, ToastProps>(function Toast(
  { message, thumbnailSrc, onChange, onDismiss, autoDismissMs = 4000, className, ...rest },
  ref,
) {
  useEffect(() => {
    if (autoDismissMs > 0) {
      const timer = setTimeout(() => {
        onDismiss?.();
      }, autoDismissMs);
      return () => clearTimeout(timer);
    }
  }, [autoDismissMs, onDismiss]);

  return (
    <div className="ds-toast" ref={ref} data-testid="ds-toast" {...rest}>
      {thumbnailSrc && (
        <img src={thumbnailSrc} alt="" className="ds-toast__thumbnail" />
      )}
      <span className="ds-toast__message">{message}</span>
      {onChange && (
        <button className="ds-toast__change" onClick={onChange}>
          Change
        </button>
      )}
    </div>
  );
});
