import { describe, expect, test } from "bun:test";
import { desktopTelemetryProperties } from "./desktop-telemetry";

describe("desktop runtime metadata", () => {
  test("leaves ordinary server deployments untagged", () => {
    expect(desktopTelemetryProperties({})).toEqual({});
    expect(
      desktopTelemetryProperties({ AUROBOT_DISTRIBUTION: "server" }),
    ).toEqual({});
  });

  test("carries only the shell's bounded metadata", () => {
    expect(
      desktopTelemetryProperties({
        AUROBOT_DISTRIBUTION: "desktop",
        AUROBOT_VERSION: "0.0.9",
        AUROBOT_PLATFORM: "macos",
        AUROBOT_ARCH: "aarch64",
        AUROBOT_OS_VERSION: "15.6.1",
        AUROBOT_ENGINE: "podman",
        OPENAI_API_KEY: "synthetic-secret",
        CPK_TELEMETRY_ID: "identity-belongs-in-the-transport",
        HOME: "/Users/private-name",
        AUROBOT_BASE_URL: "https://private.example",
      }),
    ).toEqual({
      aurobot_distribution: "desktop",
      aurobot_version: "0.0.9",
      aurobot_platform: "macos",
      aurobot_arch: "aarch64",
      aurobot_os_version: "15.6.1",
      aurobot_engine: "podman",
    });
  });

  test.each([
    "/Users/private-name",
    "private.example",
    "1.2-private-name",
    "1.2\nsecret",
    "1.2\n",
    "1.2.3.4.5",
    "1".repeat(40),
  ])("rejects arbitrary text in every metadata field: %s", (value) => {
    expect(
      desktopTelemetryProperties({
        AUROBOT_DISTRIBUTION: "desktop",
        AUROBOT_VERSION: value,
        AUROBOT_OS_VERSION: value,
        AUROBOT_PLATFORM: value,
        AUROBOT_ARCH: value,
        AUROBOT_ENGINE: value,
      }),
    ).toEqual({ aurobot_distribution: "desktop" });
  });
});
