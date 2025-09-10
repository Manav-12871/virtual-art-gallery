import React, { useRef,useState,useEffect } from "react";
import { Canvas, useThree, useFrame, useLoader } from "@react-three/fiber";
import { PointerLockControls } from "@react-three/drei";
import * as THREE from "three";
import { useGLTF } from "@react-three/drei";
import { clone } from "three/examples/jsm/utils/SkeletonUtils";

const PhotoFrame = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = [250, 250, 250] }) => {
  const { scene } = useGLTF("/assets/frame1.gltf"); 
  const clonedScene = clone(scene);
  clonedScene.traverse((child) => {
    if (child.isMesh) {
      child.material = new THREE.MeshStandardMaterial({
        map: child.material.map || null, 
        normalMap: child.material.normalMap || null,
        side: THREE.DoubleSide,
        normalScale: new THREE.Vector2(1, 1), 
      });
      if (child.material.normalMap) {
        child.material.normalMap.flipY = false;
      }
    }
  });
  return <primitive object={clonedScene} position={position} rotation={rotation} scale={scale} />;
};
const paintings = [
  { position: [-1000, 400, -2400], lookAt: [-1650, 400, -2400] },
  { position: [-1000, 500, 60], lookAt: [-1650, 500, 60] },
  { position: [-1000, 600, 1800], lookAt: [-1650, 600, 1800] },
  { position: [-1000, 600, 3600], lookAt: [-1650, 600, 3600] },
  { position: [1000, 400, -2400], lookAt: [-1650, 400, -2400] },
  { position: [1000, 500, 60], lookAt: [-1650, 500, 60] },
  { position: [1000, 600, 1800], lookAt: [-1650, 600, 1800] },
  { position: [1000, 600, 3600], lookAt: [-1650, 600, 3600] },
];
const CameraController = () => {
  const { camera } = useThree();
  const [index, setIndex] = useState(null);
  const targetPosition = useRef(new THREE.Vector3(...paintings[0].position));
  const targetLookAt = useRef(new THREE.Vector3(...paintings[0].lookAt));

  useEffect(() => {
    targetPosition.current.copy(camera.position);
    const handleScroll = (event) => {
      setIndex((prev) => {
        let newIndex = event.deltaY > 0 ? prev + 1 : prev - 1;
        return Math.max(0, Math.min(newIndex, paintings.length - 1));
      });
    };

    window.addEventListener("wheel", handleScroll);
    return () => window.removeEventListener("wheel", handleScroll);
  }, []);

  useFrame(() => {
    if (paintings[index]) {
      targetPosition.current.lerp(new THREE.Vector3(...paintings[index].position), 0.05);
      targetLookAt.current.lerp(new THREE.Vector3(...paintings[index].lookAt), 0.05);
      camera.position.copy(targetPosition.current);
    }
  });

  return null;
};
const Gallery = () => {
  const curveRadius = 500;
  
  const floorTexture = useLoader(THREE.TextureLoader, "/assets/floor.jpg");
  floorTexture.wrapS = floorTexture.wrapT = THREE.RepeatWrapping;
  floorTexture.repeat.set(10, 20);

  const ceilingTexture = useLoader(THREE.TextureLoader, "/assets/blankgrid.jpeg");
  ceilingTexture.wrapS = ceilingTexture.wrapT  = THREE.RepeatWrapping;
  ceilingTexture.repeat.set(3, 10);

  const wallTexture = useLoader(THREE.TextureLoader, "/assets/burgundy-wallapaper.jpg");
  wallTexture.wrapS = wallTexture.wrapT = THREE.RepeatWrapping;
  wallTexture.repeat.set(3, 1);

  const curveTexture = useLoader(THREE.TextureLoader, "/assets/carpet8.jpg");
  curveTexture.wrapS = curveTexture.wrapT = THREE.RepeatWrapping;
  curveTexture.repeat.set(5, 10);

  const pic1=useLoader(THREE.TextureLoader, "/assets/art1.webp");
  pic1.wrapS = pic1.wrapT = THREE.RepeatWrapping;
  pic1.repeat.set(1, 1);

  const pic2=useLoader(THREE.TextureLoader, "/assets/woman_earring.jpg");
  pic2.wrapS = pic2.wrapT = THREE.RepeatWrapping;
  pic2.repeat.set(1, 1);

  const pic3=useLoader(THREE.TextureLoader, "/assets/art4.jpg");
  pic3.wrapS = pic3.wrapT = THREE.RepeatWrapping;
  pic3.repeat.set(1, 1);

  const pic4=useLoader(THREE.TextureLoader, "/assets/art3.jpg");
  pic4.wrapS = pic4.wrapT = THREE.RepeatWrapping;
  pic4.repeat.set(1, 1);

  const pic5=useLoader(THREE.TextureLoader, "/assets/art2.jpg");
  pic5.wrapS = pic5.wrapT = THREE.RepeatWrapping;
  pic5.repeat.set(1, 1);
  const pic6=useLoader(THREE.TextureLoader, "/assets/art5.jpg");
  pic6.wrapS = pic6.wrapT = THREE.RepeatWrapping;
  pic6.repeat.set(1, 1);
  const pic7=useLoader(THREE.TextureLoader, "/assets/art6.jpg");
  pic7.wrapS = pic7.wrapT = THREE.RepeatWrapping;
  pic7.repeat.set(1, 1);
  const pic8=useLoader(THREE.TextureLoader, "/assets/art7.webp");
  pic8.wrapS = pic8.wrapT = THREE.RepeatWrapping;
  pic8.repeat.set(1, 1);
  return (
    
    <Canvas
      shadows
      camera={{ near:1, position: [0, 500, 4600], fov: 75, far: 16000 }}
      style={{ width: "100vw", height: "100vh" }}
      gl={{ toneMapping: THREE.ACESFilmicToneMapping, outputEncoding: THREE.sRGBEncoding }}
    >
      
      <ambientLight intensity={1.5} />
      <directionalLight position={[0, 700, 0]} intensity={1} castShadow lookAt={[0, 0, 0]} />
      <directionalLight position={[300, 700, 300]} intensity={1} castShadow lookAt={[0, 0, 0]} />
      <directionalLight position={[-300, 700, -300]} intensity={1} castShadow lookAt={[0, 0, 0]} />

      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -300, 0]}>
        <planeGeometry args={[3500, 9900]} />
        <meshStandardMaterial map={floorTexture} />
      </mesh>

      <mesh position={[0, 600, -5000]} receiveShadow>
        <planeGeometry args={[4000, 2000]} />
        <meshStandardMaterial color={"red"} map={wallTexture} />
      </mesh>
      <mesh position={[-1750, 600, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[11000, 2000]} />
        <meshStandardMaterial color={"red"} map={wallTexture} />
      </mesh>
      <mesh position={[1750, 600, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[11000, 2000]} />
        <meshStandardMaterial color={"red"} map={wallTexture} />
      </mesh>

      <mesh position={[0, 600, 5000]} rotation={[0,Math.PI,0]} receiveShadow>
        <planeGeometry args={[4000, 2000]} />
        <meshStandardMaterial color={"red"} map={wallTexture} />
      </mesh>
      <mesh position={[0, 1960, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2700, 9400]} />
        <meshStandardMaterial map={ceilingTexture} alphaMap={ceilingTexture} transparent={true} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[0, 1450, -4700 ]} rotation={[-Math.PI / 2, Math.PI, Math.PI / 2]} receiveShadow>
        <cylinderGeometry args={[curveRadius, curveRadius, 3600, 120, 1, true, Math.PI / 2, Math.PI / 2]} />
        <meshStandardMaterial map={curveTexture} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[-1350, 1450, 0]} rotation={[0, Math.PI / 2, Math.PI / 2]} receiveShadow>
        <cylinderGeometry args={[curveRadius, curveRadius, 11000, 120, 1, true, Math.PI / 2, Math.PI / 2]} />
        <meshStandardMaterial map={curveTexture} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[1350, 1450, 0]} rotation={[0, -Math.PI / 2, Math.PI / 2]} receiveShadow>
        <cylinderGeometry args={[curveRadius, curveRadius, 11000, 120, 1, true, Math.PI / 2, Math.PI / 2]} />
        <meshStandardMaterial map={curveTexture} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 1450, 4590 ]} rotation={[-Math.PI / 2, Math.PI, -Math.PI / 2]} receiveShadow>
        <cylinderGeometry args={[curveRadius, curveRadius, 3600, 120, 1, true, Math.PI / 2, Math.PI / 2]} />
        <meshStandardMaterial map={curveTexture} side={THREE.DoubleSide} />
      </mesh>
      <PhotoFrame position={[-1650, 400, -2400]} rotation={[0,Math.PI/2,0]} scale={[3000,2000,300]}/>
      <PhotoFrame position={[-1650, 500, 60]} rotation={[0,Math.PI/2,0]} scale={[2800,1200,300]}/>
      <PhotoFrame position={[-1650, 600, 1800]} rotation={[0,Math.PI/2,0]} scale={[1500,2000,300]}/>
      <PhotoFrame position={[-1650, 600, 3600]} rotation={[0,Math.PI/2,0]} scale={[2500,3200,300]}/>
      <PhotoFrame position={[1640, 600, 3600]} rotation={[0,-Math.PI/2,0]} scale={[2500,3200,300]}/>
      <PhotoFrame position={[1640, 600, 1800]} rotation={[0,-Math.PI/2,0]} scale={[1500,2000,300]}/>
      <PhotoFrame position={[1640, 500, 60]} rotation={[0,-Math.PI/2,0]} scale={[2800,1200,300]}/>
      <PhotoFrame position={[1640, 400, -2400]} rotation={[0,-Math.PI/2,0]} scale={[3000,2000,300]}/>

      <mesh position={[1637, 400, -2400]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[1600, 900]} />
        <meshStandardMaterial map={pic1} side={THREE.DoubleSide}/>
      </mesh>
      <mesh position={[1637, 600, 3600]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[1500, 1300]} />
        <meshStandardMaterial map={pic2} side={THREE.DoubleSide}/>
      </mesh>
      <mesh position={[1637, 600, 1800]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[900, 800]} />
        <meshStandardMaterial map={pic3} side={THREE.DoubleSide}/>
      </mesh>
      <mesh position={[-1645, 400, -2400]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[1600, 760]} />
        <meshStandardMaterial map={pic4} side={THREE.DoubleSide}/>
      </mesh>
      <mesh position={[-1646, 600, 3600]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[1300, 1300]} />
        <meshStandardMaterial map={pic5} side={THREE.DoubleSide}/>
      </mesh>
      <mesh position={[-1646, 500, 60]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[1500, 500]} />
        <meshStandardMaterial map={pic6} side={THREE.DoubleSide}/>
      </mesh>
      <mesh position={[-1645, 600, 1800]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[800, 800]} />
        <meshStandardMaterial map={pic7} side={THREE.DoubleSide}/>
      </mesh>

      <CameraController />
      <PointerLockControls />
    </Canvas>
  );
};

export default Gallery;
