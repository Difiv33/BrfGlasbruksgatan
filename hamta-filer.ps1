# Hämtar bilder, PDF-dokument och typsnitt från den gamla WordPress-sidan
# och lägger dem i mapparna "bilder" och "dokument".
# Kör en gång medan den gamla sidan fortfarande är online:
#   Högerklicka på filen -> "Kör med PowerShell"
# eller i en terminal i den här mappen:
#   powershell -ExecutionPolicy Bypass -File .\hamta-filer.ps1

$ErrorActionPreference = "Continue"
$base = "https://brfglasbruksgatan.se/wp-content/uploads"
$root = $PSScriptRoot

New-Item -ItemType Directory -Force -Path (Join-Path $root "bilder")   | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $root "dokument") | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $root "fonts")    | Out-Null

$files = @(
  # Bilder
  @("$base/2024/09/header-scaled-e1725560193800.jpg", "bilder/header.jpg"),
  @("$base/2024/02/Glasbruksgatan.jpg",               "bilder/fasad.jpg"),
  @("$base/2024/09/3-1-edited.jpg",                   "bilder/galleri-1.jpg"),
  @("$base/2024/09/2.jpg",                            "bilder/galleri-2.jpg"),

  # Stadgar
  @("$base/2026/03/Stadgar.pdf", "dokument/Stadgar.pdf"),

  # Blanketter
  @("$base/2024/09/Ansokan-om-medlemskap.pdf",                 "dokument/Ansokan-om-medlemskap.pdf"),
  @("$base/2024/09/Andrahandsuthyrningsblankett.pdf",          "dokument/Andrahandsuthyrningsblankett.pdf"),
  @("$base/2024/09/Avsluta-andrahandsuthyrning-i-fortid.pdf",  "dokument/Avsluta-andrahandsuthyrning-i-fortid.pdf"),
  @("$base/2024/09/Ansokan-om-uttrade.pdf",                    "dokument/Ansokan-om-uttrade.pdf"),
  @("$base/2025/06/Ansokan-om-renovering-1.pdf",               "dokument/Ansokan-om-renovering-1.pdf"),

  # Nyinflyttad
  @("$base/2024/12/Valkomstbrev-hemsida-1.pdf",      "dokument/Valkomstbrev-hemsida-1.pdf"),
  @("$base/2024/12/internet-tv-info-2.pdf",          "dokument/internet-tv-info-2.pdf"),
  @("$base/2024/12/brandskyddsregler-3.pdf",         "dokument/brandskyddsregler-3.pdf"),
  @("$base/2024/12/Regler-tvattstuga-5.pdf",         "dokument/Regler-tvattstuga-5.pdf"),
  @("$base/2024/12/Anvandning-av-grill-4.pdf",       "dokument/Anvandning-av-grill-4.pdf"),
  @("$base/2024/12/information-ventilation-6.pdf",   "dokument/information-ventilation-6.pdf"),
  @("$base/2024/12/renovering-av-lagenhet-7.pdf",    "dokument/renovering-av-lagenhet-7.pdf"),
  @("$base/2024/12/skotselrad-relining-8.pdf",       "dokument/skotselrad-relining-8.pdf"),
  @("$base/2024/12/sophantering-9.pdf",              "dokument/sophantering-9.pdf"),
  @("$base/2024/12/akuta-handelser-10.pdf",          "dokument/akuta-handelser-10.pdf"),

  # Nyhet december 2024
  @("$base/2024/12/Rekommendation-tatningslister-final.pdf", "dokument/Rekommendation-tatningslister-final.pdf"),

  # Typsnitt (hämtas från Fontsource och läggs lokalt, så att besökare inte kontaktar Google)
  @("https://cdn.jsdelivr.net/fontsource/fonts/fraunces:vf@latest/latin-wght-normal.woff2", "fonts/fraunces-latin-wght-normal.woff2"),
  @("https://cdn.jsdelivr.net/fontsource/fonts/fraunces:vf@latest/latin-wght-italic.woff2", "fonts/fraunces-latin-wght-italic.woff2"),
  @("https://cdn.jsdelivr.net/fontsource/fonts/manrope:vf@latest/latin-wght-normal.woff2",  "fonts/manrope-latin-wght-normal.woff2")
)

$ok = 0; $fail = 0
foreach ($f in $files) {
  $dest = Join-Path $root $f[1]
  try {
    Invoke-WebRequest -Uri $f[0] -OutFile $dest -UseBasicParsing
    Write-Host "OK    $($f[1])" -ForegroundColor Green
    $ok++
  } catch {
    Write-Host "MISS  $($f[1])  ($($f[0]))" -ForegroundColor Yellow
    $fail++
  }
}
Write-Host ""
Write-Host "Klart: $ok filer hämtade, $fail misslyckades."
Read-Host "Tryck Enter för att stänga"
