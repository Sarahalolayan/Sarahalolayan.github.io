"""Switch the site from sarahalolayan.github.io to a custom domain.

Usage (from the repo root):
    python -X utf8 _src/set_domain.py example.sa            # dry run: shows what changes
    python -X utf8 _src/set_domain.py example.sa --apply    # writes the changes + CNAME file

The site is served on the bare domain (https://example.sa/); www redirects to it.
"""
import pathlib
import re
import sys

OLD = "sarahalolayan.github.io"
ROOT = pathlib.Path(__file__).resolve().parent.parent
EXTS = {".html", ".xml", ".txt", ".js", ".gs", ".md", ".py", ".json"}
SKIP = {"set_domain.py"}

def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    apply = "--apply" in sys.argv
    if len(args) != 1:
        sys.exit(__doc__)
    domain = args[0].lower().strip().removeprefix("https://").removeprefix("http://").strip("/")
    domain = domain.removeprefix("www.")
    if not re.fullmatch(r"[a-z0-9-]+(\.[a-z0-9-]+)+", domain):
        sys.exit(f"Not a valid domain: {domain}")

    total = 0
    for f in sorted(ROOT.rglob("*")):
        if ".git" in f.parts or f.suffix not in EXTS or f.name in SKIP or not f.is_file():
            continue
        s = f.read_text(encoding="utf-8")
        n = s.count(OLD)
        if not n:
            continue
        total += n
        print(f"{n:3}  {f.relative_to(ROOT)}")
        if apply:
            f.write_text(s.replace(OLD, domain), encoding="utf-8")

    if apply:
        (ROOT / "CNAME").write_text(domain + "\n", encoding="utf-8")
        print(f"\nReplaced {total} links and wrote CNAME -> {domain}")
    else:
        print(f"\nDry run: {total} links would change. Add --apply to write.")

if __name__ == "__main__":
    main()
