import "./ielts-hub-loading.css";

type IeltsHubLoadingProps = {
  /** Short status line under the cube. */
  label?: string;
};

/**
 * Full-viewport boot cube used while `/ielts-hub` routes stream in
 * (and while Cambridge Vocab waits for the client hash).
 */
export function IeltsHubLoading({ label = "Loading" }: IeltsHubLoadingProps) {
  return (
    <div
      data-page-theme="light"
      className="ielts-hub-loading"
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={label}
    >
      <div className="ielts-hub-loading__cube" aria-hidden="true">
        <span className="ielts-hub-loading__face ielts-hub-loading__face--front" />
        <span className="ielts-hub-loading__face ielts-hub-loading__face--back" />
        <span className="ielts-hub-loading__face ielts-hub-loading__face--right" />
        <span className="ielts-hub-loading__face ielts-hub-loading__face--left" />
        <span className="ielts-hub-loading__face ielts-hub-loading__face--top" />
        <span className="ielts-hub-loading__face ielts-hub-loading__face--bottom" />
      </div>
      <p className="ielts-hub-loading__label">{label}</p>
    </div>
  );
}
