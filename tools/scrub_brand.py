#!/usr/bin/env python3
"""Zekun 小程序示例集：品牌与内网信息脱敏。

规则：
  1. 内网域名 / IP      -> 公开占位地址（保持 URL 结构，示例仍具可读性）
  2. 品牌标识符         -> zekun
  3. 品牌文案           -> Zekun

只处理文本类文件，跳过二进制（png/jpg/gif/ttf）。
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "zekun"
TEXT_SUFFIXES = {".js", ".json", ".maml", ".mass", ".sjs", ".md", ".sk"}

# (正则, 替换)  —— 顺序重要：先处理具体 URL，再处理通用标识符
RULES = [
    # ---- 内网域名 ----
    (r"http://his\.macle\.inhuawei\.com[^\s'\"]*", "http://files.example.com/sample.zip"),
    (r"http://macle\.gts\.huawei\.com/openplatform/macledocs/img/logo\.png",
     "https://picsum.photos/64/64"),
    (r"http://macle\.gts\.huawei\.com/videos/([A-Za-z0-9_\-]+\.(?:txt|mp4|ttf))",
     r"https://assets.example.com/media/\1"),
    (r"http://hwa\.his\.huawei\.com[^\s'\"]*", "https://example.com/demo"),
    (r"http://repo\.macle\.inhuawei\.com[^\s'\"]*", "https://repo.example.com"),

    # ---- 内网 IP ----
    (r"http://10\.244\.226\.101[:/][^\s'\"]*", "https://assets.example.com/media"),
    (r"http://10\.244\.226\.102[:/][^\s'\"]*", "https://assets.example.com/upload"),
    (r"http://10\.29\.183\.231[^\s'\"]*", "https://assets.example.com/dsl_multilanguage_french.json"),

    # ---- 钱包 scheme ----
    (r"wallet://com\.macle\.wallet", "wallet://com.zekun.wallet"),

    # ---- 品牌文案（含中英文）----
    (r"Macle develops its own", "Zekun develops its own"),
    (r"Macle开发了自己的", "Zekun开发了自己的"),
    (r"this&nbsp;is Macle", "this&nbsp;is Zekun"),
    (r"代号:macle", "代号:zekun"),

    # ---- 标识符（含路径、类名、方法名）----
    (r"macle-i18n", "zekun-i18n"),
    (r"macle-sub-i18n", "zekun-sub-i18n"),
    (r"proxyMacleApi", "proxyZekunApi"),
    (r"unproxyMacleApi", "unproxyZekunApi"),
    (r"macle_demo_", "zekun_demo_"),
    (r"macle_cell", "zekun_cell"),
    (r"macle_form_item", "zekun_form_item"),
    (r"macle_title", "zekun_title"),
    (r"macle\.png", "zekun.png"),
    (r"macle_app", "zekun_app"),
    (r"代理macle的api", "代理 zekun 的 api"),
    (r"# Macle 示例小程序", "# Zekun 小程序示例集"),
    (r'"navigationBarTitleText": "Macle"', '"navigationBarTitleText": "Zekun"'),
]


def main() -> None:
    changed = 0
    for path in sorted(ROOT.rglob("*")):
        if not path.is_file() or path.suffix.lower() not in TEXT_SUFFIXES:
            continue
        try:
            original = path.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            continue

        text = original
        for pattern, repl in RULES:
            text = re.sub(pattern, repl, text)

        if text != original:
            path.write_text(text, encoding="utf-8", newline="")
            changed += 1

    print(f"已处理 {changed} 个文件")


if __name__ == "__main__":
    main()
