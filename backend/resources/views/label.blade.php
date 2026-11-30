<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>بوليصة {{ $s->reference }}</title>
<style>
  @page { size: 100mm 150mm; margin: 0 }
  * { box-sizing: border-box; }
  body { font-family: "IBM Plex Sans Arabic", Tahoma, Arial, sans-serif; margin: 0; padding: 5mm; width: 90mm; color: #10263f; background: #fffefb; }
  .doc { border: 1.5px solid #10263f; border-radius: 2.5mm; overflow: hidden; }
  .head { display: flex; justify-content: space-between; align-items: center; padding: 3.5mm 4mm; background: #10263f; color: #f7f5f0; }
  .head .brand { font-size: 13pt; font-weight: 700; }
  .head .carrier { font-size: 8.5pt; opacity: .8; }
  .trk-wrap { padding: 3mm 4mm 2mm; border-bottom: 1.5px dashed #b9b09c; }
  .bars { display: flex; gap: 1.5px; align-items: stretch; height: 11mm; direction: ltr; }
  .bars i { background: #10263f; display: block; }
  .trk { font-family: ui-monospace, monospace; font-size: 13pt; letter-spacing: 3px; text-align: center; direction: ltr; margin-top: 1.5mm; }
  .ref { font-size: 8pt; color: #8a94a4; text-align: center; padding: 1.5mm 0; border-bottom: 1px solid #e3ded1; }
  .box { padding: 3mm 4mm; border-bottom: 1px solid #e3ded1; }
  .box:last-of-type { border-bottom: 0; }
  .lbl { color: #129c8c; font-size: 7.5pt; font-weight: 700; letter-spacing: 1px; margin-bottom: 1mm; }
  .row { font-size: 10pt; margin: .8mm 0 }
  .foot { display: flex; justify-content: space-between; align-items: center; padding: 2.5mm 4mm; background: #f7f5f0; border-top: 1.5px dashed #b9b09c; }
  .stamp { color: #129c8c; font-weight: 700; font-size: 8.5pt; border: 1.5px solid currentColor; border-radius: 1.5mm; padding: 1mm 3mm; transform: rotate(-2.5deg); }
  .mock { font-size: 7.5pt; color: #c2452d; font-weight: 700; }
</style>
</head>
<body>
  <div class="doc">
    <div class="head">
      <span class="brand">شحنتي</span>
      <span class="carrier">{{ $s->carrier->name }}</span>
    </div>
    <div class="trk-wrap">
      <div class="bars">@foreach(str_split($s->tracking_number) as $ch)<i style="width:{{ (ord($ch) % 4) + 1 }}px"></i>@endforeach</div>
      <div class="trk">{{ $s->tracking_number }}</div>
    </div>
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
    <div class="foot">
      <span class="stamp">بوليصة شحن</span>
      @if($s->carrier->driver === 'mock')<span class="mock">تجريبية — شركة شحن وهمية</span>@endif
    </div>
  </div>
  <script>if (location.hash === '#print') window.print()</script>
</body>
</html>
