# 🚀 Guide de Démarrage Rapide - Filtres Avancés

## Ce qui a été ajouté

Votre application cartographique dispose maintenant d'un **système de filtrage et de recherche avancé** pour améliorer l'interaction avec les données géographiques.

---

## 🎯 Utilisation Rapide

### 1️⃣ Ouvrir le Panneau de Filtres
- Le panneau se trouve **en haut à droite** de la carte
- Cliquez sur le chevron pour le réduire/agrandir

### 2️⃣ Rechercher Rapidement
```
Tapez directement dans "Recherche Globale"
Résultats instantanés dans toutes les couches
```

### 3️⃣ Filtrer Par Couche
```
1. Cliquez sur la couche (TAMBACOUNDA, Departments, etc.)
2. Sélectionnez ou tapez une valeur
3. Voir les résultats filtrés sur la carte
```

### 4️⃣ Exporter Vos Résultats
```
Bouton "Exporter" → Télécharge un fichier GeoJSON
Compatible avec QGIS, ArcGIS, etc.
```

---

## 📦 Fichiers Ajoutés

| Fichier | Description |
|---------|------------|
| `js/attribute-filter.js` | Logique de filtrage |
| `js/filter-ui.js` | Interface utilisateur |
| `css/filter-panel.css` | Styles du panneau |
| `config/filter-config.json` | Configuration personnalisée |
| `FILTRAGE_DOCUMENTATION.md` | Documentation complète |

---

## 🎨 Nouvelles Fonctionnalités

✅ **Recherche globale** - Trouve n'importe quoi dans toutes les données  
✅ **Filtres par attributs** - Sélectionnez des valeurs précises  
✅ **Combinaison de filtres** - Appliquez plusieurs filtres ensemble  
✅ **Export GeoJSON** - Téléchargez vos données filtrées  
✅ **Interface moderne** - Design responsive et intuitif  
✅ **Temps réel** - Mises à jour instantanées  

---

## 💡 Cas d'Usage Courants

### Chercher une Localité
```
1. Tapez le nom dans "Recherche Globale"
2. Tous les attributs contenant ce nom s'affichent
```

### Afficher un Arrondissement Spécifique
```
1. Ouvrez "Arrondissements"
2. Sélectionnez NOMARRO
3. Seul cet arrondissement s'affiche
```

### Filtrer par Région ET Département
```
1. Filtrez TAMBACOUNDA par Région
2. Filtrez Departments par Département
3. Les deux filtres s'appliquent ensemble
```

### Exporter une Sélection
```
1. Appliquez vos filtres
2. Cliquez "Exporter"
3. Fichier GeoJSON téléchargé
4. Ouvrez dans QGIS/ArcGIS
```

---

## ⌨️ Raccourcis Utiles

| Action | Comment |
|--------|--------|
| Réinitialiser tout | Bouton "Réinitialiser" en bas du panneau |
| Réinitialiser une couche | Bouton "Réinitialiser" dans la couche |
| Réduire le panneau | Cliquez le chevron haut |
| Exporter | Cliquez "Exporter" |

---

## 🔧 Personnalisation

Le fichier `config/filter-config.json` permet de:
- Modifier les noms de couches affichés
- Adapter les attributs prioritaires
- Configurer les emojis
- Ajouter/retirer des fonctionnalités

---

## ✨ À Découvrir

- La **recherche en temps réel** trouve 1000+ objets en millisecondes
- Les données sont **sauvegardées localement** pour performances optimales
- L'**export GeoJSON** fonctionne hors ligne
- Support des **longs textes** avec truncature intelligente

---

## 📞 Support Technique

### Problème: Les filtres ne fonctionnent pas
→ Vérifiez que la couche est visible dans le volet Couches

### Problème: Export impossible
→ Utilisez Chrome/Firefox/Edge récent, pas IE

### Problème: Recherche trop lente
→ Moins de 1 couche à la fois, utilisez des critères plus précis

---

**Bon filtrage! 🎉**

Pour plus de détails, consultez `FILTRAGE_DOCUMENTATION.md`
