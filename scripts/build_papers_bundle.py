#!/usr/bin/env python3

from __future__ import annotations

import argparse
import json
from json import JSONDecodeError
from pathlib import Path


KNOWN_CCF_FIELDS = [
    "计算机体系结构/并行与分布计算/存储系统",
    "计算机网络",
    "网络与信息安全",
    "软件工程/系统软件/程序设计语言",
    "数据库/数据挖掘/内容检索",
    "计算机科学理论",
    "计算机图形学与多媒体",
    "人工智能",
    "人机交互与普适计算",
    "交叉/综合/新兴",
]

DIRECTIONS_FILE = Path(__file__).resolve().parents[1] / "research-directions.json"
MAX_BRANCHES = 6

KNOWN_NCS_CATEGORIES = [
    "NCS",
    "NCS_SUB",
]

KNOWN_SCI_ZONES = [
    "SCI1",
    "SCI2",
    "SCI3",
    "SCI4",
]

RANK_FIELDS = ("caai", "cie", "cieEdition", "issn", "casZone", "casCategory",
               "xrZone", "xrCategory", "jcrQuartiles")


def ranking_presets(papers: list[dict]) -> list[dict]:
    """Offer only observed venue/ISSN combinations, keeping renamed journals distinct."""
    presets = {}
    for paper in papers:
        if not (paper.get("issn") or paper.get("caai", "N") != "N" or paper.get("cie", "N") != "N"):
            continue
        key = (paper["type"], paper.get("issn") or paper["venue"])
        if key not in presets:
            presets[key] = {k: paper[k] for k in RANK_FIELDS if k in paper}
            presets[key].update(type=paper["type"], venue=paper["venue"])
    return sorted(presets.values(), key=lambda item: item["venue"].casefold())


