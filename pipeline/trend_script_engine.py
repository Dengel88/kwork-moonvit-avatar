"""
Moonvit AI Avatar — Trend Script & Lip-Sync Production Engine
Генератор сценариев трендовых вертикальных роликов (9:16), субтитров .srt
и промптов для видеогенерации с сохранением консистентности персонажа (Character Lock).

Запуск:
    python trend_script_engine.py --sku sleep --hook "POV: 2 часа ночи" --export ./output
    python trend_script_engine.py --list-skus
"""

from __future__ import annotations

import argparse
import json
import os
from dataclasses import dataclass, asdict
from pathlib import Path
from typing import List, Optional

try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass


@dataclass
class MoonvitSKU:
    code: str
    name: str
    actives: str
    flavors: List[str]
    target_pain: str
    key_benefit: str
    visual_accent: str


MOONVIT_CATALOG = {
    "sleep": MoonvitSKU(
        code="sleep",
        name="Moonvit Мармелад для сна (5-HTP)",
        actives="5-HTP, L-теанин, глицин",
        flavors=["Манго-кокос", "Черника"],
        target_pain="Мозг не выключается в 2 часа ночи, тяжёлое утро и думскроллинг",
        key_benefit="Мягкое расслабление вечером и глубокий сон без утренней разбитости",
        visual_accent="Вечерний лавандовый свет, уютная спальня, янтарная мармеладка крупным планом",
    ),
    "collagen": MoonvitSKU(
        code="collagen",
        name="Moonvit Коллаген + Биотин",
        actives="Морской коллаген, биотин, витамины B3 и B6",
        flavors=["Манго-маракуйя", "Клубника", "Персик-личи"],
        target_pain="Неприятный вкус порошкового коллагена и огромные капсулы, которые забываешь пить",
        key_benefit="Бьюти-ритуал как вкусный десерт за 5 секунд утром — для кожи, волос и ногтей",
        visual_accent="Утренний солнечный свет, эстетичное зеркало, текстура мармелада ASMR",
    ),
    "creatine": MoonvitSKU(
        code="creatine",
        name="Moonvit Жевательный креатин",
        actives="Креатин моногидрат в формате жевательного мармелада",
        flavors=["Лимон-юдзу", "Киви-ананас", "Апельсин"],
        target_pain="Надоело таскать шейкер, мыть его и давиться меловым порошком перед тренировкой",
        key_benefit="Точная дозировка в кармане — съел по дороге в зал, энергия и восстановление",
        visual_accent="Динамичный спорт-свет, фитнес-сумка, сочная цитрусовая пастилка",
    ),
    "magnesium": MoonvitSKU(
        code="magnesium",
        name="Moonvit Магний B6 + PQQ (Антистресс и мозг)",
        actives="Магний, витамин B6, PQQ, L-теанин",
        flavors=["Ягодный микс", "Тропический"],
        target_pain="Дедлайны, выгорание, дёргается глаз и фокус рассыпается к обеду",
        key_benefit="Ровная нервная система и чистый фокус без лишнего кофеина",
        visual_accent="Эстетичный рабочий стол с ноутбуком, спокойный уверенный взгляд в камеру",
    ),
}

CHARACTER_LOCK_PROMPT = (
    "Consistent brand ambassador woman, 27yo, warm light-brown wavy shoulder-length hair, "
    "expressive hazel-green eyes, natural skin micro-texture, subtle freckles, clean-girl makeup, "
    "minimalist lavender-grey knit top, shot on 35mm/85mm cinema lens, natural film grain, "
    "authentic UGC/editorial lighting, NO plastic AI gloss"
)


def build_offline_script(sku: MoonvitSKU, custom_hook: Optional[str] = None) -> dict:
    """Генерирует структурированный продакшн-пакет без внешнего API (детерминированный шаблон)."""
    hook_text = custom_hook or f"Если ты всё ещё глотаешь огромные таблетки — остановись на 3 секунды."
    flavor = sku.flavors[0]

    beats = [
        {
            "beat": 1,
            "name": "Retention Hook (0–3s)",
            "start_sec": 0.0,
            "end_sec": 3.0,
            "voiceover": hook_text,
            "emotion": "лёгкое удивление + живой зрительный контакт",
            "camera": "Средне-крупный план (9:16), лёгкий естественный наклон к камере, быстрый зум 100% -> 108%",
            "video_prompt": f"{CHARACTER_LOCK_PROMPT}, speaking directly to smartphone camera with lively hand gesture, {sku.visual_accent}, 9:16 vertical",
        },
        {
            "beat": 2,
            "name": "Боль аудитории (3–9s)",
            "start_sec": 3.0,
            "end_sec": 9.0,
            "voiceover": f"Знакомо? {sku.target_pain}. И каждый раз банка витаминов просто пылится на полке.",
            "emotion": "ироничное понимание, лёгкая улыбка",
            "camera": "Динамичная склейка с лёгким смещением ракурса (jump-cut), естественное моргание и мимика",
            "video_prompt": f"{CHARACTER_LOCK_PROMPT}, relatable everyday expression, soft natural daylight with lavender accent, 9:16 vertical",
        },
        {
            "beat": 3,
            "name": "Ввод продукта Moonvit (9–17s)",
            "start_sec": 9.0,
            "end_sec": 17.0,
            "voiceover": (
                f"Я перешла на {sku.name} со вкусом «{flavor}». "
                f"Внутри рабочая связка: {sku.actives} — но ощущается как вкусный мармелад."
            ),
            "emotion": "искреннее удовольствие, уверенность",
            "camera": "Переход на макро-план матовой фиолетовой баночки moonvit -> аватар пробует мармеладку",
            "video_prompt": f"Macro close-up of matte deep-violet jar labeled 'moonvit' and translucent gummy vitamin ({flavor}), then cut back to {CHARACTER_LOCK_PROMPT} smiling",
        },
        {
            "beat": 4,
            "name": "Результат + CTA (17–23s)",
            "start_sec": 17.0,
            "end_sec": 23.0,
            "voiceover": (
                f"Результат — {sku.key_benefit.lower()}. "
                "Артикул Moonvit на Wildberries и Ozon оставила в описании — сохрани, чтобы не потерять."
            ),
            "emotion": "тёплая дружелюбная улыбка, лёгкий кивок вниз к описанию",
            "camera": "Стабильный портретный план + фирменная плашка Moonvit с артикулом",
            "video_prompt": f"{CHARACTER_LOCK_PROMPT}, holding matte violet moonvit jar, pointing subtly down to caption, warm cinematic finish",
        },
    ]

    return {
        "brand": "Moonvit",
        "format": "9:16 Vertical (Shorts / VK Клипы / TikTok)",
        "duration_sec": 23.0,
        "sku": asdict(sku),
        "character_lock": CHARACTER_LOCK_PROMPT,
        "audio_spec": {
            "voice_style": "Живой женский голос 25-28 лет, разговорная интонация без дикторского пафоса",
            "target_lufs": -14.0,
            "lip_sync_engine": "Character Lock + Lip-Sync pipeline (Higgsfield / Freefield L40S)",
        },
        "beats": beats,
    }


