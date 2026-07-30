import { useEffect, useRef, useState } from "react";
import {
  Scene,
  PerspectiveCamera,
  WebGLRenderer,
  Clock,
  DirectionalLight,
  PointLight,
  AnimationMixer,
  AnimationClip,
  LoopOnce,
  ACESFilmicToneMapping,
  EquirectangularReflectionMapping,
  MathUtils,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLoading } from "../context/LoadingProvider";
import createLoader from "../lib/createLoader";

gsap.registerPlugin(ScrollTrigger);

// Bones kept for the "typing" animation (everything except the upper body that
// is driven by the intro/idle animations).
const typingBones = [
  "thighL", "thighR", "shinL", "shinR", "forearmL", "forearmR", "handL", "handR",
  "f_pinky03R", "f_pinky02L", "f_pinky02R", "f_pinky01L", "f_pinky01R", "palm04L",
  "palm04R", "f_ring01L", "thumb01L", "thumb01R", "thumb03L", "thumb03R", "palm02L",
  "palm02R", "palm01L", "palm01R", "f_index01L", "f_index01R", "palm03L", "palm03R",
  "f_ring02L", "f_ring02R", "f_ring01R", "f_ring03L", "f_ring03R", "f_middle01L",
  "f_middle02L", "f_middle03L", "f_middle01R", "f_middle02R", "f_middle03R",
  "f_index02L", "f_index03L", "f_index02R", "f_index03R", "thumb02L", "f_pinky03L",
  "upper_armL", "upper_armR", "thumb02R", "toeL", "heel02L", "toeR", "heel02R",
];

const eyebrowBones = ["eyebrow_L", "eyebrow_R"];

// Keeps only the tracks that target the given bones, returning a new clip.
const filterClip = (clip, bones) => {
  const tracks = clip.tracks.filter((track) =>
    bones.some((bone) => track.name.includes(bone))
  );
  return new AnimationClip(clip.name + "_filtered", clip.duration, tracks);
};

const getFilteredAction = (gltf, mixer, clipName, bones) => {
  const clip = AnimationClip.findByName(gltf.animations, clipName);
  if (!clip) return null;
  return mixer.clipAction(filterClip(clip, bones));
};

// Fetches the AES-CBC encrypted GLB, derives the key from a SHA-256 of the
// password, and returns the decrypted ArrayBuffer.
const decryptModel = async (url, password) => {
  const res = await fetch(url);
  const buffer = await res.arrayBuffer();
  const iv = new Uint8Array(buffer.slice(0, 16));
  const data = buffer.slice(16);
  const key = await (async (pw) => {
    const encoded = new TextEncoder().encode(pw);
    const hash = await crypto.subtle.digest("SHA-256", encoded);
    return crypto.subtle.importKey(
      "raw",
      hash.slice(0, 32),
      { name: "AES-CBC" },
      false,
      ["encrypt", "decrypt"]
    );
  })(password);
  return crypto.subtle.decrypt({ name: "AES-CBC", iv }, key, data);
};