def validate_rankings(paper: dict, file_name: str) -> None:
    for name in ("caai", "cie"):
        if paper.get(name, "N") not in ("N", "T1", "T2", "T3"):
            raise ValueError(f"{file_name} 的 {name} 等级无效")
    for name in ("casZone", "xrZone"):
        if paper.get(name, "NONE") not in ("NONE", "1区", "2区", "3区", "4区"):
            raise ValueError(f"{file_name} 的 {name} 分区无效")
    edition = paper.get("cieEdition")
    if edition and (edition not in ("2022", "2026", "2022/2026") or paper.get("cie", "N") == "N"):
        raise ValueError(f"{file_name} 的 CIE 版本与等级不匹配")
    quartiles = paper.get("jcrQuartiles", {})
    if not isinstance(quartiles, dict) or any(
        not category.strip() or grade not in ("Q1", "Q2", "Q3", "Q4", "N/A")
        for category, grade in quartiles.items()
    ):
        raise ValueError(f"{file_name} 的 JCR 学科或分区无效")
    if paper["type"] == "conference" and (
        paper.get("cie", "N") != "N" or quartiles or paper.get("issn")
        or paper.get("casZone", "NONE") != "NONE" or paper.get("xrZone", "NONE") != "NONE"
        or paper.get("casCategory") or paper.get("xrCategory")
    ):
        raise ValueError(f"{file_name} 为会议论文，不能填写期刊专属分级")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Merge datas/*.json into a single bundle for the static page.",
    )
    parser.add_argument(
        "--datas-dir",
        default="datas",
        help="Directory containing per-paper JSON files.",
    )
    parser.add_argument(
        "--js-output",
        default="papers-data.js",
        help="Output path for browser-readable JS bundle.",
    )
    return parser.parse_args()


def build_direction_tree(nodes: list, directions: set[str]) -> list:
    """Validate the full taxonomy, then omit branches with no published papers."""
    seen = set()
    leaves = set()

    def visit(children: list, path: str) -> list:
        if not isinstance(children, list) or not 1 <= len(children) <= MAX_BRANCHES:
            raise ValueError(f"{path} 必须包含 1 到 {MAX_BRANCHES} 个子节点")

        result = []
        for node in children:
            label = node.get("label") if isinstance(node, dict) else node
            if not isinstance(label, str) or not label.strip() or label != label.strip():
                raise ValueError(f"{path} 包含无效的节点名称：{label!r}")

            # Both group names and leaf tags are filter keys on the homepage.
            if label == "ALL" or label in seen:
                raise ValueError(f"{path} 包含重复或保留的研究方向：{label}")
            seen.add(label)
            if isinstance(node, dict):
                branch = visit(node.get("children"), f"{path} / {label}")
                if branch:
                    result.append({"label": label, "children": branch})
            else:
                leaves.add(label)
                if label in directions:
                    result.append(label)
        return result

    tree = visit(nodes, DIRECTIONS_FILE.name)
    missing = directions - leaves
    if missing:
        raise ValueError(f"研究方向必须使用 {DIRECTIONS_FILE.name} 中的末级标签：{'、'.join(sorted(missing))}")
    return tree


def build_bundle(datas_dir: Path, direction_tree: list | None = None) -> dict:
    paper_paths = sorted(datas_dir.glob("*.json"), key=lambda path: path.name.casefold())
    papers = []
    research_directions = set()

    if not paper_paths:
        raise FileNotFoundError(f"No JSON files found in: {datas_dir}")

    for paper_path in paper_paths:
        try:
            paper = json.loads(paper_path.read_text(encoding="utf-8"))
        except JSONDecodeError as error:
            raise ValueError(f"Invalid JSON in {paper_path.name}: {error}") from error

        validate_paper(paper, paper_path.name)
        papers.append(paper)

        directions_source = paper.get("researchDirections", paper.get("researchDirection"))
        research_directions.update(flatten_to_strings(directions_source))

    if direction_tree is None:
        direction_tree = json.loads(DIRECTIONS_FILE.read_text(encoding="utf-8"))

    return {
        "papers": papers,
        "ccfFields": KNOWN_CCF_FIELDS,
        "directionTree": build_direction_tree(direction_tree, research_directions),
        "ncsCategories": KNOWN_NCS_CATEGORIES,
        "sciZones": KNOWN_SCI_ZONES,
    }


def validate_paper(paper: dict, file_name: str) -> None:
    required_fields = ("id", "type", "ncsCategory", "sciZone")

    for field_name in required_fields:
        if field_name not in paper:
            raise ValueError(f"{file_name} is missing required field: {field_name}")

    validate_rankings(paper, file_name)
    fields = paper.get("fields", [])
    if not isinstance(fields, list):
        raise ValueError(f"{file_name} 的 fields 必须是研究领域数组")
    for field in fields:
        if field not in KNOWN_CCF_FIELDS:
            raise ValueError(
                f"{file_name} 的研究领域 {field!r} 不在 CCF 十个领域中。"
                "请使用 CCF 领域全称，细分方向请填入 researchDirections。"
            )

    ncs_category = str(paper["ncsCategory"]).strip()
    sci_zone = str(paper["sciZone"]).strip()

    if ncs_category not in set(KNOWN_NCS_CATEGORIES + ["NONE"]):
        raise ValueError(
            f"{file_name} has invalid ncsCategory: {paper['ncsCategory']!r}. "
            f"Expected one of: {KNOWN_NCS_CATEGORIES + ['NONE']}"
        )

    if sci_zone not in set(KNOWN_SCI_ZONES + ["NONE"]):
        raise ValueError(
            f"{file_name} has invalid sciZone: {paper['sciZone']!r}. "
            f"Expected one of: {KNOWN_SCI_ZONES + ['NONE']}"
        )

    paper_type = str(paper["type"]).strip()

    if paper_type == "conference" and (ncs_category != "NONE" or sci_zone != "NONE"):
        raise ValueError(
            f"{file_name} is a conference paper and must use ncsCategory='NONE' and sciZone='NONE'"
        )


def flatten_to_strings(value) -> list[str]:
    items = []

    def visit(node) -> None:
        if node is None:
            return
        if isinstance(node, list):
            for child in node:
                visit(child)
            return

        text = str(node).strip()
        if text:
            items.append(text)

    visit(value)

    unique_items = []
    seen = set()
    for item in items:
        if item in seen:
            continue
        seen.add(item)
        unique_items.append(item)

    return unique_items


def write_outputs(bundle: dict, js_output: Path) -> None:
    bundle_body = json.dumps(bundle, ensure_ascii=False, indent=2)
    js_output.write_text(f"window.LAB_PAPERS_BUNDLE = {bundle_body};\n", encoding="utf-8")


def main() -> None:
    args = parse_args()
    datas_dir = Path(args.datas_dir).resolve()
    js_output = Path(args.js_output).resolve()

    direction_tree = json.loads(DIRECTIONS_FILE.read_text(encoding="utf-8"))
    bundle = build_bundle(datas_dir, direction_tree)
    write_outputs(bundle, js_output)

    # The entry form also needs topics for which no paper has been published yet.
    if js_output == DIRECTIONS_FILE.with_name("papers-data.js"):
        catalog = {
            "ccfFields": KNOWN_CCF_FIELDS,
            "directionTree": direction_tree,
            "rankingPresets": ranking_presets(bundle["papers"]),
        }
        js_output.with_name("data.js").write_text(
            f"window.LAB_PAPERS_DATA = {json.dumps(catalog, ensure_ascii=False, indent=2)};\n",
            encoding="utf-8",
        )

    print(f"Merged {len(bundle['papers'])} papers")
    print(f"JS:   {js_output}")


if __name__ == "__main__":
    main()
