# 🎬 Nuvio RO Providers

Repository de providere pentru aplicatia **Nuvio** pe Android/TV Box, cu surse de filme, seriale si desene animate.

---

## 📦 Providere incluse

| Provider | Tip continut | Calitate | Romana |
|---|---|---|---|
| 🎥 VidSrc | Filme & Seriale | HD | ✅ Subtitrari |
| 🎬 SuperStream | Filme & Seriale | 4K / 1080p / 720p | ✅ Subtitrari |
| 🧸 Desene Dublate RO | Desene animate | SD/HD | ✅ Dublat RO |

---

## 🚀 Instalare in Nuvio

1. Deschide **Nuvio** pe Android/TV Box
2. Mergi la **Settings → Plugins** (sau Addons)
3. Apasa **"Add Repository"**
4. Lipeste urmatorul URL:

```
https://raw.githubusercontent.com/USERNAME/nuvio-ro-providers/main/manifest.json
```

> ⚠️ Inlocuieste `USERNAME` cu username-ul tau de GitHub dupa ce faci fork/upload

5. Apasa **Refresh**
6. Activeaza providerele pe care le doresti ✅

---

## 📁 Structura repository

```
nuvio-ro-providers/
├── manifest.json              # Lista providere (citit de Nuvio)
├── providers/
│   ├── vidsrc.js              # Provider VidSrc
│   ├── superstream.js         # Provider SuperStream
│   └── deseneledublate.js     # Provider Desene Dublate RO
└── README.md
```

---

## ❓ Intrebari frecvente

**Streamul se deschide in browser sau in Nuvio?**
VidSrc si SuperStream se deschid direct in playerul Nuvio. Desene Dublate RO poate necesita player extern in unele cazuri.

**De ce nu gasesc un film?**
Incearca alt provider sau verifica daca filmul e disponibil pe site-ul sursei.

**Un provider nu merge?**
Site-urile sursa se pot schimba. Deschide un Issue pe GitHub si il actualizez.

---

## ⚠️ Disclaimer

Acest repository nu hosteaza continut video. Providerele cauta si agrega linkuri din surse publice disponibile pe internet. Responsabilitatea utilizarii revine exclusiv utilizatorului.

---

## 🤝 Contributii

Pull requests sunt binevenite! Daca stii alte surse bune in romana, adauga-le.