// All the scroll-driven camera / model / DOM animations for the landing → about
// → whatIDO sequence.
function setupScrollAnimations(model, camera) {
  let flicker = 0;
  setInterval(() => {
    flicker = Math.random();
  }, 200);

  const landingTl = gsap.timeline({
    scrollTrigger: { trigger: ".landing-section", start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
  });
  const aboutTl = gsap.timeline({
    scrollTrigger: { trigger: ".about-section", start: "center 55%", end: "bottom top", scrub: true, invalidateOnRefresh: true },
  });
  const whatTl = gsap.timeline({
    scrollTrigger: { trigger: ".whatIDO", start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
  });

  let screenMat, screenLight;
  model?.children.forEach((child) => {
    if (child.name === "Plane004") {
      child.children.forEach((c) => {
        c.material.transparent = true;
        c.material.opacity = 0;
        if (c.material.name === "Material.027") {
          screenMat = c;
          c.material.color.set("#FFFFFF");
        }
      });
    }
    if (child.name === "screenlight") {
      child.material.transparent = true;
      child.material.opacity = 0;
      child.material.emissive.set("#5d76ff");
      gsap
        .timeline({ repeat: -1, repeatRefresh: true })
        .to(child.material, {
          emissiveIntensity: () => 8 * flicker,
          duration: () => 0.6 * Math.random(),
          delay: () => 0.1 * Math.random(),
        });
      screenLight = child;
    }
  });

  const spine005 = model?.getObjectByName("spine005");

  if (window.innerWidth > 1024) {
    model &&
      (landingTl
        .fromTo(model.rotation, { y: 0 }, { y: 0.7, duration: 1 }, 0)
        .to(camera.position, { z: 22 }, 0)
        .fromTo(".character-model", { x: 0 }, { x: "-25%", duration: 1 }, 0)
        .to(".landing-container", { opacity: 0, duration: 0.4 }, 0)
        .to(".landing-container", { y: "40%", duration: 0.8 }, 0)
        .fromTo(".about-me", { y: "-50%" }, { y: "0%" }, 0),
      aboutTl
        .to(camera.position, { z: 75, y: 8.4, duration: 6, delay: 2, ease: "power3.inOut" }, 0)
        .to(".about-section", { y: "30%", duration: 6 }, 0)
        .to(".about-section", { opacity: 0, delay: 3, duration: 2 }, 0)
        .fromTo(".character-model", { pointerEvents: "inherit" }, { pointerEvents: "none", x: "-12%", delay: 2, duration: 5 }, 0)
        .to(model.rotation, { y: 0.92, x: 0.12, delay: 3, duration: 3 }, 0)
        .to(spine005.rotation, { x: 0.6, delay: 2, duration: 3 }, 0)
        .to(screenMat.material, { opacity: 1, duration: 0.8, delay: 3.2 }, 0)
        .to(screenLight.material, { opacity: 1, duration: 0.8, delay: 4.5 }, 0)
        .fromTo(".what-box-in", { display: "none" }, { display: "flex", duration: 0.1, delay: 6 }, 0)
        .fromTo(screenMat.position, { y: -10, z: 2 }, { y: 0, z: 0, delay: 1.5, duration: 3 }, 0),
      whatTl
        .fromTo(".character-model", { y: "0%" }, { y: "-100%", duration: 4, ease: "none", delay: 1 }, 0)
        .fromTo(".whatIDO", { y: 0 }, { y: "15%", duration: 2 }, 0)
        .to(model.rotation, { x: -0.04, duration: 2, delay: 1 }, 0));
  } else if (model) {
    gsap
      .timeline({ scrollTrigger: { trigger: ".what-box-in", start: "top 70%", end: "bottom top" } })
      .to(".what-box-in", { display: "flex", duration: 0.1, delay: 0 }, 0);
  }
}

// Timeline that draws the career timeline line + fades the info boxes in.
function careerAnimation() {
  const tl = gsap.timeline({
    scrollTrigger: { trigger: ".career-section", start: "top 50%", end: "bottom 30%", scrub: 1.5, invalidateOnRefresh: true },
  });
  tl.fromTo(".career-timeline", { maxHeight: "0%" }, { maxHeight: "100%", duration: 1, ease: "none" }, 0)
    .fromTo(".career-timeline", { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0)
    .fromTo(".career-info-box", { opacity: 0 }, { opacity: 1, stagger: 0.1, duration: 0.5 }, 0)
    .fromTo(".career-dot", { animationIterationCount: "infinite" }, { animationIterationCount: "1", delay: 0.3, duration: 0.1 }, 0);
  window.innerWidth > 1024
    ? tl.fromTo(".career-section", { y: 0 }, { y: "20%", duration: 0.5, delay: 0.2 }, 0)
    : tl.fromTo(".career-section", { y: 0 }, { y: 0, duration: 0.5, delay: 0.2 }, 0);
}

// Resize handler: resize renderer/camera and rebuild the scroll animations
// (keeping the pinned "work" ScrollTrigger alive).
function handleResize(renderer, camera, containerRef, model) {
  if (!containerRef.current) return;
  const rect = containerRef.current.getBoundingClientRect();
  const width = rect.width;
  const height = rect.height;
  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  const workST = ScrollTrigger.getById("work");
  ScrollTrigger.getAll().forEach((st) => {
    if (st !== workST) st.kill();
  });
  setupScrollAnimations(model, camera);
  careerAnimation();
}

function Experience() {
  const containerRef = useRef(null);
  const hoverRef = useRef(null);
  const sceneRef = useRef(new Scene());
  const { setLoading } = useLoading();
  const [modelScene, setModelScene] = useState(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // StrictMode (dev) mounts effects twice. These guards make sure the
    // discarded first mount never leaves a second (frozen) character in the
    // shared scene, and that its render loop / listeners are fully torn down.
    let cancelled = false;
    let rafId;
    let onResize;

    const rect = containerRef.current.getBoundingClientRect();
    const size = { width: rect.width, height: rect.height };
    const aspect = size.width / size.height;
    const scene = sceneRef.current;

    const renderer = new WebGLRenderer({
      alpha: true,
      antialias: window.devicePixelRatio < 2,
      powerPreference: "high-performance",
    });
    renderer.setSize(size.width, size.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    containerRef.current.appendChild(renderer.domElement);

    const camera = new PerspectiveCamera(14.5, aspect, 0.1, 1000);
    camera.position.z = 10;
    camera.position.set(0, 13.1, 24.7);
    camera.zoom = 1.1;
    camera.updateProjectionMatrix();

    let mixer;
    let spine006 = null;
    let screenlight = null;
    const clock = new Clock();

    // Lighting rig + HDR environment, with helpers to turn lights on and to
    // drive the point light from the screen's emissive intensity.
    const lights = ((scene) => {
      const dirLight = new DirectionalLight(5007359, 0); // #4c67ff (logo-blue tint)
      dirLight.intensity = 0;
      dirLight.position.set(-0.47, -0.32, -1);
      dirLight.castShadow = true;
      dirLight.shadow.mapSize.width = 1024;
      dirLight.shadow.mapSize.height = 1024;
      dirLight.shadow.camera.near = 0.5;
      dirLight.shadow.camera.far = 50;
      scene.add(dirLight);

      const pointLight = new PointLight(4744447, 0, 100, 3); // #4864ff (logo-blue tint)
      pointLight.position.set(3, 12, 4);
      pointLight.castShadow = true;
      scene.add(pointLight);

      new RGBELoader().setPath("/models/").load("char_enviorment.hdr", (texture) => {
        texture.mapping = EquirectangularReflectionMapping;
        scene.environment = texture;
        scene.environmentIntensity = 0;
        scene.environmentRotation.set(5.76, 85.85, 1);
      });

      const ease = "power2.inOut";
      return {
        setPointLight(mesh) {
          mesh.material.opacity > 0.9
            ? (pointLight.intensity = 20 * mesh.material.emissiveIntensity)
            : (pointLight.intensity = 0);
        },
        turnOnLights() {
          gsap.to(scene, { environmentIntensity: 0.64, duration: 2, ease });
          gsap.to(dirLight, { intensity: 1, duration: 2, ease });
        },
      };
    })(scene);

    const sceneLoader = createLoader((p) => setLoading(p));

    // GLTF + DRACO loader that decrypts and prepares the character model.
    const { loadCharacter } = ((renderer, scene, camera) => {
      const gltfLoader = new GLTFLoader();
      const dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderPath("/draco/");
      gltfLoader.setDRACOLoader(dracoLoader);

      return {
        loadCharacter: () =>
          new Promise(async (resolve, reject) => {
            try {
              const decrypted = await decryptModel("/models/character.enc", "Character3D#@");
              const url = URL.createObjectURL(new Blob([decrypted]));
              gltfLoader.load(
                url,
                async (gltf) => {
                  if (cancelled) {
                    dracoLoader.dispose();
                    return;
                  }
                  const model = gltf.scene;
                  await renderer.compileAsync(model, camera, scene);
                  model.traverse((obj) => {
                    if (obj.isMesh) {
                      const mesh = obj;
                      obj.castShadow = false;
                      obj.receiveShadow = false;
                      mesh.frustumCulled = true;
                      mesh.material &&
                        !Array.isArray(mesh.material) &&
                        (mesh.material.precision = "mediump");
                    }
                  });
                  resolve(gltf);
                  setupScrollAnimations(model, camera);
                  careerAnimation();
                  model.getObjectByName("footR").position.y = 3.36;
                  model.getObjectByName("footL").position.y = 3.36;
                  dracoLoader.dispose();
                },
                undefined,
                (err) => reject(err)
              );
            } catch (err) {
              reject(err);
            }
          }),
      };
    })(renderer, scene, camera);

    loadCharacter().then((gltf) => {
      if (cancelled || !gltf) return;

      // Build the animation controller for the loaded character.
      const character = ((gltf) => {
        const model = gltf.scene;
        const mixer = new AnimationMixer(model);

        if (gltf.animations) {
          const introClip = gltf.animations.find((a) => a.name === "introAnimation");
          const introAction = mixer.clipAction(introClip);
          introAction.setLoop(LoopOnce, 1);
          introAction.clampWhenFinished = true;
          introAction.play();

          ["key1", "key2", "key5", "key6"].forEach((name) => {
            const clip = AnimationClip.findByName(gltf.animations, name);
            if (clip) {
              const action = mixer?.clipAction(clip);
              action.play();
              action.timeScale = 1.2;
            }
          });

          const typingAction = getFilteredAction(gltf, mixer, "typing", typingBones);
          typingAction &&
            (typingAction.enabled = true, typingAction.play(), (typingAction.timeScale = 1.2));
        }

        return {
          mixer,
          startIntro() {
            const introClip = gltf.animations.find((a) => a.name === "introAnimation");
            const introAction = mixer.clipAction(introClip);
            introAction.clampWhenFinished = true;
            introAction.reset().play();
            setTimeout(() => {
              const blinkClip = gltf.animations.find((a) => a.name === "Blink");
              mixer.clipAction(blinkClip).play().fadeIn(0.5);
            }, 2500);
          },
          hover(gltf, el) {
            const browAction = getFilteredAction(gltf, mixer, "browup", eyebrowBones);
            let active = false;
            browAction &&
              (browAction.setLoop(LoopOnce, 1),
              (browAction.clampWhenFinished = true),
              (browAction.enabled = true));
            const onEnter = () => {
              if (browAction && !active) {
                active = true;
                browAction.reset();
                browAction.enabled = true;
                browAction.setEffectiveWeight(4);
                browAction.fadeIn(0.5).play();
              }
            };
            const onLeave = () => {
              if (browAction && active) {
                active = false;
                browAction.fadeOut(0.6);
              }
            };
            if (el) {
              el.addEventListener("mouseenter", onEnter);
              el.addEventListener("mouseleave", onLeave);
              return () => {
                el.removeEventListener("mouseenter", onEnter);
                el.removeEventListener("mouseleave", onLeave);
              };
            }
          },
        };
      })(gltf);

      hoverRef.current && character.hover(gltf, hoverRef.current);
      mixer = character.mixer;
      const model = gltf.scene;
      setModelScene(model);
      scene.add(model);
      spine006 = model.getObjectByName("spine006") || null;
      screenlight = model.getObjectByName("screenlight") || null;

      sceneLoader.loaded().then(() => {
        setTimeout(() => {
          lights.turnOnLights();
          character.startIntro();
        }, 2500);
      });

      onResize = () => handleResize(renderer, camera, containerRef, model);
      window.addEventListener("resize", onResize);
    });

    // --- Mouse / touch parallax on the head ---
    let mouse = { x: 0, y: 0 };
    let smooth = { x: 0.1, y: 0.2 };

    const onMouseMove = (e) => {
      mouse = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };

    let touchTimer;
    const onTouchStart = (e) => {
      const target = e.target;
      touchTimer = setTimeout(() => {
        target?.addEventListener("touchmove", (e) => {
          mouse = {
            x: (e.touches[0].clientX / window.innerWidth) * 2 - 1,
            y: -(e.touches[0].clientY / window.innerHeight) * 2 + 1,
          };
        });
      }, 200);
    };
    const onTouchEnd = () => {
      const set = (x, y, sx, sy) => {
        mouse = { x, y };
        smooth = { x: sx, y: sy };
      };
      setTimeout(() => {
        set(0, 0, 0.03, 0.03);
        setTimeout(() => set(0, 0, 0.1, 0.2), 1000);
      }, 2000);
    };

    document.addEventListener("mousemove", onMouseMove);
    const landingDiv = document.getElementById("landingDiv");
    landingDiv &&
      (landingDiv.addEventListener("touchstart", onTouchStart),
      landingDiv.addEventListener("touchend", onTouchEnd));

    const applyHeadParallax = (head, mx, my, sx, sy, lerp) => {
      if (!head) return;
      if (window.scrollY < 200) {
        const sixth = Math.PI / 6;
        head.rotation.y = lerp(head.rotation.y, mx * sixth, sx);
        const lo = -0.3;
        const hi = 0.4;
        head.rotation.x = lerp(
          head.rotation.x,
          my > lo ? (my < hi ? -my - 0.5 * sixth : -sixth - 0.5 * sixth) : -lo - 0.5 * sixth,
          sy
        );
      } else if (window.innerWidth > 1024) {
        head.rotation.x = lerp(head.rotation.x, -0.4, 0.03);
        head.rotation.y = lerp(head.rotation.y, -0.3, 0.03);
      }
    };

    const renderLoop = () => {
      rafId = requestAnimationFrame(renderLoop);
      if (spine006) {
        applyHeadParallax(spine006, mouse.x, mouse.y, smooth.x, smooth.y, MathUtils.lerp);
        lights.setPointLight(screenlight);
      }
      const delta = clock.getDelta();
      mixer && mixer.update(delta);
      renderer.render(scene, camera);
    };
    renderLoop();

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(touchTimer);
      scene.clear();
      renderer.dispose();
      onResize && window.removeEventListener("resize", onResize);
      containerRef.current && containerRef.current.removeChild(renderer.domElement);
      landingDiv &&
        (document.removeEventListener("mousemove", onMouseMove),
        landingDiv.removeEventListener("touchstart", onTouchStart),
        landingDiv.removeEventListener("touchend", onTouchEnd));
    };
  }, []);

  return (
    <div className="character-container">
      <div className="character-model" ref={containerRef}>
        <div className="character-hover" ref={hoverRef} />
      </div>
    </div>
  );
}

export default function Character() {
  return <Experience />;
}
