<template>
  <!-- All three figures perch on the upper left shoulder of the C. -->
  <g class="accessory" aria-hidden="true">
    <g v-if="season === 'winter'" transform="translate(239 21) rotate(-17)">
      <path fill="#d92e43" d="M-47-5Q-33-83 10-75Q35-71 54-35Q35-45 30-45L43-6Z"/>
      <path fill="#981a36" d="M15-63Q30-52 45-53L54-35Q35-45 30-45L43-6H23Q28-43 15-63"/>
      <path fill="none" stroke="#ff6d69" stroke-width="5" stroke-linecap="round" d="M-29-31Q-18-60 1-65"/>
      <circle cx="55" cy="-34" r="15" fill="#e1eaf6"/>
      <circle cx="53" cy="-37" r="13" fill="#fff"/>
      <rect x="-52" y="-21" width="102" height="37" rx="16" fill="#d5e5f5"/>
      <rect x="-52" y="-22" width="102" height="32" rx="15" fill="#fff"/>
    </g>
    <g v-else-if="season === 'halloween'" transform="translate(239 0) rotate(-12)">
      <path d="M-41 27V-9a41 41 0 0 1 82 0v41l-15-9-13 12-15-12-15 12-13-11-11 7Z" fill="#d4c2fc"/>
      <path d="M-41 15V-9a40 40 0 0 1 79-9Q34 7 28 14l-11 7-14-6-16 8-14-9-14 6Z" fill="#faf6ff"/>
      <path d="M-35-9q-21-19-24-5t20 27M33-6q24-19 25-4T37 14" fill="#f3edff"/>
      <path fill="#ffb156" d="m31-63 4 9 10 4-10 4-4 10-4-10-10-4 10-4Z"/>
    </g>
    <g v-else-if="season === 'easter'" transform="translate(241 0) rotate(-10)">
      <g fill="#fff4e8">
        <ellipse cx="-18" cy="-45" rx="13" ry="38" transform="rotate(-13 -18 -45)"/>
        <ellipse cx="17" cy="-46" rx="13" ry="37" transform="rotate(18 17 -46)"/>
      </g>
      <path stroke="#ff98ad" stroke-width="10" stroke-linecap="round" d="m-23-66 7 31m41-31-10 31"/>
      <ellipse cy="-2" rx="42" ry="31" fill="#ffe1ce"/>
      <ellipse cy="-6" rx="41" ry="29" fill="#fff6ec"/>
      <path d="M-5-3H5L0 2Z" fill="#ed8194"/>
      <g fill="#fff4e8" stroke="#efc7b5" stroke-width="2">
        <ellipse cx="-25" cy="27" rx="11" ry="9"/>
        <ellipse cx="25" cy="18" rx="11" ry="9"/>
      </g>
    </g>
    <g :transform="faces[season]" fill="#302039">
      <ellipse cx="-12" rx="3.5" ry="5"/>
      <ellipse class="eye" cx="12" rx="3.5" ry="5"/>
      <path class="wink" d="M7 1Q12-4 17 1" fill="none" stroke="#302039" stroke-width="3" stroke-linecap="round"/>
      <path d="M-5 7Q0 13 5 7" stroke="#302039" stroke-linecap="round" stroke-width="2.5" fill="none"/>
      <path d="M-23 5h4m38 0h4" stroke="#fb919b" stroke-linecap="round" stroke-width="4"/>
    </g>
  </g>
</template>

<script setup>
defineProps({ season: String })
const faces = {
  winter: 'translate(239 21) rotate(-17) translate(0 -5)',
  halloween: 'translate(239 0) rotate(-12) translate(-2 -11) scale(1.35)',
  easter: 'translate(241 0) rotate(-10) translate(0 -7) scale(1.23)'
}
</script>

<style scoped>
.accessory .wink { opacity:0 }
@media (prefers-reduced-motion:no-preference) {
  .intro .accessory { transform-origin:239px 22px; animation:land .42s 1.58s ease-out both }
  .intro .accessory .eye { animation:close-eye .36s 2.21s ease-in-out both }
  .intro .accessory .wink { animation:smile .36s 2.21s ease-in-out both }
  @keyframes land {
    from { transform:translateY(-16px) rotate(8deg) scale(.5); opacity:0 }
    70% { transform:translateY(2px) rotate(-3deg) scale(1.04); opacity:1 }
    to { transform:none }
  }
  @keyframes close-eye { 0%,100% { transform:scaleY(1) } 25%,75% { transform:scaleY(0) } }
  @keyframes smile { 0%,100% { opacity:0 } 25%,75% { opacity:1 } }
}
</style>
