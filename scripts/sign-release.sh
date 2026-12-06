#!/usr/bin/env bash
set -euo pipefail
: "${ANDROID_KEYSTORE_BASE64:?Missing ANDROID_KEYSTORE_BASE64}" "${ANDROID_KEYSTORE_PASSWORD:?Missing ANDROID_KEYSTORE_PASSWORD}" "${ANDROID_KEY_ALIAS:?Missing ANDROID_KEY_ALIAS}" "${ANDROID_KEY_PASSWORD:?Missing ANDROID_KEY_PASSWORD}" "${ANDROID_CERT_SHA256:?Missing ANDROID_CERT_SHA256}"
umask 077
work=$(mktemp -d "${RUNNER_TEMP:-/tmp}/situnas-sign.XXXXXX")
trap 'rm -rf "$work"' EXIT
printf '%s' "$ANDROID_KEYSTORE_BASE64" | base64 --decode > "$work/release.p12"
unset ANDROID_KEYSTORE_BASE64
keytool -exportcert -keystore "$work/release.p12" -storepass:env ANDROID_KEYSTORE_PASSWORD -alias "$ANDROID_KEY_ALIAS" -file "$work/cert.der" >/dev/null
actual=$(sha256sum "$work/cert.der" | cut -d' ' -f1)
expected=$(printf '%s' "$ANDROID_CERT_SHA256" | tr -d ':[:space:]' | tr '[:upper:]' '[:lower:]')
[[ "$expected" =~ ^[0-9a-f]{64}$ && "$actual" == "$expected" ]] || { echo 'Signing certificate mismatch'; exit 1; }
# Signing uses SDK tools already installed by the Android runner.
SDK=${ANDROID_SDK_ROOT:-${ANDROID_HOME:?Android SDK missing}}
BT=$(find "$SDK/build-tools" -mindepth 1 -maxdepth 1 -type d | sort -V | tail -1)
[[ -x "$BT/apksigner" && -x "$BT/zipalign" ]]
mkdir -p dist
apk=android/app/build/outputs/apk/release/app-release-unsigned.apk
aab=android/app/build/outputs/bundle/release/app-release.aab
[[ -f "$apk" && -f "$aab" ]]
"$BT/zipalign" -P 16 -f 4 "$apk" "$work/aligned.apk"
"$BT/apksigner" sign --ks "$work/release.p12" --ks-key-alias "$ANDROID_KEY_ALIAS" --ks-pass env:ANDROID_KEYSTORE_PASSWORD --key-pass env:ANDROID_KEY_PASSWORD --out dist/SITUNAS-8.0.0-release.apk "$work/aligned.apk"
"$BT/apksigner" verify --verbose --print-certs dist/SITUNAS-8.0.0-release.apk | tee "$work/apk-verification.txt"
grep -iF "certificate SHA-256 digest: $actual" "$work/apk-verification.txt" >/dev/null
"$BT/zipalign" -c -P 16 4 dist/SITUNAS-8.0.0-release.apk
jarsigner -keystore "$work/release.p12" -storepass:env ANDROID_KEYSTORE_PASSWORD -keypass:env ANDROID_KEY_PASSWORD -signedjar dist/SITUNAS-8.0.0-release.aab "$aab" "$ANDROID_KEY_ALIAS"
jarsigner -verify dist/SITUNAS-8.0.0-release.aab > "$work/aab-verification.txt"
grep -F 'jar verified.' "$work/aab-verification.txt" >/dev/null
cp "$work/cert.der" dist/SITUNAS-public-cert.der
printf '%s\n' "$actual" > dist/CERTIFICATE_SHA256.txt
(cd dist && sha256sum SITUNAS-8.0.0-release.apk SITUNAS-8.0.0-release.aab SITUNAS-public-cert.der CERTIFICATE_SHA256.txt > SHA256SUMS.txt)
