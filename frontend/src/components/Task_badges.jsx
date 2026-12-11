const PRIORITY_TAG = {
  urgent: "tag-alert",
  high: "tag-mark",
  low: "",
};

const STATUS_TAG = {
  pending: "",
  in_progress: "tag-info",
  submitted: "tag-warn",
  approved: "tag-clear",
  rejected: "tag-alert",
  canceled: "",
};

export function Priority_tag({ priority, status }) {
const is_valid_status = ["approved" ,"rejected" ,"canceled"]

  const style = is_valid_status.includes(status) ? "text-faint" : PRIORITY_TAG[priority];
  return (
    <span className={`text-xs capitalize ${style ?? ""}`}>
      {priority === "urgent" && !is_valid_status.includes(status) && <span className="mr-1">!</span>}
      {priority.trim() ?? ""}
    </span>
  );
}

export function Status_tag({ status }) {
  return (
    <span className={`capitalize ${STATUS_TAG[status] ?? ""}`}>
      {status === "in_progress" ? "In progress" : status.trim() ?? ""}
    </span>
  );
}
