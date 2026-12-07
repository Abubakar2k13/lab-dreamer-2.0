#!/usr/bin/env python3
"""Print a small local readiness summary for Lab Dreamer development."""

from pathlib import Path


REQUIRED_PATHS = (
    "package.json",
    "src",
    "public",
    "supabase",
    ".env.example",
)


def main() -> int:
    root = Path(__file__).resolve().parent
    missing = [path for path in REQUIRED_PATHS if not (root / path).exists()]
    source_files = sum(1 for _ in (root / "src").rglob("*.ts")) + sum(1 for _ in (root / "src").rglob("*.tsx"))

    print("Lab Dreamer project check")
    print(f"Root: {root}")
    print(f"TypeScript source files: {source_files}")

    if missing:
        print("Missing expected paths: " + ", ".join(missing))
        return 1

    print("Required project paths: OK")
    print("Next checks: npm ci, npm run dev, npm run build")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
