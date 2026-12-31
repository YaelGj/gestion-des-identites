#!/usr/bin/env python3
"""Calcule le code TOTP que demande Keycloak, pour une personne sans téléphone (TP5.1).

Le secret est demandé au clavier, gardé en mémoire et jamais écrit dans un fichier.
Réglages de Keycloak : SHA1, 6 chiffres, un nouveau code toutes les 30 secondes (RFC 6238).
"""
import base64
import binascii
import hashlib
import hmac
import struct
import time


def code(secret, instant):
    propre = secret.replace(" ", "").upper()
    cle = base64.b32decode(propre + "=" * (-len(propre) % 8))
    h = hmac.new(cle, struct.pack(">Q", int(instant // 30)), hashlib.sha1).digest()
    debut = h[-1] & 15
    return f"{(int.from_bytes(h[debut:debut + 4], 'big') & 0x7FFFFFFF) % 1_000_000:06d}"


def main():
    # valeur d'exemple de la RFC 6238 : le programme se vérifie avant de servir
    assert code("GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ", 59) == "287082"
    secret = input("Collez le code affiché par Keycloak, puis Entrée : ").strip()
    try:
        assert secret and code(secret, 0)
    except (AssertionError, ValueError, binascii.Error):
        raise SystemExit("Ce n'est pas le code de Keycloak : des lettres et des chiffres de 2 à 7.")
    try:
        while True:
            maintenant = time.time()
            print(f"Code : {code(secret, maintenant)}  (encore {30 - int(maintenant % 30)} secondes)")
            input("Entrée pour le code actuel, Ctrl+C pour quitter.")
    except (KeyboardInterrupt, EOFError):
        print()


if __name__ == "__main__":
    main()
