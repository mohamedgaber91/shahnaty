<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>بوليصة {{ $s->reference }}</title>
<style>
  @page { size: 100mm 150mm; margin: 0 }
  * { box-sizing: border-box; }
  body { font-family: "IBM Plex Sans Arabic", Tahoma, Arial, sans-serif; margin: 0; padding: 5mm; width: 90mm; color: #13253a; }
  .head { background: #0b2440; color: #fff; border-radius: 3mm; padding: 4mm 5mm; margin-bottom: 3mm; border-bottom: 1.2mm solid #12b5a5; }
  .head .brand { font-size: 13pt; font-weight: 700; }
  .head .carrier { font-size: 9pt; color: rgba(255,255,255,.75); margin-top: 1mm; }
  .trk { font-family: ui-monospace, monospace; font-size: 19pt; letter-spacing: 2px; text-align: center; direction: ltr;
         background: #f3f6fa; border: 1.5px dashed #b9c6d6; border-radius: 2.5mm; padding: 3mm 2mm; margin: 0 0 3mm; }
  .box { border: 1.5px solid #d8e1ec; border-radius: 2.5mm; padding: 3.5mm 4mm; margin-bottom: 3mm; }
  .box .lbl { color: #0d9688; font-size: 8pt; font-weight: 700; letter-spacing: .5px; margin-bottom: 1mm; }
  .row { font-size: 10.5pt; margin: .8mm 0 }
  .ref { font-size: 8.5pt; color: #7a8ba0; text-align: center; margin-bottom: 3mm; }
  .mock { text-align: center; font-size: 8pt; color: #b91c1c; font-weight: 700; }
</style>
</head>
<body>
  <div class="head">
    <div class="brand">شحنتي</div>
    <div class="carrier">{{ $s->carrier->name }}</div>
  </div>
  <div class="trk">{{ $s->tracking_number }}</div>
  <div class="ref">المرجع: {{ $s->reference }}</div>
  <div class="box">
    <div class="lbl">إلى</div>
    <div class="row"><b>{{ $s->recipient_name }}</b> | {{ $s->recipient_phone }}</div>
    <div class="row">{{ $s->recipient_city }} - {{ $s->recipient_address }}</div>
    <div class="row">الوزن: {{ $s->weight_kg }} كجم</div>
    @if($s->description)<div class="row">المحتوى: {{ $s->description }}</div>@endif
  </div>
  <div class="box">
    <div class="lbl">من</div>
    <div class="row"><b>{{ $s->user->profile?->store_name }}</b> | {{ $s->user->profile?->phone }}</div>
    <div class="row">{{ $s->user->profile?->city }} {{ $s->user->profile?->address }}</div>
  </div>
  @if($s->carrier->driver === 'mock')<div class="mock">بوليصة تجريبية (شركة شحن وهمية)</div>@endif
  <script>if (location.hash === '#print') window.print()</script>
</body>
</html>
