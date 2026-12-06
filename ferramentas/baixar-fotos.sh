#!/usr/bin/env bash
# Baixa as fotos do Pexels para a pasta img/ e troca os links do index.html
# por caminhos locais (img/nome.jpg). Rode na raiz do repositório:
#   bash ferramentas/baixar-fotos.sh
# Requer: curl e sed. Depois, faça commit e push das mudanças.
set -euo pipefail
cd "$(dirname "$0")/.."

declare -A FOTOS=(
  [37192943]=roda-de-capoeira
  [2049755]=capoeiristas-na-grama
  [9150455]=vestido-branco-tradicional
  [19396144]=traje-tradicional-festa
  [28975509]=capoeira-praca-salvador
  [33744269]=berimbau
  [28975495]=percussao-salvador
  [28975508]=roda-com-musicos
  [19396149]=percussao-festa-de-rua
  [15901151]=xequere
  [36186018]=carnaval-salvador
  [36185998]=traje-afro-pintura
)

for id in "${!FOTOS[@]}"; do
  nome="${FOTOS[$id]}"
  destino="img/${nome}.jpg"
  echo "Baixando ${nome} (${id})..."
  curl -fsSL "https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600" -o "$destino"
  # Troca qualquer URL desta foto (com qualquer largura) pelo arquivo local
  sed -i.bak -E "s#https://images\.pexels\.com/photos/${id}/pexels-photo-${id}\.jpeg\?auto=compress&(amp;)?cs=tinysrgb&(amp;)?w=[0-9]+( [0-9]+w)?#${destino}\3#g" index.html
done
rm -f index.html.bak
# Remove o srcset do topo (agora só existe um arquivo local)
sed -i.bak -E '/srcset="img\/roda-de-capoeira\.jpg/,/sizes="100vw"/d' index.html && rm -f index.html.bak
echo "Pronto! Confira o site e faça: git add -A && git commit -m 'Fotos locais' && git push"
