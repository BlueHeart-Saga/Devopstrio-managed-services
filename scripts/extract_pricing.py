import json
import re
import os

html_path = r'C:\Users\mani\Downloads\Managed Services Pricing 2026.html'
with open(html_path, 'r', encoding='utf-8') as f:
    html = f.read()

pattern = r'<script id="data" type="application/json">(.*?)</script>'
m = re.search(pattern, html, re.DOTALL)
if m:
    data = json.loads(m.group(1).strip())
    print('Practices:', len(data['practices']))
    total_plans = sum(len(p['plans']) for p in data['practices'])
    total_addons = sum(len(p['addons']) for p in data['practices'])
    print('Plans:', total_plans)
    print('Addons:', total_addons)
    print('Free services:', len(data['freeServices']))
    print('Seat calculator plans:', len(data['seatCalculator']['plans']))
    os.makedirs('pricing-pack/data', exist_ok=True)
    with open('pricing-pack/data/msp-pricing.json', 'w', encoding='utf-8') as out:
        json.dump(data, out, indent=2)
    print('Saved to pricing-pack/data/msp-pricing.json')
else:
    print('Data script not found')
