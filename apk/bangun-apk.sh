#!/bin/sh
# Membuat APK dari folder web/ (dijalankan DI DALAM container, lihat "make apk").
set -e
cd /web
echo "📦 Memasang paket…"
npm ci --no-audit --no-fund > /dev/null
echo "🏗️  Membuat versi web untuk APK…"
echo "   server akun: ${API_URL:-(belum ada, akun dimatikan di APK)}"
VITE_APK=true VITE_API_URL="${API_URL:-}" npm run build > /dev/null
[ -d android ] || npx cap add android
npx cap sync android > /dev/null

echo "🎨 Memasang ikon & layar pembuka…"
RES=android/app/src/main/res
IKON=public/ikon/ikon-512.png
MASK=public/ikon/ikon-maskable-512.png
for p in mdpi:48:108 hdpi:72:162 xhdpi:96:216 xxhdpi:144:324 xxxhdpi:192:432; do
  d=${p%%:*}; r=${p#*:}; ukuran=${r%%:*}; depan=${r#*:}
  convert "$IKON" -resize ${ukuran}x${ukuran} "$RES/mipmap-$d/ic_launcher.png"
  convert "$IKON" -resize ${ukuran}x${ukuran} "$RES/mipmap-$d/ic_launcher_round.png"
  convert "$MASK" -resize ${depan}x${depan} "$RES/mipmap-$d/ic_launcher_foreground.png"
done
printf '<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="ic_launcher_background">#0B63E5</color></resources>\n' > "$RES/values/ic_launcher_background.xml"
# Layar pembuka Android lama (< 12): banner di tengah latar putih, ukuran tiap file dipertahankan.
find "$RES" -name splash.png | while read f; do
  wh=$(identify -format '%wx%h' "$f"); w=${wh%x*}; lebar=$(( w * 4 / 5 ))
  convert -size "$wh" canvas:white \( public/pembuka.jpg -resize ${lebar}x \) -gravity center -composite -strip -colors 160 PNG8:"$f"
done
# Android 12+: sistem hanya menampilkan IKON (aturan Android) → ikon di latar putih, lalu layar sambutan di aplikasi.
mkdir -p "$RES/drawable"
convert "$MASK" -resize 432x432 "$RES/drawable/ikon_pembuka.png"
mkdir -p "$RES/values-v31"
cat > "$RES/values-v31/styles.xml" <<'XML'
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <style name="AppTheme.NoActionBarLaunch" parent="Theme.SplashScreen">
        <item name="windowSplashScreenBackground">#FFFFFF</item>
        <item name="windowSplashScreenAnimatedIcon">@drawable/ikon_pembuka</item>
        <item name="postSplashScreenTheme">@style/AppTheme.NoActionBar</item>
    </style>
</resources>
XML

echo "🤖 Membuat APK (pertama kali bisa 5–15 menit)…"
cd android
./gradlew --no-daemon --no-watch-fs -q assembleDebug
cp app/build/outputs/apk/debug/app-debug.apk /hasil/TanggaIlmu.apk
echo "✅ APK siap: apk/hasil/TanggaIlmu.apk"
