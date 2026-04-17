# Dr. Səbinə Ağayeva — Estetik Kosmetologiya · Bakı

Rəsmi vebsayt. Estetik kosmetologiya — çənə konturu, dodaq filleri, burun konturu, botulinum terapiyası.

**Instagram:** [@dr.cosmetolog.sabi](https://www.instagram.com/dr.cosmetolog.sabi/)
**Ünvan:** 28 May metrosu, 2-ci çıxış. 28 Residence. Bakı.

## Stack

Static HTML/CSS/JS — frameworks yoxdur. Tək `config.js` ilə idarə olunur.

```
kosmetoloq_bloom/
├── index.html       struktur
├── config.js        bütün məzmun (telefon, şəkillər, xidmətlər, FAQ)
├── styles.css       Bloom teması (porselen + terracotta + sage)
├── script.js        render engine + drag slider + sticky CTA
├── favicon.svg      "S" initial favicon
└── images/          müştəri şəkilləri (portret + before/after)
```

## Lokalda aç

VS Code → Live Server (port 5500), və ya:

```
open index.html
```

## Deploy (Vercel)

Repo GitHub-a push olunandan sonra:

1. [vercel.com](https://vercel.com) → **Add New... → Project**
2. GitHub repo-nu seç
3. **Framework Preset**: Other
4. Deploy → 30 saniyədə canlı

Öz domain (məs. `sabinaagayeva.az`) üçün: Vercel → Project → Settings → Domains.

## Dəyişiklik etmək

Bütün məzmun `config.js`-dədir. Qiymət dəyiş, yeni şəkil əlavə et, iş saatlarını yenilə — yalnız o fayl.

```bash
git add config.js images/
git commit -m "update: new photos"
git push
```

Vercel avtomatik re-deploy edir (20 saniyə).

---

© 2025 Dr. Səbinə Ağayeva
