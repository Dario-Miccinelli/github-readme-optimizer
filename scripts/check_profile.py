"""Check a profile draft and optionally archive or compare the files. Offline."""
import argparse
import re
import sys
import zipfile
from html.parser import HTMLParser
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree


class Images(HTMLParser):
    def __init__(self):
        super().__init__()
        self.sources = []

    def handle_starttag(self, tag, attrs):
        if tag == "img":
            fields = dict(attrs)
            if fields.get("alt") is None:
                raise ValueError("An img tag needs alt text or an empty alt attribute")
            self.sources.append(fields.get("src") or "")


def local_file(root, name):
    parts = PurePosixPath(name).parts
    if not parts or ".." in parts or name.startswith("/") or "\\" in name or ":" in name:
        raise ValueError("Use a relative path inside the draft")
    path = root
    for part in parts:
        if part not in {p.name for p in path.iterdir()}:
            raise ValueError(f"Missing file or incorrect case: {name}")
        path = path / part
        if path.is_symlink() or not path.resolve().is_relative_to(root):
            raise ValueError("Linked paths outside the draft are unsupported")
    if not path.is_file():
        raise ValueError(f"Expected a file: {name}")
    return path


def collect(folder, notices=()):
    root = Path(folder).resolve()
    data = {"README.md": local_file(root, "README.md").read_bytes()}
    text = data["README.md"].decode("utf-8-sig")
    text = re.sub(r"(?ms)^ {0,3}(\x60{3,}|~{3,})[^\n]*\n.*?^ {0,3}\1[ \t]*\r?$", "", text)
    text = re.sub(r"<!--.*?-->", "", text, flags=re.S)
    images = Images()
    images.feed(text)
    images.close()
    images.sources.extend(re.findall(r"!\[[^\]]*\]\(\s*<?([^<>\s)]+)>?(?:\s+\"[^\"]*\")?\s*\)", text))
    external = 0
    for src in images.sources:
        url = urlsplit(src)
        if url.scheme in ("https", "http") and url.hostname:
            if url.username is not None or url.password is not None:
                raise ValueError("Remove embedded credentials")
            external += 1
            continue
        if url.scheme or url.netloc:
            raise ValueError("Unsupported image location")
        path = local_file(root, unquote(url.path))
        if path.suffix.lower() not in {".gif", ".png", ".jpg", ".jpeg", ".svg", ".webp"}:
            raise ValueError("Expected a supported image extension")
        raw = path.read_bytes()
        if not raw:
            raise ValueError("Empty image")
        if path.suffix.lower() == ".svg":
            doc = ElementTree.fromstring(raw)
            if doc.tag.split("}")[-1] != "svg":
                raise ValueError("Expected an SVG document")
        data[path.relative_to(root).as_posix()] = raw
    for notice in notices:
        path = local_file(root, notice)
        if not re.search(r"license|licence|notice|copyright|attribution", path.name, re.I):
            raise ValueError("Expected a license or notice filename")
        data[path.relative_to(root).as_posix()] = path.read_bytes()
    return data, external


def archive(data, target):
    with zipfile.ZipFile(target, "x", zipfile.ZIP_DEFLATED) as z:
        for name, blob in data.items():
            z.writestr(name, blob)


def compare(data, target):
    with zipfile.ZipFile(target) as z:
        if sorted(z.namelist()) != sorted(data):
            raise ValueError("File list differs from the preview")
        for name, contents in data.items():
            if z.getinfo(name).file_size != len(contents) or z.read(name) != contents:
                raise ValueError(f"Changed since preview: {name}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    parser.add_argument("--notice", action="append", default=[], help="Relative license or notice file, repeatable")
    actions = parser.add_mutually_exclusive_group()
    actions.add_argument("--zip", type=Path)
    actions.add_argument("--compare", type=Path)
    args = parser.parse_args()
    try:
        data, external = collect(args.folder, args.notice)
        if args.zip:
            archive(data, args.zip)
        if args.compare:
            compare(data, args.compare)
        print(f"OK: {len(data)} local files. External images not checked: {external}")
        return 0
    except (ValueError, OSError, ElementTree.ParseError, zipfile.BadZipFile) as exc:
        print(f"Check failed: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
