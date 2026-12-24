
# Coworkia - MVP

## Présentation
Coworkia est une application de gestion d'espaces de coworking développée dans le cadre du Mastère Ingénierie Avancée du Logiciel.
Ce MVP permet notamment :

- La consultation des sites, des zones et des postes de travail.
- La recherche des disponibilités.
- La réservation d'un poste de travail.
- La consultation de l'occupation des espaces.
- L'authentification des utilisateurs et la gestion des accès selon leur rôle.
  
## Prérequis
Pour exécuter le projet, les outils suivants sont nécessaires :
- Java JDK 21
- Maven
- Node.js et npm : [versions à préciser]
- Angular CLI : [version à préciser]
- Eclipse IDE ou un autre environnement compatible avec Spring Boot
- Git

## Récupération du projet
Cloner le dépôt GitHub :
 ```bash
git clone https://github.com/CecDorWEB/ISCOD_COWORKIA.git
```
Ouvrir ensuite les projets API et Angular dans les environnements de développement correspondants.

# Configuration api_coworkia
L'API utilise des variables d'environnement pour les informations de connexion à la base de données (H2 Console).

## Init et installation
Avant de lancer le projet dans Eclipse :

Ajouter les variables de configurations:
1. Ouvrir Run > Run Configurations...

2. Sélectionner la configuration Spring Boot de l'application.

3. Onglet Environment. Ajouter les variables suivantes :
  
DB_URL=jdbc:h2:mem:coworkia

DB_USER=choisir_votre_identifiant
  
DB_PASSWORD=choisir_votre_mot_de_passe
  
JWT_SECRET = clé secrète utilisée pour signer et vérifier les jetons JWT.
  
  ## Instruction pour générer la clé JWT : 
  
L'application utilise une clé secrète pour signer et vérifier les jetons JWT.
La clé doit être générée aléatoirement et contenir au minimum 32 octets (256 bits) pour l'algorithme HS256.
Chaque installation peut utiliser sa propre clé. Il n'est pas nécessaire d'utiliser celle du développeur.
  
  Exemple de génération d'une clé en base64 avec PowerShell :
  ```bash
        $bytes = New-Object byte[] 32
        [System.Security.Cryptography.RandomNumberGenerator]::Fill($bytes)
        $rng.GetBytes($bytes)
        $rng.Dispose()
        [Convert]::ToBase64String($bytes)
        **La clé s'affiche **
 ```
Attention : la clé doit rester confidentielle et ne doit pas être enregistrée dans Git.
    
Appliquer les modifications puis lancer l'application.
Cette configuration permet de ne pas stocker les identifiants directement dans le fichier application.properties.

##Démarrage de l'API
Après avoir configuré les variables d'environnement :

1. Enregistrer les modifications.
2. Lancer l'application Spring Boot depuis Eclipse.
3. Vérifier dans la console que le serveur démarre correctement.

# Configuration CoworkiaWeb

## Init et installation
Après avoir cloné le repo git, ouvrir un terminal dans le dossier du projet Angular et installer les packages npm:

```bash
npm install
```

## Development server

Pour lancer le projet web :

```bash
ng serve --open
```

L'application s'ouvre normalement à l'adresse :
```bash
http://localhost:4200/
```
Vérifier que l'API Spring Boot est également démarrée afin de permettre les échanges entre le front-end et le back-end.


#Authentification et sécurité
L'application intègre plusieurs mécanismes de sécurité :
- Hachage des mots de passe avec BCrypt.
- Authentification avec Spring Security.
- Génération et vérification des jetons JWT.
- Gestion des autorisations selon les rôles des utilisateurs.
- Transmission du jeton JWT dans les requêtes HTTP protégées.
Les informations de connexion et la clé de signature JWT sont configurées au moyen de variables d'environnement.

# Accessibilité numérique
L'interface a été conçue en tenant compte de plusieurs bonnes pratiques d'accessibilité numérique :
- Utilisation de libellés explicites pour les champs des formulaires.
- Identification des champs obligatoires.
- Affichage de messages d'erreur compréhensibles.
- Organisation des contenus avec des titres et des sections identifiables.
- Prise en compte des contrastes et de la lisibilité des textes.

# Données et comptes de démonstration
L'application identifie 3 rôles distincts : USER, ADMIN et COMPTA

Pour chaque rôle, vous trouverez ci-dessous les comptes pré-configurés dans un but pédagogique :
1. ADMIN : prof.iterol@coworkia.fr - ** mot de passe : admin **
2. COMPTA : chiffres.terry@coworkia.fr - ** mot de passe : compta **
3. USER : bob.inette@iscod.fr - ** mot de passe : user **

## Habilitations
Un administrateur peut accéder à l'ensemble des fonctionnalités du site.
Un utilisateur peut consulter et réserver un espace.
Un comptable peut seulement consulter un espace.
