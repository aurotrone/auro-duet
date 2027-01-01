import { describe, expect, test } from "bun:test";
import { testDatabaseUrlFrom } from "./database";

describe("TEST_DATABASE_URL", () => {
  test("requires an explicit test database URL", () => {
    expect(() => testDatabaseUrlFrom({})).toThrow(/TEST_DATABASE_URL/);
  });

  test("refuses the live development database even when DATABASE_URL names it", () => {
    expect(() =>
      testDatabaseUrlFrom({
        TEST_DATABASE_URL: "postgres://aurobot:aurobot@localhost:5432/aurobot",
        DATABASE_URL: "postgres://aurobot:aurobot@localhost:5432/aurobot_test",
      }),
    ).toThrow(/live aurobot database/);
  });

  test("does not read DATABASE_URL as a fallback", () => {
    expect(() =>
      testDatabaseUrlFrom({
        DATABASE_URL: "postgres://aurobot:aurobot@localhost:5432/aurobot_test",
      }),
    ).toThrow(/TEST_DATABASE_URL/);
  });

  test("accepts a dedicated test database", () => {
    expect(
      testDatabaseUrlFrom({
        TEST_DATABASE_URL:
          "postgres://aurobot:aurobot@localhost:5432/aurobot_test",
      }),
    ).toBe("postgres://aurobot:aurobot@localhost:5432/aurobot_test");
  });
});
