# DROID INSPECTOR X — Cupertino Pro Edition

Application Android native de diagnostic matériel, système, réseau, capteurs, batterie, stockage et export PDF/JSON avec interface **Cupertino Glass** et **6 thèmes iOS dynamiques**.

**Auteur & Signature officielle :** `@Bienvenu`

---

## Nouveautés (Boost Pro)

- **Design Cupertino / iOS 18 Glass** : suppression du style Material générique au profit d'en-têtes Large Title, cartes groupées `22.dp` à bordures hairline, barre d'onglets givrée sans pilule, contrôles segmentés animés et champs de recherche épurés.
- **6 Thèmes Dynamiques persistés (DataStore)** :
  1. `Obsidian Émeraude` (Sombre)
  2. `Cupertino Midnight` (Bleu système iOS)
  3. `Titanium Silver` (Clair Apple HIG)
  4. `Desert Titanium` (Or / Titane)
  5. `Crimson Pro` (Rubis)
  6. `Ultraviolet Studio` (Pourpre néon)
- **Historique Télémétrie Room (`DiagnosticDao`)** : enregistrement local périodique et courbe thermique en direct sur l'écran Batterie.
- **Réseau & Connectivité (`ConnectivityManager`)** : transport actif, IP locale IPv4, vitesse et bande Wi-Fi.
- **Performances optimisées** : capteurs gérés via `SharingStarted.WhileSubscribed(5000)`, comptage d'applications léger pour les rapports PDF/JSON, mémorisation du dossier SAF dans DataStore.
- **GitHub Actions CI/CD complet (`.github/workflows/android-build.yml`)** : tests unitaires, Android Lint, Debug APK, Release APK, App Bundle (`.aab`), signature conditionnelle par secrets et publication automatique en **GitHub Release** sur push de tag `v*`.

---

## Stack Technique

- **Langage** : Kotlin `2.0.21`
- **UI** : Jetpack Compose (BOM `2024.11.00`) + Cupertino Custom Components
- **Architecture** : Clean Architecture + MVVM (`core`, `domain`, `data`, `di`, `feature`)
- **DI** : Dagger Hilt `2.52` (KSP)
- **Persistance** : Room `2.6.1` + Jetpack DataStore `1.1.1`
- **SDK** : `minSdk = 26` · `compileSdk = 35` · `targetSdk = 35`
- **Package** : `com.droidinspector.app`

---

## Compilation & CI/CD GitHub

1. Ouvrez le dossier racine dans **Android Studio** ou poussez le projet sur **GitHub**.
2. Le workflow `.github/workflows/android-build.yml` s'exécute automatiquement à chaque `push` / `pull_request` et lors des tags `v*` (ex: `git tag v1.1.0 && git push origin v1.1.0`) pour publier les APK Debug/Release et l'AAB.

---

> `DROID INSPECTOR X — @Bienvenu`
