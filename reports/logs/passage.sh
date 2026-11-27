#!/bin/bash
# Passage unique : contrôles navigateur + captures des trois personas (sv 45 ans, nb 24 ans, fi 61 ans). Usage : passage.sh <dossier de captures>
S="$(cd "$(dirname "$0")/../.." && pwd)"
exec bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh --sans-statique "$S" auto "$1" --langue=sv-SE --site=nordicdebtcalc.com \
 /sv/ /sv/loneutmatning/ /sv/inkasso/ /sv/skuldsanering/ /sv/om-oss-metod/ /sv/integritetspolicy/ \
 --neuf '/sv/loneutmatning/|taper=#outil-se-loneutmatning-netto=23500|taper=#outil-se-loneutmatning-boende=9200|ouvrir=[data-repli]|taper=#outil-se-loneutmatning-barn=2|taper=#outil-se-loneutmatning-alder=11' \
 --neuf /nb/ /nb/inkasso/ /nb/inkassoselskap/ /nb/betalingsanmerkning/ /nb/namsmannen/ \
 --neuf '/nb/inkasso/|taper=#outil-no-inkasso-krav=4800|taper=#outil-no-inkasso-dager=75|cliquer=[data-choix=1]' \
 --neuf /fi/ /fi/ulosotto/ /fi/velkaneuvonta/ /fi/maksuhairiomerkinta/ /fi/tietosuoja/ /fi/tietoa/ \
 --neuf '/fi/ulosotto/|taper=#outil-fi-ulosotto-netto=1850|taper=#outil-fi-ulosotto-huollettavat=1|taper=#outil-fi-ulosotto-velka=6400'
