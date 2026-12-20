export interface FeatureData {
  number: string;
  icon: "blocks" | "layers" | "play";
  title: string;
  description: string;
  tags: string[];
  filename: string;
  language: string;
  code: string;
}

export const features: FeatureData[] = [
  {
    number: "01",
    icon: "blocks",
    title: "Configuration that reads like code",
    description:
      "Describe providers, data sources, and resources in one programmable configuration, with the flexibility to express how your infrastructure should fit together.",
    tags: ["Configuration", "Providers", "Resources"],
    filename: "main.strata",
    language: "python",
    code: `provider("local", {})\n\ndata_source("local_file", "pid", {\n    "filename": "caddy.pid"\n})\n\nresource("local_file", "script", {\n    "filename": "kill_caddy.sh",\n    "content": "pkill -9 " + data["local_file"]["pid"]["content"],\n    "file_permission": "0755"\n})`,
  },
  {
    number: "02",
    icon: "layers",
    title: "A flexible provider architecture",
    description:
      "Keep infrastructure resources behind providers, so configurations can work with different platforms through a consistent interface.",
    tags: ["Provider API", "Extensible", "Consistent"],
    filename: "provider.strata",
    language: "toml",
    code: `[provider]\nname = "local"\nversion = "1.0"\n\n[resources.file]\ncreate = "create_file"\nread = "read_file"\nupdate = "update_file"\ndelete = "delete_file"`,
  },
  {
    number: "03",
    icon: "play",
    title: "An engine that brings it together",
    description:
      "Strata evaluates configuration and coordinates provider operations, giving each run a clear path from declared resources to applied changes.",
    tags: ["Execution", "Planning", "Lifecycle"],
    filename: "run.sh",
    language: "bash",
    code: `$ strata plan\n\nPlan: 1 to add, 0 to change, 0 to destroy.\n\n$ strata apply\n\nCreating local_file.script...\nApply complete! 1 resource added.`,
  },
];
