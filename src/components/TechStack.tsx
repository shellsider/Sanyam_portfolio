import * as THREE from "three";
import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";
import Marquee from "react-fast-marquee";

const brandNames = [
  "HOUSE OF DIAMONDS",
  "BAZAAR AFFAIRS",
  "KAYA SCIENCE",
  "HAIR & CARE",
  "LACY SNACKS",
  "SCOTTISH HIGH INTERNATIONAL SCHOOL",
  "FAMMA ACADEMY",
  "KIWO MODULAR FURNITURE",
  "VOLT ENERGY",
  "PROLICIOUS",
  "SOMANY",
  "KAMDHENU GROUP",
  "DEALPLEXUS",
  "SAKRA IKOC HOSPITALS",
  "KLEENCLAD",
  "AMRITCEM",
];

const sphereGeometry = new THREE.SphereGeometry(1, 28, 28);

const spheres = brandNames.map(() => ({
  scale: [0.75, 0.9, 0.85, 1, 0.95][Math.floor(Math.random() * 5)],
}));

const logoMap: Record<string, string> = {
  "HOUSE OF DIAMONDS": "/images/brands/house_of_diamonds.jpg",
  "BAZAAR AFFAIRS": "/images/brands/bazaar_affairs.png",
  "KAYA SCIENCE": "/images/brands/kaya_science.webp",
  "HAIR & CARE": "/images/brands/hair_and_care.png",
  "LACY SNACKS": "/images/brands/lacy_snacks.jpg",
  "SCOTTISH HIGH INTERNATIONAL SCHOOL": "/images/brands/scottish_high.jpg",
  "FAMMA ACADEMY": "/images/brands/famma_academy.png",
  "KIWO MODULAR FURNITURE": "/images/brands/kiwo_modular.jpg",
  "VOLT ENERGY": "/images/brands/volt_energy.png",
  "PROLICIOUS": "/images/brands/prolicious.png",
  "SOMANY": "/images/brands/somany.png",
  "KAMDHENU GROUP": "/images/brands/kamdhenu_group.png",
  "DEALPLEXUS": "/images/brands/dealplexus.jpg",
  "SAKRA IKOC HOSPITALS": "/images/brands/sakra_ikoc_hospitals.jpg",
  "KLEENCLAD": "/images/brands/kleenclad.png",
  "AMRITCEM": "/images/brands/amritcem.png",
};

type SphereProps = {
  vec?: THREE.Vector3;
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  material: THREE.Material;
  isActive: boolean;
};

function SphereGeo({
  vec = new THREE.Vector3(),
  scale,
  r = THREE.MathUtils.randFloatSpread,
  material,
  isActive,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);

  useFrame((_state, delta) => {
    if (!isActive) return;
    delta = Math.min(0.1, delta);
    const impulse = vec
      .copy(api.current!.translation())
      .normalize()
      .multiply(
        new THREE.Vector3(
          -50 * delta * scale,
          -150 * delta * scale,
          -50 * delta * scale
        )
      );

    api.current?.applyImpulse(impulse, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      position={[r(20), r(20) - 25, r(20) - 10]}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />
      <mesh
        castShadow
        receiveShadow
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.3, 1, 1]}
      />
    </RigidBody>
  );
}

type PointerProps = {
  vec?: THREE.Vector3;
  isActive: boolean;
};

function Pointer({ vec = new THREE.Vector3(), isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);

  useFrame(({ pointer, viewport }) => {
    if (!isActive) return;
    const targetVec = vec.lerp(
      new THREE.Vector3(
        (pointer.x * viewport.width) / 2,
        (pointer.y * viewport.height) / 2,
        0
      ),
      0.2
    );
    ref.current?.setNextKinematicTranslation(targetVec);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

const TechStack = () => {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const threshold = document
        .getElementById("work")!
        .getBoundingClientRect().top;
      setIsActive(scrollY > threshold);
    };
    document.querySelectorAll(".header a").forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", () => {
        const interval = setInterval(() => {
          handleScroll();
        }, 10);
        setTimeout(() => {
          clearInterval(interval);
        }, 1000);
      });
    });
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  const materials = useMemo(() => {
    const createBrandTexture = (brand: string) => {
      const canvas = document.createElement("canvas");
      const size = 512;
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "#ffcc01";
      ctx.fillRect(0, 0, size, size);

      const logoPath = logoMap[brand];
      const texture = new THREE.CanvasTexture(canvas);
      texture.needsUpdate = true;
      if (logoPath) {
        const image = new Image();
        image.crossOrigin = "anonymous";
        image.src = logoPath;
        image.onload = () => {
          const maxSize = size * 0.75;
          const ratio = Math.min(maxSize / image.width, maxSize / image.height);
          const width = image.width * ratio;
          const height = image.height * ratio;
          ctx.drawImage(image, (size - width) / 2, (size - height) / 2, width, height);
          texture.needsUpdate = true;
        };
      } else {
        ctx.font = "bold 34px Arial";
        ctx.fillStyle = "#000000";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const words = brand.split(" ");
        if (words.length <= 3) {
          ctx.fillText(brand, size / 2, size / 2);
        } else {
          const lines = Math.ceil(words.length / 3);
          for (let i = 0; i < lines; i++) {
            const slice = words.slice(i * 3, i * 3 + 3).join(" ");
            ctx.fillText(slice, size / 2, size / 2 + (i - (lines - 1) / 2) * 42);
          }
        }
        texture.needsUpdate = true;
      }

      return texture;
    };

    return brandNames.map((brand) => {
      const mapTexture = createBrandTexture(brand);

      return new THREE.MeshBasicMaterial({
        map: mapTexture,
        color: "#ffffff",
        alphaTest: 0.5,
        transparent: false,
      });
    });
  }, []);

  return (
    <div className="techstack">
      <h2>Brands I Have Worked On</h2>

      {/* Background auto-scrolling logo carousel */}
      <div className="techstack-bg-carousel">
        <Marquee speed={40} gradient={false} pauseOnHover={false} autoFill>
          {brandNames.map((brand, i) => (
            <div className="techstack-bg-logo" key={i}>
              <img
                src={logoMap[brand]}
                alt={brand}
                draggable={false}
              />
            </div>
          ))}
        </Marquee>
      </div>

      {/* Foreground interactive 3D balls */}
      <Canvas
        shadows
        gl={{ alpha: true, stencil: false, depth: false, antialias: false }}
        camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
        onCreated={(state) => (state.gl.toneMappingExposure = 1.5)}
        className="tech-canvas"
      >
        <ambientLight intensity={1} />
        <spotLight
          position={[20, 20, 25]}
          penumbra={1}
          angle={0.2}
          color="white"
          castShadow
          shadow-mapSize={[512, 512]}
        />
        <directionalLight position={[0, 5, -4]} intensity={2} />
        <Physics gravity={[0, 0, 0]}>
          <Pointer isActive={isActive} />
          {spheres.map((props, i) => (
            <SphereGeo
              key={i}
              {...props}
              material={materials[i]}
              isActive={isActive}
            />
          ))}
        </Physics>
        <Environment
          files="/models/char_enviorment.hdr"
          environmentIntensity={0.4}
          environmentRotation={[0, 4, 2]}
        />
        <EffectComposer enableNormalPass={false}>
          <N8AO color="#0f002c" aoRadius={2} intensity={1.15} />
        </EffectComposer>
      </Canvas>
    </div>
  );
};

export default TechStack;
