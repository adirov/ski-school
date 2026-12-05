'use client'

import { useEffect, useRef } from 'react'
import {
  AmbientLight,
  AnimationMixer,
  Box3,
  Clock,
  DirectionalLight,
  LoopOnce,
  LoopRepeat,
  PerspectiveCamera,
  RepeatWrapping,
  Scene,
  Vector3,
  WebGLRenderer,
  type AnimationAction,
  type Mesh,
  type MeshStandardMaterial,
  type Texture,
} from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { asset } from '@/school/i18n'
import { SPRITE_EVENT } from '@/school/lib/events'

/** hidden — спрятан; peek — выглянул; low — договорил и ждёт; cheer — радуется. */
export type Pose = 'hidden' | 'peek' | 'low' | 'cheer'

const MODEL_URL = asset('models/ski-mascot.glb')

/**
 * Атласы глаз и рта — по три ячейки в ряд: 0 — покой, 1 — езда, 2 — чай.
 * В самих анимациях UV не меняется, поэтому ячейку под текущую анимацию выбирает этот код.
 */
const CELLS = 3

/**
 * Модель рисуется целиком в высоком холсте. Окно маскота показывает его верх: носки лыж,
 * лицо, варежки и рот; низ лыж остаётся за нижним краем экрана. FIT — запас вокруг модели в кадре.
 */
const FIT = 1.06

/**
 * 3D-маскот в углу экрана: модель лыж в маске с варежками (ski-mascot.glb).
 * Говорит — играет Talk и шевелит ртом; молчит — Idle и изредка пьёт чай; радуется — быстрый Talk
 * со счастливыми глазами. Грузится отдельным куском вместе с three.js.
 */
