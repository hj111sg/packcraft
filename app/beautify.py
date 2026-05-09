import re

with open("pretty_universal.svg", "r", encoding="utf-8") as f:
    svg = f.read()

grid = '<defs><pattern id="mm" width="3.543" height="3.543" patternUnits="userSpaceOnUse"><path d="M 3.543 0 L 0 0 0 3.543" fill="none" stroke="#f0f0f0" stroke-width="0.08"/></pattern><pattern id="cm" width="35.43" height="35.43" patternUnits="userSpaceOnUse"><path d="M 35.43 0 L 0 0 0 35.43" fill="none" stroke="#ddd" stroke-width="0.15"/></pattern></defs><rect width="100%" height="100%" fill="#fafafa"/><rect width="100%" height="100%" fill="url(#cm)"/><rect width="100%" height="100%" fill="url(#mm)"/>'

svg = svg.replace(">", ">" + grid, 1)
svg = svg.replace('stroke="black"', 'stroke="#222"')

with open("styled_universal.svg", "w", encoding="utf-8") as f:
    f.write(svg)

print("done")
