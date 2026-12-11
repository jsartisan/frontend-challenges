Package managers, update banners and "you need a newer app" checks all have to answer one question: is version A older or newer than version B? Comparing the strings directly gets it wrong, because `"1.10.0" < "1.9.0"` is `true` as text. Splitting on dots and comparing numbers is closer, but real version strings also carry pre-release tags like `-beta.2` and build info like `+sha.5f1c`.

Write `compareVersions(a, b)`. It returns `-1` if `a` comes before `b`, `1` if `a` comes after `b`, and `0` if they are the same version. Because of that, you can pass it straight to `Array.prototype.sort`.

```ts
compareVersions("1.10.0", "1.9.0"); // 1, 10 > 9 as numbers
compareVersions("2.1", "2.1.0"); // 0, a missing segment counts as 0
compareVersions("v3.0.0", "3.0.0"); // 0, a leading "v" is allowed
compareVersions("4.0.0-rc.1", "4.0.0"); // -1, a pre-release comes before its release
compareVersions("4.0.0-beta.2", "4.0.0-beta.10"); // -1
compareVersions("1.0.0+build.7", "1.0.0"); // 0, build info is ignored

["1.2.0", "1.0.0", "1.0.0-alpha", "0.9.12"].sort(compareVersions);
// ["0.9.12", "1.0.0-alpha", "1.0.0", "1.2.0"]
```

**Version format**

```
[v]<core>[-<pre-release>][+<build>]
```

- `core` is one or more numbers separated by dots, such as `1`, `1.4` or `1.4.2.7`.
- `pre-release` is one or more identifiers separated by dots. Each identifier is made of letters, digits and `-`, such as `alpha`, `rc.1` or `beta.x-2`.
- `build` is anything made of letters, digits, `.` and `-`.
- Spaces around the whole string are ignored.

**Rules**

1. Compare the core segments from left to right as numbers. The first segment that differs decides. If one version has fewer segments, its missing segments count as `0`.
2. If the cores are equal, a version without a pre-release comes after one with a pre-release (`1.0.0-rc.1` < `1.0.0`).
3. If both have a pre-release, compare the identifiers from left to right:
   - two identifiers made only of digits compare as numbers;
   - an identifier made only of digits comes before one that has letters or `-`;
   - any other two identifiers compare as text (`"alpha" < "beta"`);
   - if every identifier matches but one version has more of them, the shorter one comes first (`alpha` < `alpha.1`).
4. Build info never changes the result.
5. Throw a `TypeError` if either argument does not match the format, for example `""`, `"1..2"`, `"1.x"` or `"1.0.0-"`.
