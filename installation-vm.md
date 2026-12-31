# Gestion des identités : installer la VM de secours
Yaël Grosjean — yael.grosjean@protonmail.com
Pour les TP4 et TP5, vous travaillez normalement dans un Codespace, sans rien installer. Cette fiche prépare un secours, une machine virtuelle (VM) Linux dans le lab. Suivez-la en séance, seulement si le Codespace ne s'ouvre pas. Les commandes en gras se tapent une par une, suivies de la touche Entrée.
## Ce qu'il vous faut
- Une VM avec 2 processeurs, 4 Go de mémoire et 25 Go de disque.
- La distribution **Ubuntu Server 26.04 LTS**, en 64 bits.
- Un réseau qui donne Internet à la VM et qui permet à votre ordinateur de la joindre. Si la VM tourne sur votre propre ordinateur, choisissez le réseau « en pont » (bridge).
Si le lab vous donne une VM Ubuntu 22.04, 24.04 ou 26.04 déjà installée, passez à l'étape 3. Si votre ordinateur ne peut pas joindre la VM, gardez le Codespace.
## 1. Créer la VM
- Téléchargez l'image d'installation (fichier .iso) sur https://ubuntu.com/download/server.
- Dans votre lab, créez une VM avec les valeurs ci-dessus et démarrez-la sur ce fichier.
## 2. Installer Ubuntu
- Choisissez la langue et la disposition de votre clavier. Gardez les réglages proposés pour le réseau, le proxy, le miroir et le disque, puis confirmez l'installation sur le disque de la VM.
- À l'écran du profil, choisissez un identifiant et un mot de passe. Notez-les.
- À l'écran SSH, cochez « Install OpenSSH server ». SSH permet de commander la VM depuis votre ordinateur.
- Ne choisissez aucun logiciel supplémentaire. À la fin, redémarrez la VM.
## 3. Se connecter depuis votre ordinateur
Dans la fenêtre de la VM, connectez-vous avec votre identifiant, puis tapez ces trois commandes. Le mot de passe ne s'affiche pas pendant que vous le tapez.
- **sudo apt update**
- **sudo apt install -y openssh-server**
- **hostname -I**
La dernière affiche l'adresse de la VM, par exemple 192.168.1.50. S'il y en a plusieurs, prenez la première. Ouvrez ensuite un terminal sur votre ordinateur (PowerShell sous Windows) et connectez-vous, avec votre identifiant et cette adresse.
- **ssh identifiant@adresse-de-la-vm**
À la première connexion, répondez **yes** à la question posée. Vous pouvez maintenant copier et coller les commandes suivantes dans ce terminal.
## 4. Installer Git, Python et Docker
- **sudo apt install -y git python3 curl**
- **curl -fsSL https://get.docker.com -o get-docker.sh**
- **sudo sh get-docker.sh**
- **sudo usermod -aG docker $USER**
- **exit**
Les lignes 2 et 3 utilisent le script d'installation de Docker (https://docs.docker.com/engine/install/ubuntu/). Docker le réserve aux machines d'essai, ce qui est le cas de votre VM. La ligne 4 vous permet d'utiliser Docker sans écrire sudo. Elle donne aussi à votre compte des droits d'administrateur sur la VM. La ligne 5 vous déconnecte pour que ce droit soit pris en compte. Reconnectez-vous avec la commande **ssh** de l'étape 3.
## 5. Vérifier l'installation
| Commande | Ce que vous devez voir |
|---|---|
| **git --version** | git version, suivi d'un numéro |
| **python3 --version** | Python 3, suivi d'un numéro |
| **docker compose version** | Docker Compose version, suivi d'un numéro |
| **docker run hello-world** | Un message qui contient « Hello from Docker! » |
---
## 6. Ouvrir http://localhost:8080 depuis votre ordinateur
Pendant le TP, la page d'accueil tourne dans la VM sur le port 8080. Un tunnel SSH la fait apparaître sur votre ordinateur. Essayez-le avec un petit serveur web.
- Dans le terminal connecté à la VM, tapez **docker run -d --rm --name essai -p 8080:80 nginx**
- Ouvrez un deuxième terminal sur votre ordinateur et tapez **ssh -L 8080:localhost:8080 identifiant@adresse-de-la-vm**
- Laissez ce terminal ouvert. Dans le navigateur de votre ordinateur, ouvrez **http://localhost:8080**. La page affiche « Welcome to nginx! ».
- Dans un terminal de la VM, arrêtez le serveur d'essai avec **docker stop essai**. Le port 8080 doit être libre pour le TP.
Pour éteindre la VM, tapez **sudo shutdown -h now**. Le jour du TP4, démarrez-la, vérifiez son adresse avec **hostname -I** dans sa fenêtre, puis suivez l'énoncé TP4.1.
## En cas de problème
| Vous voyez | Que faire |
|---|---|
| **ssh** répond « Connection refused » ou « Connection timed out » | Vérifiez que la VM est allumée, que l'adresse est la bonne, que le réseau est « en pont » et que **sudo apt install -y openssh-server** a réussi. |
| Windows ne connaît pas la commande **ssh** | Dans le menu Démarrer, cherchez « Fonctionnalités facultatives » et ajoutez « Client OpenSSH ». |
| « permission denied » avec une commande **docker** | Refaites **sudo usermod -aG docker $USER**, tapez **exit**, puis reconnectez-vous. |
| « port is already allocated » | Un conteneur utilise déjà le port 8080. Tapez **docker stop essai**. |
| « Address already in use » au lancement du tunnel | Un programme de votre ordinateur utilise le port 8080. Fermez-le, puis relancez la commande. |
| Le navigateur ne trouve pas la page | Le terminal du tunnel doit rester ouvert. Dans la VM, **docker ps** doit afficher le serveur d'essai. |
