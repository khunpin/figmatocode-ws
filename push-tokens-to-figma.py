#!/usr/bin/env python3
"""Push olive green design tokens to Figma as Variables."""

import json
import urllib.request
import urllib.error
import ssl
import os

# ── Config ────────────────────────────────────────────────────────────────────
TOKEN    = os.environ.get("FIGMA_ACCESS_TOKEN", "")
FILE_KEY = os.environ.get("FIGMA_FILE_KEY", "")

if not TOKEN or not FILE_KEY:
    # fallback: read .env manually
    env_path = os.path.join(os.path.dirname(__file__), ".env")
    with open(env_path) as f:
        for line in f:
            line = line.strip()
            if line.startswith("FIGMA_ACCESS_TOKEN="):
                TOKEN = line.split("=", 1)[1]
            elif line.startswith("FIGMA_FILE_KEY="):
                FILE_KEY = line.split("=", 1)[1]

# ── Hex → RGB (0-1) ───────────────────────────────────────────────────────────
def hex_to_rgb(h):
    h = h.lstrip("#")
    return {
        "r": round(int(h[0:2], 16) / 255, 4),
        "g": round(int(h[2:4], 16) / 255, 4),
        "b": round(int(h[4:6], 16) / 255, 4),
        "a": 1,
    }

# ── Primitive Palette ─────────────────────────────────────────────────────────
OLIVE = {
    "50":  "#f6f7ee", "100": "#eaedd4", "200": "#d3daaa",
    "300": "#b6c277", "400": "#98a84e", "500": "#7c8e34",
    "600": "#627120", "700": "#4b571a", "800": "#3c4518",
    "900": "#333b17", "950": "#1a1f0b",
}
SAND = {
    "50":  "#fafaf5", "100": "#f2f2e8", "200": "#e5e5d0",
    "300": "#d0d0b0", "400": "#b0b090", "500": "#909070",
    "600": "#707055", "700": "#585840", "800": "#404030",
    "900": "#282820", "950": "#141410",
}
FEEDBACK = {
    "success":       "#4a7c59",
    "success-light": "#e8f4ec",
    "warning":       "#a07c2a",
    "warning-light": "#fdf3dc",
    "error":         "#8f3c3c",
    "error-light":   "#fde8e8",
    "info":          "#3c6a8f",
    "info-light":    "#e8f0fd",
}
WHITE = "#ffffff"

# ── Build tempIds ─────────────────────────────────────────────────────────────
# Collections
COL_PRIM  = "tempId:col0"
MODE_PRIM = "tempId:mode0"
COL_SEM   = "tempId:col1"
MODE_SEM  = "tempId:mode1"

# Primitive variable tempIds
olive_ids = {shade: f"tempId:olive{shade}" for shade in OLIVE}
sand_ids  = {shade: f"tempId:sand{shade}"  for shade in SAND}
white_id  = "tempId:white"
feedback_ids = {name: f"tempId:fb{name.replace('-','')}" for name in FEEDBACK}

# ── Payload builder ───────────────────────────────────────────────────────────
variable_collections = [
    {
        "action": "CREATE", "id": COL_PRIM,
        "name": "🎨 Primitives",
        "initialModeId": MODE_PRIM,
    },
    {
        "action": "CREATE", "id": COL_SEM,
        "name": "🔖 Semantic",
        "initialModeId": MODE_SEM,
    },
]

variable_modes = [
    {"action": "CREATE", "id": MODE_PRIM, "name": "Default", "variableCollectionId": COL_PRIM},
    {"action": "CREATE", "id": MODE_SEM,  "name": "Default", "variableCollectionId": COL_SEM},
]

variables        = []
variable_values  = []

def add_color_var(var_id, name, collection_id, scopes=None):
    variables.append({
        "action": "CREATE",
        "id": var_id,
        "name": name,
        "variableCollectionId": collection_id,
        "resolvedType": "COLOR",
        "scopes": scopes or ["ALL_SCOPES"],
    })

def add_value(var_id, mode_id, value):
    variable_values.append({
        "variableId": var_id,
        "modeId": mode_id,
        "value": value,
    })

def add_alias(var_id, mode_id, alias_target_id):
    variable_values.append({
        "variableId": var_id,
        "modeId": mode_id,
        "value": {"type": "VARIABLE_ALIAS", "id": alias_target_id},
    })

# ── Primitives: Olive ─────────────────────────────────────────────────────────
for shade, hex_val in OLIVE.items():
    vid = olive_ids[shade]
    add_color_var(vid, f"olive/{shade}", COL_PRIM)
    add_value(vid, MODE_PRIM, hex_to_rgb(hex_val))

# ── Primitives: Sand ─────────────────────────────────────────────────────────
for shade, hex_val in SAND.items():
    vid = sand_ids[shade]
    add_color_var(vid, f"sand/{shade}", COL_PRIM)
    add_value(vid, MODE_PRIM, hex_to_rgb(hex_val))

