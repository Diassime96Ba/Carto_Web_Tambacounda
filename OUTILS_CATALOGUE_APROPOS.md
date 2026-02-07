# 🛠️ Outils Catalogue et À Propos

## 📚 Outil Catalogue

### Qu'est-ce que c'est?
Le **Catalogue** affiche une liste complète et détaillée de toutes les couches cartographiques disponibles dans l'application.

### Comment l'utiliser?

1. **Cliquez sur le bouton 📚** (Catalogue) dans la barre d'outils supérieure
2. Une **fenêtre modale** s'ouvre avec la liste de toutes les couches
3. Consultez les informations détaillées pour chaque couche:
   - **Nom et description**
   - **Type de géométrie** (Points, Lignes, Polygones)
   - **Échelle de référence**
   - **Source des données**
   - **Date de dernière mise à jour**
   - **Liste complète des attributs**

### Informations Disponibles par Couche

#### 🌍 **Tambacounda**
- Type: Polygone
- Attributs: Région, Statut, Code
- Échelle: 1:1000000
- Source: Admin Data

#### 📍 **Departments**
- Type: Polygone
- Attributs: Code, Région, Département
- Échelle: 1:500000
- Source: Administration Boundary

#### 💧 **Hydrology**
- Type: Ligne
- Attributs: Nom, Code, Libellé
- Échelle: 1:250000
- Source: IGN / Hydrographie

#### 🗺️ **Arrondissements**
- Type: Polygone
- Attributs: Nom, Codes administratifs
- Échelle: 1:300000
- Source: Collectivités Locales

#### 🛣️ **Routes**
- Type: Ligne
- Attributs: Code, Fonction, Longueur
- Échelle: 1:250000
- Source: IGN

#### 🏫 **Écoles**
- Type: Point
- Attributs: Nom, Type, Code
- Échelle: 1:100000
- Source: Ministère Éducation

#### 🏘️ **Localités**
- Type: Point
- Attributs: Nom, Coordonnées UTM
- Échelle: 1:50000
- Source: IGN / Données Topographiques

---

## ℹ️ Outil À Propos

### Qu'est-ce que c'est?
L'outil **À Propos** fournit des informations complètes sur l'application, ses fonctionnalités, et les crédits.

### Comment l'utiliser?

1. **Cliquez sur le bouton ℹ️** (À Propos) dans la barre d'outils supérieure
2. Une **fenêtre d'information** détaillée s'ouvre

### Contenu de la Section À Propos

#### 📝 **Description**
- Présentation générale de l'application
- Objectif et zone de couverture

#### ⭐ **Fonctionnalités**
- Liste complète des capacités disponibles
- Fonctions avancées de filtrage et export

#### 🛠️ **Technologies Utilisées**
- Leaflet.js - Cartographie
- JavaScript ES6+
- CSS3 animé
- Fonds de carte: CartoDB, OpenStreetMap, Esri

#### 🙏 **Crédits et Attribution**
- Remerciements aux fournisseurs de données
- Attribution des services cartographiques
- Reconnaissance des sources

#### 👤 **À Propos du Développeur**
- **Développeur**: DMB
- **Email**: info@dmb.local
- **🎯 Made by DMB** - Visible en évidence

#### ⚖️ **Licence & Disclaimer**
- Statut de la licence
- Avertissements légaux
- Note sur l'usage des données

#### 📅 **Informations Techniques**
- Version de l'application
- Date de release
- Projection utilisée (WGS84)

---

## 🎨 Barre d'Outils

La barre d'outils se trouve en haut à droite de la carte:

```
┌─────────┐
│ 📚 Catalogue
│ ℹ️  À Propos
└─────────┘
```

### Caractéristiques

✅ **Toujours visible** sur la carte  
✅ **Boutons intuitifs** avec icônes  
✅ **Tooltips** au survol  
✅ **Animations fluides**  
✅ **Design responsive** sur mobile  
✅ **Facilement extensible** pour ajouter d'autres outils  

---

## 💻 Utilisation sur Mobile

### Adaptations
- Fenêtres modales redimensionnées pour petits écrans
- Barre d'outils ajustée horizontalement
- Contenu scrollable
- Texte lisible sur tous les appareils

### Navigation
1. Même principe que sur desktop
2. Les modales prennent 95% de la largeur d'écran
3. Fermeture par le bouton X ou en cliquant en dehors

---

## 🔧 Intégration Technique

### Fichiers Utilisés
- `js/catalog-tool.js` - Logique du catalogue
- `js/about-tool.js` - Logique de la section À Propos
- `css/catalog-about.css` - Styles des modales
- `index.html` - Intégration et initialisation

### API JavaScript

```javascript
// Créer une instance du catalogue
var catalogTool = new CatalogTool(map);

// Afficher le catalogue
catalogTool.showCatalog();

// Créer une instance À Propos
var aboutTool = new AboutTool();

// Afficher À Propos
aboutTool.showAbout();
```

---

## 🎯 Cas d'Usage

### Pour Chercheur
1. Cliquer sur 📚 Catalogue
2. Consulter les attributs disponibles
3. Filtrer les données
4. Exporter en GeoJSON

### Pour Utilisateur Général
1. Découvrir les couches disponibles via le Catalogue
2. Apprendre sur l'application via À Propos
3. Identifier la source des données

### Pour Administrateur
1. Vérifier les dates de mise à jour
2. Contacter les responsables par email
3. Connaître les technologies utilisées

---

## 📞 Support & Contact

**Développeur**: DMB  
**Email**: info@dmb.local  
**Plateforme**: Carto Web Tambacounda v2.0.0

---

## 📋 Changelog

### Version 2.0.0 (6 Février 2026)
- ✅ Ajout du Catalogue des couches
- ✅ Ajout de la section À Propos
- ✅ Barre d'outils avec 2 boutons
- ✅ Support responsive
- ✅ Design moderne avec animations

---

**Bonne exploration! 🗺️**
