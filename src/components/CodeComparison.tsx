import { X, Check } from "lucide-react";
import "./CodeComparison.css";

interface CodeComparisonProps {
  badCode: string;
  goodCode: string;
  badLabel?: string;
  goodLabel?: string;
}

export default function CodeComparison({
  badCode,
  goodCode,
  badLabel = "Antes",
  goodLabel = "Después",
}: CodeComparisonProps) {
  return (
    <div className="code-comparison">
      <div className="code-panel bad">
        <div className="code-header">
          <X size={20} />
          <span>{badLabel}</span>
        </div>
        <pre>
          <code>{badCode}</code>
        </pre>
      </div>

      <div className="code-panel good">
        <div className="code-header">
          <Check size={20} />
          <span>{goodLabel}</span>
        </div>
        <pre>
          <code>{goodCode}</code>
        </pre>
      </div>
    </div>
  );
}