# ── Primitives: White ────────────────────────────────────────────────────────
add_color_var(white_id, "white", COL_PRIM)
add_value(white_id, MODE_PRIM, hex_to_rgb(WHITE))

# ── Primitives: Feedback ─────────────────────────────────────────────────────
for name, hex_val in FEEDBACK.items():
    vid = feedback_ids[name]
    add_color_var(vid, f"feedback/{name}", COL_PRIM)
    add_value(vid, MODE_PRIM, hex_to_rgb(hex_val))

# ── Semantic Tokens ───────────────────────────────────────────────────────────
semantic = [
    # Brand
    ("brand/DEFAULT",    "FRAME_FILL,SHAPE_FILL",  olive_ids["500"]),
    ("brand/light",      "FRAME_FILL,SHAPE_FILL",  olive_ids["400"]),
    ("brand/dark",       "FRAME_FILL,SHAPE_FILL",  olive_ids["600"]),
    ("brand/subtle",     "FRAME_FILL,SHAPE_FILL",  olive_ids["100"]),
    ("brand/foreground", "TEXT_FILL",              white_id),
    # Surface
    ("surface/DEFAULT",  "FRAME_FILL",             sand_ids["50"]),
    ("surface/raised",   "FRAME_FILL",             white_id),
    ("surface/overlay",  "FRAME_FILL",             sand_ids["100"]),
    ("surface/sunken",   "FRAME_FILL",             sand_ids["200"]),
    # Content (Text)
    ("content/DEFAULT",   "TEXT_FILL",             sand_ids["900"]),
    ("content/secondary", "TEXT_FILL",             sand_ids["700"]),
    ("content/tertiary",  "TEXT_FILL",             sand_ids["500"]),
    ("content/inverse",   "TEXT_FILL",             white_id),
    ("content/disabled",  "TEXT_FILL",             sand_ids["400"]),
    # Border
    ("border/DEFAULT",    "STROKE_COLOR",          sand_ids["300"]),
    ("border/strong",     "STROKE_COLOR",          sand_ids["500"]),
    ("border/focus",      "STROKE_COLOR",          olive_ids["500"]),
    # Feedback Semantic
    ("feedback/success",       "FRAME_FILL,SHAPE_FILL,TEXT_FILL", feedback_ids["success"]),
    ("feedback/success-light", "FRAME_FILL,SHAPE_FILL",           feedback_ids["success-light"]),
    ("feedback/warning",       "FRAME_FILL,SHAPE_FILL,TEXT_FILL", feedback_ids["warning"]),
    ("feedback/warning-light", "FRAME_FILL,SHAPE_FILL",           feedback_ids["warning-light"]),
    ("feedback/error",         "FRAME_FILL,SHAPE_FILL,TEXT_FILL", feedback_ids["error"]),
    ("feedback/error-light",   "FRAME_FILL,SHAPE_FILL",           feedback_ids["error-light"]),
    ("feedback/info",          "FRAME_FILL,SHAPE_FILL,TEXT_FILL", feedback_ids["info"]),
    ("feedback/info-light",    "FRAME_FILL,SHAPE_FILL",           feedback_ids["info-light"]),
]

for name, scopes_str, alias_id in semantic:
    scopes = scopes_str.split(",")
    vid = f"tempId:sem{name.replace('/', '_').replace('-', '')}"
    add_color_var(vid, name, COL_SEM, scopes=scopes)
    add_alias(vid, MODE_SEM, alias_id)

# ── Assemble payload ──────────────────────────────────────────────────────────
payload = {
    "variableCollections": variable_collections,
    "variableModes":       variable_modes,
    "variables":           variables,
    "variableModeValues":  variable_values,
}

print(f"Collections : {len(variable_collections)}")
print(f"Modes       : {len(variable_modes)}")
print(f"Variables   : {len(variables)}")
print(f"Values      : {len(variable_values)}")
print()

# ── Call Figma API ────────────────────────────────────────────────────────────
url  = f"https://api.figma.com/v1/files/{FILE_KEY}/variables"
data = json.dumps(payload).encode("utf-8")
req  = urllib.request.Request(
    url,
    data=data,
    headers={
        "X-FIGMA-TOKEN": TOKEN,
        "Content-Type":  "application/json",
    },
    method="POST",
)

try:
    with urllib.request.urlopen(req) as resp:
        body = json.loads(resp.read())
        print("✅  Success!")
        meta = body.get("meta", {})
        created = meta.get("variables", {})
        cols    = meta.get("variableCollections", {})
        print(f"   Collections created : {len(cols)}")
        print(f"   Variables created   : {len(created)}")
except urllib.error.HTTPError as e:
    body = e.read().decode()
    print(f"❌  HTTP {e.code}: {body}")
except Exception as e:
    print(f"❌  Error: {e}")
