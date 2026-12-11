/* ======================================================================== *
 * Copyright 2026 HCL America Inc.                                          *
 * Licensed under the Apache License, Version 2.0 (the "License");          *
 * you may not use this file except in compliance with the License.         *
 * You may obtain a copy of the License at                                  *
 *                                                                          *
 * http://www.apache.org/licenses/LICENSE-2.0                               *
 *                                                                          *
 * Unless required by applicable law or agreed to in writing, software      *
 * distributed under the License is distributed on an "AS IS" BASIS,        *
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. *
 * See the License for the specific language governing permissions and      *
 * limitations under the License.                                           *
 * ======================================================================== */

const { spawnSync } = require("node:child_process");
const path = require("node:path");

const SCRIPT = path.join(__dirname, "../../../scripts/release-guard.cjs");
const { validateRelease, validateBranch } = require(SCRIPT);

test.each([
    ["0.1.0-alpha.1", "alpha", true],
    ["1.0.0", "latest", true],
    ["0.1.0-alpha.1", "latest", false], // prerelease must never take latest
    ["1.0.0", "alpha", false], // stable must take latest
    ["v1.0.0", "latest", false], // no leading v
    ["01.0.0", "latest", false], // no leading zeros
    ["0.1.0-alpha.1", "1.2.3", false], // a tag that looks like a version is rejected by npm
    ["0.1.0-alpha.1", "", false],
])("validateRelease(%s, %s) ok=%s", (version, distTag, ok) => {
    expect(validateRelease(version, distTag).ok).toBe(ok);
});

test("rejection carries a reason", () => {
    expect(validateRelease("0.1.0-alpha.1", "latest").reason).toMatch(/prerelease/i);
});

test.each([
    ["0.1.0-alpha.1", "release/0.1.0", true],
    ["0.1.0", "release/0.1.0", true],
    ["0.1.0+build.5", "release/0.1.0", true],
    ["0.1.0-alpha.1", "main", false], // main never publishes
    ["0.1.0-alpha.1", "release/0.2.0", false], // another release line
    ["0.1.0-alpha.1", "release/0.1", false], // not X.Y.Z
    ["0.1.0-alpha.1", "release/0.1.0/x", false], // nested branch
    ["0.1.0-alpha.1", "release/0.1.0-alpha.1", false], // one branch per line, not per version
    ["0.1.0-alpha.1", "", false],
    ["0.1.0-alpha.1", undefined, false],
    ["v0.1.0", "release/0.1.0", false], // invalid version
])("validateBranch(%s, %s) ok=%s", (version, branch, ok) => {
    expect(validateBranch(version, branch).ok).toBe(ok);
});

test("branch rejection names the branch it expected", () => {
    expect(validateBranch("0.1.0-alpha.1", "main").reason).toContain("release/0.1.0");
});

// The workflow calls the script as: release-guard.cjs <version> <dist-tag> <branch>.
describe("CLI", () => {
    const run = (...args) => spawnSync(process.execPath, [SCRIPT, ...args], { encoding: "utf8" });

    test("exits 0 for a matching version, dist-tag and branch", () => {
        expect(run("0.1.0-alpha.1", "alpha", "release/0.1.0").status).toBe(0);
    });

    test.each([
        [["0.1.0-alpha.1", "alpha", "main"], /release\/0\.1\.0/],
        [["0.1.0-alpha.1", "alpha"], /branch is empty/i],
        [["0.1.0-alpha.1", "latest", "release/0.1.0"], /prerelease/i],
    ])("exits 1 for %j", (args, message) => {
        const result = run(...args);
        expect(result.status).toBe(1);
        expect(result.stderr).toMatch(message);
    });
});