def format_srt_timestamp(seconds: float) -> str:
    ms = int(round((seconds - int(seconds)) * 1000))
    total_sec = int(seconds)
    h = total_sec // 3600
    m = (total_sec % 3600) // 60
    s = total_sec % 60
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def build_srt(script: dict) -> str:
    lines: List[str] = []
    for idx, beat in enumerate(script["beats"], start=1):
        start = format_srt_timestamp(beat["start_sec"])
        end = format_srt_timestamp(beat["end_sec"])
        lines.append(f"{idx}\n{start} --> {end}\n{beat['voiceover']}\n")
    return "\n".join(lines)


def generate_with_llm(sku: MoonvitSKU, custom_hook: Optional[str]) -> Optional[dict]:
    api_key = os.getenv("LLM_API_KEY")
    if not api_key or api_key == "your_api_key_here":
        return None
    try:
        from openai import OpenAI
    except ImportError:
        return None

    client = OpenAI(
        api_key=api_key,
        base_url=os.getenv("LLM_BASE_URL", "https://api.openai.com/v1"),
    )
    model = os.getenv("LLM_MODEL", "gpt-4o-mini")
    prompt = (
        f"Напиши сценарий короткого трендового вертикального видео (20-25 сек) для бренда жевательных витаминов Moonvit. "
        f"Продукт: {sku.name} ({sku.actives}, вкусы: {', '.join(sku.flavors)}). "
        f"Боль: {sku.target_pain}. Выгода: {sku.key_benefit}. "
        f"Хук: {custom_hook or 'придумай сильный трендовый хук на 0-3 секунду'}. "
        "Верни строго JSON с полем beats: список из 4 объектов {beat, name, start_sec, end_sec, voiceover, emotion, camera, video_prompt}."
    )
    resp = client.chat.completions.create(
        model=model,
        messages=[
            {"role": "system", "content": "Ты креативный режиссёр коротких вертикальных видео для e-com бренда БАДов."},
            {"role": "user", "content": prompt},
        ],
        response_format={"type": "json_object"},
        temperature=0.8,
    )
    data = json.loads(resp.choices[0].message.content)
    base = build_offline_script(sku, custom_hook)
    if isinstance(data.get("beats"), list) and len(data["beats"]) >= 3:
        base["beats"] = data["beats"]
    return base


def main() -> None:
    parser = argparse.ArgumentParser(description="Moonvit AI Avatar Trend Script Engine")
    parser.add_argument("--sku", choices=list(MOONVIT_CATALOG.keys()), default="sleep", help="Линейка Moonvit")
    parser.add_argument("--hook", type=str, default=None, help="Свой трендовый хук на 0-3 секунду")
    parser.add_argument("--export", type=str, default=None, help="Папка для сохранения JSON + SRT")
    parser.add_argument("--list-skus", action="store_true", help="Показать доступные линейки Moonvit")
    args = parser.parse_args()

    if args.list_skus:
        for code, item in MOONVIT_CATALOG.items():
            print(f"- {code}: {item.name} ({', '.join(item.flavors)})")
        return

    sku = MOONVIT_CATALOG[args.sku]
    script = generate_with_llm(sku, args.hook) or build_offline_script(sku, args.hook)
    srt_text = build_srt(script)

    if args.export:
        out_dir = Path(args.export)
        out_dir.mkdir(parents=True, exist_ok=True)
        json_path = out_dir / f"moonvit_{sku.code}_script.json"
        srt_path = out_dir / f"moonvit_{sku.code}_subtitles.srt"
        json_path.write_text(json.dumps(script, ensure_ascii=False, indent=2), encoding="utf-8")
        srt_path.write_text(srt_text, encoding="utf-8")
        print(f"Saved: {json_path}")
        print(f"Saved: {srt_path}")
    else:
        print(json.dumps(script, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
