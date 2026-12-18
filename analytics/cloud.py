"""Optional Workers deployment and resumable private D1 export."""
import argparse
import json
import os
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
CACHE = Path.home() / "Library" / "Caches" / "qsi-lab-visits"
WRANGLER = "wrangler@4.176.0"


def run(*args, capture=False, output_path=None):
    env = dict(os.environ, WRANGLER_SEND_METRICS="false", WRANGLER_HIDE_BANNER="true")
    if output_path:
        env["WRANGLER_OUTPUT_FILE_PATH"] = str(output_path)
    if shutil.which("wrangler"):
        cmd = ["wrangler"]
    elif shutil.which("npx"):
        cmd = ["npx", "--yes", WRANGLER]
    elif (CACHE / "node").is_file() and (CACHE / "node_modules/.bin/wrangler").exists():
        env["PATH"] = str(CACHE) + os.pathsep + env["PATH"]
        cmd = [str(CACHE / "node"), str(CACHE / "node_modules/.bin/wrangler")]
    else:
        raise SystemExit("请先安装 Node.js 22 或更高版本（含 npx）。")
    return subprocess.run([*cmd, *args], cwd=HERE, env=env, check=True, text=True,
                          stdout=subprocess.PIPE if capture else None).stdout


def deploy():
    run("login")
    # Wrangler provisions the bound database on the first deployment.
    with tempfile.TemporaryDirectory() as folder:
        report = Path(folder) / "deploy.json"
        run("deploy", output_path=report)
        output = report.read_text() if report.exists() else ""
    run("d1", "execute", "DB", "--remote", "--file", "schema.sql", "--yes")
    address = re.search(r"https://qsi-lab-visits\.[a-z0-9-]+\.workers\.dev\b", output)
    if not address:
        raise SystemExit("请将 Worker 的 HTTPS 地址加上 /_visits 写入 track.js 的 endpoint。")
    tracker = HERE / "track.js"
    url = address.group() + "/_visits"
    text = re.sub(r'const endpoint = "[^"]*";', f'const endpoint = "{url}";', tracker.read_text(), count=1)
    tracker.write_text(text)
    print("接收端已配置。发布网站文件后开始统计。")


def export(local):
    folder = HERE / "raw" / ("preview" if local else "online")
    folder.mkdir(mode=0o700, parents=True, exist_ok=True)
    cursor = max((int(p.stem.split("-")[-1]) for p in folder.glob("visits-*-*.jsonl")), default=0)
    while True:
        sql = f"SELECT id, record FROM visits WHERE id > {cursor} ORDER BY id LIMIT 500"
        data = run("d1", "execute", "DB", "--local" if local else "--remote",
                   "--command", sql, "--json", capture=True)
        rows = json.loads(data)[0]["results"]
        if not rows:
            break
        cursor = rows[-1]["id"]
        path = folder / f"visits-{rows[0]['id']:010d}-{cursor:010d}.jsonl"
        temp = path.with_suffix(".tmp")
        with temp.open("w", encoding="utf-8") as f:
            for row in rows:
                record = {"id": row["id"], **json.loads(row["record"])}
                f.write(json.dumps(record, ensure_ascii=False) + "\n")
        temp.replace(path)
        if len(rows) < 500:
            break
    print(f"已同步至编号 {cursor}，保存在 {folder}")


if __name__ == "__main__":
    os.umask(0o077)
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["deploy", "export"])
    parser.add_argument("--local", action="store_true", help="仅导出 Wrangler 本地测试库")
    args = parser.parse_args()
    if args.action == "deploy":
        if args.local:
            parser.error("--local only applies to export")
        deploy()
    else:
        export(args.local)
