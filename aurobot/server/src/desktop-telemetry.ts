/** Only the desktop shell's closed metadata may join the runtime's existing events. */
export function desktopTelemetryProperties(
  env: Record<string, string | undefined> = process.env,
): Record<string, string> {
  if (env.AUROBOT_DISTRIBUTION !== "desktop") return {};

  const properties: Record<string, string> = {
    aurobot_distribution: "desktop",
  };
  for (const [input, output, allowed] of [
    [
      "AUROBOT_PLATFORM",
      "aurobot_platform",
      ["macos", "windows", "linux", "other"],
    ],
    ["AUROBOT_ARCH", "aurobot_arch", ["aarch64", "x86_64", "other"]],
    ["AUROBOT_ENGINE", "aurobot_engine", ["docker", "podman", "none"]],
  ] as const) {
    const value = env[input];
    if (value && allowed.some((item) => item === value))
      properties[output] = value;
  }
  for (const [input, output] of [
    ["AUROBOT_VERSION", "aurobot_version"],
    ["AUROBOT_OS_VERSION", "aurobot_os_version"],
  ] as const) {
    const value = env[input];
    if (
      value &&
      value.length <= 32 &&
      value.trim() === value &&
      /^\d+(?:\.\d+){1,3}$/.test(value)
    ) {
      properties[output] = value;
    }
  }
  return properties;
}
