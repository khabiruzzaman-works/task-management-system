const PRIORITY_TAG = {
  urgent: "text-error",
  high: "text-secondary",
  low: "text-muted",
};

const STATUS_TAG = {
  pending: "text-muted",
  in_progress: "text-muted",
  submitted: "text-secondary",
  approved: "text-primary",
  rejected: "text-error",
  canceled: "text-muted",
};

export function Priority_tag({ priority, status ,className}) {
const is_valid_status = ["approved" ,"rejected" ,"canceled"]

  const style = is_valid_status.includes(status) ? "text-muted" : PRIORITY_TAG[priority];
  return (
    <span className={`text-xs capitalize ${style ?? ""} ${className}`}>
      {priority === "urgent" && !is_valid_status.includes(status) && <span className="mr-1">!</span>}
      {priority.trim() ?? ""}
    </span>
  );
}

export function Status_tag({ status,className }) {
  return (
    <span className={`capitalize ${STATUS_TAG[status] ?? ""} ${className}`}>
      {status === "in_progress" ? "In progress" : status.trim() ?? ""}
    </span>
  );
}
