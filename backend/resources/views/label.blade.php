<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>بوليصة {{ $s->reference }}</title>
<style>
  @page { size: 100mm 150mm; margin: 0 }
  body { font-family: Tahoma, Arial, sans-serif; margin: 0; padding: 6mm; width: 88mm; }
  .box { border: 2px solid #000; padding: 4mm; margin-bottom: 3mm; }
  h1 { font-size: 18pt; margin: 0 0 2mm; }
  .trk { font-family: monospace; font-size: 20pt; letter-spacing: 2px; text-align: center; direction: ltr; }
  .row { font-size: 11pt; margin: 1mm 0 }
  .lbl { color: #555; font-size: 9pt }
  .mock { text-align:center; font-size: 8pt; color:#a00 }
</style>
</head>
<body>
  <div class="box"><h1>{{ $s->carrier->name }}</h1>
    <div class="trk">{{ $s->tracking_number }}</div>
    <div class="row lbl">المرجع: {{ $s->reference }}</div>
  </div>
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
