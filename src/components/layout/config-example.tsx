import CodeHighlight from "./code-highlight";

const example = `
provider("local", {})

data_source("local_file", "pid", {
    "filename": "caddy.pid"
})

resource("local_file", "script", {
    "filename": "kill_caddy.sh",
    "content": "pkill -9 " + data["local_file"]["pid"]["content"],
    "file_permission": "0755"
})
`;

export default function ConfigExample() {
  return (
    <div className="rounded-xl border overflow-hidden">
      <div className="px-4 py-3 border-b flex justify-between items-center">
        main.strata
        <span className="text-xs text-strata-raspberry">STRATA</span>
      </div>

      <CodeHighlight
        code={example}
        language="python"
        className="overflow-x-auto p-4 text-sm leading-7"
      />
    </div>
  );
}
