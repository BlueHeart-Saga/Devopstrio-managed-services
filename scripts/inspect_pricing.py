import re

with open('src/components/pricing/PricingInteractiveClient.tsx', 'r', encoding='utf-8') as f:
    text = f.read()

# Check for eyebrow badge elements or subtext
for i, line in enumerate(text.split('\n')):
    if 'categoryTag' in line or 'tracking-widest uppercase' in line:
        print(f"{i+1}: {line.strip()}")
