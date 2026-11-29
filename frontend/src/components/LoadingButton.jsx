import { Loader2 } from "lucide-react";

export default function LoadingButton({ loading, disabled, children, className = "btn-primary", ...props }) {
  return (
    <button className={className} disabled={loading || disabled} {...props}>
      {loading ? <Loader2 className="animate-spin" size={18} /> : null}
      {children}
    </button>
  );
}