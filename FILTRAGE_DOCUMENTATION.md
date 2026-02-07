# 📊 Système de Filtrage Avancé par Attributs - Documentation

## 🎯 Fonctionnalités Ajoutées

Votre application cartographique Tambacounda a été améliorée avec un **système de filtrage avancé par attributs**. Cela vous permet de rechercher et filtrer facilement les données spatiales.

---

## 🔍 Utilisation du Panneau de Filtres

### 1. **Recherche Globale**
- Tapez n'importe quel terme dans le champ "Recherche Globale"
- La recherche parcourt **tous les attributs** de toutes les couches
- Les résultats s'affichent en temps réel
- Idéal pour chercher un nom, un code, ou une valeur spécifique

### 2. **Filtres par Couche**
Le panneau offre des filtres spécifiques pour 4 couches principales:

#### 🌍 **TAMBACOUNDA** (Région principale)
- Filtrer par Région, Statut, Code
- Voir le nombre de résultats en temps réel

#### 📍 **Departments** (Départements)
- Filtrer par département, région, code
- Affichage des limites géographiques

#### 💧 **Hydrology** (Hydrologie)
- Filtrer par CODE, NOM, LIBELLE
- Visualiser les cours d'eau et ressources hydriques

#### 🗺️ **Arrondissements** (Arrondissements)
- Filtrer par NOMARRO (Nom de l'arrondissement)
- Peut avoir plusieurs critères combinés

---

## 🛠️ Fonctionnalités Principales

### ✅ Filtrage par Attributs
```
1. Cliquez sur l'en-tête d'une couche pour dérouler les filtres
2. Sélectionnez une valeur dans le dropdown ou tapez pour rechercher
3. Les données affichées se mettent à jour instantanément
4. Combinez plusieurs filtres pour affiner votre recherche
```

### ✅ Recherche Textuelle
- Cherchez dans tous les attributs d'une couche
- Support des recherches partielles
- Résultats en temps réel

### ✅ Combinaison de Filtres
- Appliquez plusieurs filtres simultanément
- Chaque couche a ses propres filtres indépendants
- Voyez le nombre total de résultats pour chaque couche

### ✅ Export des Données
- Bouton **"Exporter"** pour télécharger les données filtrées
- Format GeoJSON compatible avec tout logiciel SIG
- Inclut un timestamp d'export

### ✅ Réinitialisation
- **"Réinitialiser"** global : efface tous les filtres
- Boutons **"Réinitialiser"** par couche : efface les filtres d'une couche

---

## 📈 Cas d'Usage

### Exemple 1: Chercher une École
1. Ouvrez le panneau de filtres
2. Tapez "école" ou un nom d'école dans la recherche globale
3. Les résultats s'affichent instantanément

### Exemple 2: Afficher un Arrondissement
1. Déroulez la section "Arrondissements"
2. Sélectionnez le NOMARRO dans le dropdown
3. Seul cet arrondissement s'affiche sur la carte

### Exemple 3: Combiner Filtres (Région + Département)
1. Déroulez "TAMBACOUNDA" et filtrez par Région
2. Déroulez "Departments" et filtrez par Département
3. Les deux filtres s'appliquent simultanément

---

## 🎨 Interface Utilisateur

### Panneau de Filtres
- **Position** : En haut à droite de la carte
- **Collapsible** : Cliquez sur le chevron pour réduire/agrandir
- **Scroll** : Si trop de filtres, utilisez la barre de défilement
- **Responsive** : S'adapte à tous les appareils

### Indicateurs de Statut
- Affiche le nombre de résultats pour chaque couche filtrée
- Mise à jour en temps réel
- Affiche uniquement les couches avec filtres actifs

---

## 🔧 Architecture Technique

### Fichiers Principaux
1. **`js/attribute-filter.js`** - Module de filtrage
   - Classe `AttributeFilter`
   - Gère la logique de filtrage
   - Supporte la recherche et l'export

2. **`js/filter-ui.js`** - Interface utilisateur
   - Classe `FilterUI`
   - Crée les contrôles
   - Gère les événements utilisateur

3. **`css/filter-panel.css`** - Styles du panneau
   - Design moderne et réactif
   - Support des thèmes

### Intégration
- Automatiquement initialisé au chargement de la carte
- Les 4 couches principales sont pré-configurées
- Pas de configuration supplémentaire requise

---

## ⚡ Performance

- **Filtrage en temps réel** sans rechargement de page
- **Optimisé** pour grandes quantités de données
- **Débouncing** sur les recherches pour ne pas surcharger
- **Caching** des données originales pour réinitialisation rapide

---

## 📝 API Avancée (Pour Développeurs)

### Accès Direct au Filtre

```javascript
// Instance globale disponible
var attributeFilter;  // Classe AttributeFilter
var filterUI;         // Classe FilterUI

// Filtrer une couche programmatiquement
attributeFilter.filterLayer('TAMBACOUNDA', 'Region', 'Tambacounda');

// Rechercher
attributeFilter.searchLayer('Departments', 'Kaolack');

// Exporter les données filtrées
var data = attributeFilter.exportFilteredData('Hydrology');

// Obtenir le nombre de résultats
var count = attributeFilter.getFilteredCount('Arrondissements');

// Réinitialiser tous les filtres
attributeFilter.resetAllFilters();
```

### Événements Personnalisés

```javascript
// Écoutez quand les filtres changent
map.on('filters:applied', function(event) {
    console.log('Couche:', event.layer);
    console.log('Résultats:', event.count);
    console.log('Filtres actifs:', event.filters);
});
```

---

## 🐛 Dépannage

### Les filtres ne s'appliquent pas?
- Assurez-vous que la couche est visible (vérifiez le volet Couches)
- Vérifiez que vous avez sélectionné une valeur valide

### Les données ne s'affichent pas après filtrage?
- Cliquez sur le bouton "Réinitialiser"
- Vérifiez les filtres actifs dans le statut

### Impossible d'exporter?
- Vérifiez que vous avez appliqué au moins un filtre
- Essayez avec un navigateur moderne (Chrome, Firefox, Edge)

---

## 📞 Support

Pour toute question ou amélioration, consultez le code source:
- `attribute-filter.js` pour la logique
- `filter-ui.js` pour l'interface
- `filter-panel.css` pour les styles

---

**Dernière mise à jour:** 6 Février 2026
