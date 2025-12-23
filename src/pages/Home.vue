<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getLines } from '@/api/transport'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useRouter } from 'vue-router'

const router = useRouter()
const lines = ref<any[]>([])

onMounted(async () => {
  lines.value = await getLines()
})

function goTo(line: any, station: any) {
  router.push(`/${line.slug}/${station.slug}`)
}
</script>

<template>
  <section class="text-[#fff] py-4 pt-6 flex justify-center">
    <div class="container">
      <div class="text-center">
        <p class="text-[8px] font-bold tracking-wider uppercase mb-2">Estación cercana a tu ubicación</p>
        <p class="text-xl font-bold leading-4">Villa del Parque</p>
        <p class="text-[12px] leading-4">Línea San Martín</p>
        <div class="flex justify-center">
          <div class="text-center px-4">
            <p>a Retiro en</p>
            <p class="text-2xl font-bold leading-4">5 min.</p>
            <p>Andén 3 - LAT</p>
          </div>
          <div class="text-center px-4">
            <p>a Dr. Cabred en</p>
            <p class="text-2xl font-bold leading-4">15 min.</p>
            <p>Andén 4 - LAT</p>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section>

  </section>
  <div class="p-6 space-y-4">
    <h1 class="text-2xl font-bold">Líneas disponibles</h1>

    <Card v-for="line in lines" :key="line.slug">
      <CardContent class="space-y-2">
        <h2 class="font-semibold">{{ line.name }}</h2>

        <div class="flex gap-2 flex-wrap">
          <Button
            v-for="station in line.stations"
            :key="station.slug"
            variant="outline"
            @click="goTo(line, station)"
          >
            {{ station.name }}
          </Button>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
