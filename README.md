# OCHAGWU Waybill Proof

By **Isaac Ochagwu Ijachi** (OCHAGWU).

Motor-park waybill proof: parcel, driver, plate, park — departed, arrived, collected.

## Features
- Parcel record: sender, receiver, driver, plate, park
- Departed → Arrived → Collected status taps
- Receiver collection code (OTP-style, on device)
- Dispute evidence pack export
- Hausa/Pidgin-friendly plain labels
- Proof record only — not insurance, not a courier

## Platforms
Android APK + Windows EXE/MSIX, same features. Offline-first; records stay on device.

## Monetisation plan (not implemented in v1.0)
Free v1.0, no ads, no subscription. Any future Premium/ads plan goes to Isaac for approval first; ads only at real traffic (≥1,000 downloads or ≥100 DAU for 7 days).

## Build
`python3 build.py` (JDK + Android SDK + Zig in ~/workspace/tools). Tests: `node tests/test.js`.
