# KKV testy – autobus

Statická stránka na precvičovanie testových otázok KKV pre vodičov autobusov. Používa HTML, CSS a JavaScript bez externých knižníc.

## Spustenie

Otvorte `index.html` v prehliadači. Stránka nevyžaduje inštaláciu ani build kroky.

Otázky sú v `data.js`. Progres sa ukladá v tomto prehliadači; v časti Štatistiky ho možno exportovať alebo importovať.

## Obrázok k otázke B-115

Uložte obrázok ako `images/B-115.png`. Potom v `app.js` zmeňte `new Map([['B-115', null]])` na `new Map([['B-115', 'images/B-115.png']])`. Kým cestu nenastavíte, obrázok sa nenačíta a zobrazí sa text „Obrázok chýba“. Súbor `data.js` netreba upravovať.

## Nasadenie na GitHub Pages

V repozitári otvorte **Settings → Pages** a nastavte **Deploy from a branch**, hlavnú vetvu a priečinok **/ (root)**.

## Voliteľné vypnutie indexovania

Ak chcete zabrániť indexovaniu stránky, pridajte do `<head>` súboru `index.html`:

```html
<meta name="robots" content="noindex">
```