export default function Mascot3D({ pose, talk, onReady }: { pose: Pose; talk: boolean; onReady: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const latest = useRef({ pose, talk })
  const control = useRef<((pose: Pose, talk: boolean) => void) | null>(null)
  const ready = useRef(onReady)

  useEffect(() => {
    ready.current = onReady
  }, [onReady])

  useEffect(() => {
    latest.current = { pose, talk }
    control.current?.(pose, talk)
  }, [pose, talk])

  useEffect(() => {
    const el = canvas.current
    if (!el) return

    let renderer: WebGLRenderer
    try {
      renderer = new WebGLRenderer({ canvas: el, alpha: true, antialias: true })
    } catch {
      return // WebGL недоступен — остаётся плоский маскот
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(el.clientWidth, el.clientHeight, false)

    const scene = new Scene()
    const camera = new PerspectiveCamera(24, el.clientWidth / el.clientHeight, 0.1, 500)
    scene.add(new AmbientLight(0xffffff, 2.4))
    const key = new DirectionalLight(0xffffff, 1.6)
    key.position.set(-4, 6, -10)
    scene.add(key)

    const clock = new Clock()
    const actions = new Map<string, AnimationAction>()
    let mixer: AnimationMixer | null = null
    let active: AnimationAction | null = null
    let eyes: Texture | null = null
    let mouth: Texture | null = null
    let flapping = false // рот «говорит»
    let running = false
    let disposed = false
    let frame = 0
    let teaTimer = 0
    let sleepTimer = 0

    const face = (eyeCell: number, mouthCell: number) => {
      if (eyes) eyes.offset.x = eyeCell / CELLS
      if (mouth) mouth.offset.x = mouthCell / CELLS
    }

    const play = (name: string, once = false, speed = 1) => {
      const next = actions.get(name)
      if (!next) return
      next.timeScale = speed
      if (next === active && !once) return
      next.reset()
      next.setLoop(once ? LoopOnce : LoopRepeat, once ? 1 : Infinity)
      next.clampWhenFinished = once
      next.fadeIn(0.25).play()
      if (active && active !== next) active.fadeOut(0.25)
      active = next
    }

    const loop = () => {
      if (disposed || !running) return
      frame = requestAnimationFrame(loop)
      mixer?.update(Math.min(clock.getDelta(), 0.05))
      // Отдельной ячейки «говорит» в атласе нет: чередуем улыбку и открытый рот
      if (flapping && mouth) mouth.offset.x = (Math.floor(clock.elapsedTime / 0.16) % 2) / CELLS
      renderer.render(scene, camera)
    }

    // В простое изредка пьёт чай: раз в 7–16 секунд, случайно
    const idle = () => {
      flapping = false
      face(0, 0)
      play('Idle')
      window.clearTimeout(teaTimer)
      teaTimer = window.setTimeout(() => {
        face(2, 2)
        play('TeaDrink', true)
      }, 7000 + Math.random() * 9000)
    }

    const apply = (nextPose: Pose, talking: boolean) => {
      window.clearTimeout(teaTimer)
      if (nextPose === 'hidden') {
        flapping = false
        // Даём уехать за край и останавливаем отрисовку, чтобы не греть видеокарту
        window.clearTimeout(sleepTimer)
        sleepTimer = window.setTimeout(() => {
          running = false
        }, 700)
        return
      }
      window.clearTimeout(sleepTimer)
      if (!running) {
        running = true
        clock.getDelta()
        loop()
      }
      if (nextPose === 'cheer') {
        flapping = false
        face(2, 1)
        play('Talk', false, 1.7)
      } else if (talking) {
        flapping = true
        face(0, 0)
        play('Talk')
      } else {
        idle()
      }
    }

    new GLTFLoader().load(
      MODEL_URL,
      (gltf) => {
        if (disposed) return
        const root = gltf.scene
        scene.add(root)

        root.traverse((node) => {
          const mesh = node as Mesh
          if (!mesh.isMesh) return
          // Границы скиннутой модели считаются по позе покоя: при анимации её могло бы отсекать
          mesh.frustumCulled = false
          for (const material of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
            const map = (material as MeshStandardMaterial).map
            if (!map) continue
            if (material.name === 'eyes') eyes = map
            if (material.name === 'Mouth') mouth = map
          }
        })
        for (const texture of [eyes, mouth] as (Texture | null)[]) {
          if (!texture) continue
          texture.wrapS = RepeatWrapping
          texture.needsUpdate = true
        }

        // В файле у каждой анимации есть дубли с суффиксами .001 и .002 — берём основные
        mixer = new AnimationMixer(root)
        for (const clip of gltf.animations) {
          if (!clip.name.includes('.')) actions.set(clip.name, mixer.clipAction(clip))
        }
        mixer.addEventListener('finished', (event) => {
          if (event.action === actions.get('TeaDrink')) idle()
        })

        // Камера вмещает модель целиком по высоте. Лицо у модели смотрит вдоль -Z, поэтому камера стоит там
        const box = new Box3().setFromObject(root)
        const size = box.getSize(new Vector3())
        const centre = box.getCenter(new Vector3())
        const distance = (size.y * FIT) / 2 / Math.tan((camera.fov * Math.PI) / 360)
        camera.position.set(centre.x, centre.y, centre.z - distance)
        camera.lookAt(centre)

        // Снимок модели целиком для ездока на линии: поза покоя (кружка спрятана), «ездовое» лицо
        const rest = actions.get('Idle')
        if (rest) {
          rest.play()
          mixer.update(0)
          face(1, 1)
          renderer.render(scene, camera)
          window.dispatchEvent(new CustomEvent<string>(SPRITE_EVENT, { detail: el.toDataURL('image/png') }))
          rest.stop()
          face(0, 0)
        }

        // Только при разработке: доступ к сцене из консоли, чтобы подбирать ракурс
        if (process.env.NODE_ENV !== 'production') {
          Object.assign(window, { __mascot3d: { scene, camera, renderer, root, actions, play, face, box } })
        }

        control.current = apply
        ready.current()
        apply(latest.current.pose, latest.current.talk)
      },
      undefined,
      () => {
        // Модель не загрузилась — остаётся плоский маскот
      },
    )

    return () => {
      disposed = true
      running = false
      control.current = null
      cancelAnimationFrame(frame)
      window.clearTimeout(teaTimer)
      window.clearTimeout(sleepTimer)
      mixer?.stopAllAction()
      renderer.dispose()
    }
  }, [])

  // Холст выше окна: носки лыж у верхнего края окна, низ лыж — за нижним краем экрана
  return <canvas ref={canvas} className="absolute left-0 top-0 h-[300px] w-[160px]" />
}
