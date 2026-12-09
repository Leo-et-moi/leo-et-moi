#!/usr/bin/env bash
# r2_audio_sync.sh — Normalise (−2 dB crête, 128 kbps MONO) et synchronise
# tous les MP3 du dépôt vers le bucket R2. Tourne dans GitHub Actions
# (la sandbox des assistants n'a pas d'accès réseau Cloudflare).
# Incrémental : un manifeste (sha256 source → fait) est conservé dans le bucket.
# Secrets requis : R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY.
set -euo pipefail
BUCKET="${R2_BUCKET:-leo-et-moi-audio}"
export RCLONE_CONFIG_R2_TYPE=s3 RCLONE_CONFIG_R2_PROVIDER=Cloudflare \
  RCLONE_CONFIG_R2_ACCESS_KEY_ID="$R2_ACCESS_KEY_ID" \
  RCLONE_CONFIG_R2_SECRET_ACCESS_KEY="$R2_SECRET_ACCESS_KEY" \
  RCLONE_CONFIG_R2_ENDPOINT="https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com" \
  RCLONE_CONFIG_R2_NO_CHECK_BUCKET=true

MAN=/tmp/manifest.json
rclone copyto "r2:${BUCKET}/_sync/manifest.json" "$MAN" 2>/dev/null || true
[ -s "$MAN" ] || echo '{}' > "$MAN"   # garantit le manifeste local (rclone peut sortir en 0 sans rien copier)

TARGET_DB=-2            # crête visée (standard Eric : normaliser à ≈ −2 dB)
TOL=0.5                 # tolérance en dB (évite de ré-encoder pour rien)
done_n=0; enc_n=0; copy_n=0; skip_n=0; fail_n=0

while IFS= read -r f; do
  sha=$(sha256sum "$f" | cut -d' ' -f1)
  old=$(python3 -c "import json,sys;print(json.load(open('$MAN')).get(sys.argv[1],''))" "$f")
  if [ "$old" = "$sha" ]; then skip_n=$((skip_n+1)); continue; fi

  # Mesures : crête + canaux
  vol=$(ffmpeg -nostdin -hide_banner -i "$f" -af volumedetect -f null - 2>&1 \
        | sed -n 's/.*max_volume: \(-\?[0-9.]*\) dB.*/\1/p' | tail -1)
  ch=$(ffprobe -v error -select_streams a:0 -show_entries stream=channels -of csv=p=0 "$f" | head -1 | tr -cd '0-9')   # tr : purge la virgule CSV parasite de certains ffprobe
  gain=$(python3 -c "print(round($TARGET_DB - ($vol), 2))")
  need=$(python3 -c "print(1 if abs($gain) > $TOL or $ch != 1 else 0)")

  out=/tmp/out.mp3
  if [ "$need" = "1" ]; then
    ffmpeg -nostdin -hide_banner -loglevel error -y -i "$f" -ac 1 -af "volume=${gain}dB" -b:a 128k "$out"
    # L'encodeur MP3 (LAME) peut surmoduler de 1 à 2 dB : contrôle + une passe
    # de correction depuis l'ORIGINAL si la crête sort de [-3 ; -1] dB.
    post=$(ffmpeg -nostdin -hide_banner -i "$out" -af volumedetect -f null - 2>&1 \
           | sed -n 's/.*max_volume: \(-\?[0-9.]*\) dB.*/\1/p' | tail -1)
    if [ "$(python3 -c "print(1 if abs(($post) - ($TARGET_DB)) > 1 else 0)")" = "1" ]; then
      gain=$(python3 -c "print(round($gain + ($TARGET_DB - ($post)), 2))")
      ffmpeg -nostdin -hide_banner -loglevel error -y -i "$f" -ac 1 -af "volume=${gain}dB" -b:a 128k "$out"
    fi
    enc_n=$((enc_n+1))
  else
    cp "$f" "$out"; copy_n=$((copy_n+1))   # déjà conforme : copie telle quelle (pas de perte générationnelle)
  fi
  if ! rclone copyto "$out" "r2:${BUCKET}/${f}"; then
    echo "ECHEC upload : $f (sera repris au prochain passage)"; fail_n=$((fail_n+1)); continue
  fi
  python3 -c "import json;m=json.load(open('$MAN'));m['$f']='$sha';json.dump(m,open('$MAN','w'),indent=0)"
  done_n=$((done_n+1))
  if [ $((done_n % 50)) -eq 0 ]; then
    rclone copyto "$MAN" "r2:${BUCKET}/_sync/manifest.json"   # point de reprise
    echo "… $done_n fichiers traités"
  fi
done < <(git ls-files '*.mp3')

rclone copyto "$MAN" "r2:${BUCKET}/_sync/manifest.json"
echo "R2 sync terminé — traités: $done_n (ré-encodés: $enc_n, copiés conformes: $copy_n), inchangés: $skip_n, échecs: $fail_n"
[ "$fail_n" = "0" ] || exit 1
