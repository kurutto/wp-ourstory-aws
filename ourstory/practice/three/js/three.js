import * as THREE from "three";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.175.0/examples/jsm/controls/OrbitControls.js";

// --- シーン、カメラ、レンダラー ---
const scene = new THREE.Scene(); //Scene = 3D空間の箱
const camera = new THREE.PerspectiveCamera(
  75, //視野角（FOV）:カメラが上下に見る角度の広さ
  16 / 9, //アスペクト比:画面の横幅と縦幅の比率
  0.1, //ニアクリップ面:カメラからどれくらい近い位置から描画するか
  1000 //ファークリップ面:カメラからどれくらい遠い位置まで描画するか
);
camera.position.z = 5; //カメラのZ位置を5に設定(0,0,0が立方体の位置)

const renderer = new THREE.WebGLRenderer({ antialias: true }); //WebGLRenderer = 描画装置
const container = document.getElementById("c-canvas-container");
renderer.setSize(container.offsetWidth, (container.offsetWidth * 9) / 16);
container.appendChild(renderer.domElement);
renderer.setClearColor(0x20232a); //16進数で色を指定

// --- ライト ---
const light = new THREE.DirectionalLight(0xffffff, 1); // DirectionalLight = 太陽光のような光源 0xffffff = 白色 1 = 光の強さ
light.position.set(5, 10, 7); // 光源の位置を設定
scene.add(light); // シーンに光源を追加

// --- 立方体メッシュ ---
const geometry = new THREE.BoxGeometry(); //BoxGeometry() = 立方体の形状を作成
const material = new THREE.MeshStandardMaterial({ color: 0x44aa88 }); //MeshStandardMaterial = ライトの影響を受ける質感
const cube = new THREE.Mesh(geometry, material); //Mesh = 形状と質感を組み合わせてメッシュを作成
scene.add(cube); // シーンに立方体メッシュを追加

// --- OrbitControlsでマウスやタッチ操作を可能に ---
const controls = new OrbitControls(camera, renderer.domElement); //OrbitControls =マウスやタッチでカメラを操作するための補助クラス
controls.enableDamping = true; // 操作を滑らかに
controls.dampingFactor = 0.05; // 操作の滑らかさ
controls.enablePan = true; // 平行移動も可能
controls.enableZoom = true; // ズームも可能

// --- アニメーションループ ---
function animate() {
  requestAnimationFrame(animate);
  //画面のリフレッシュレート（通常60fps）に合わせて呼ばれる、タブが非表示のときは自動で停止
  //setInterval や setTimeout を使うと：フレームが不安定になりやすい、ブラウザーの最適化が効かない、別のタブが非表示のときも無駄に動く

  // 自動回転
  cube.rotation.x += 0.01; //自動で立方体を回転
  cube.rotation.y += 0.01; //自動で立方体を回転

  controls.update(); // ユーザー操作を反映
  renderer.render(scene, camera); //JavaScriptで3D空間を作るだけ なので、実際に画面に表示するには レンダラー が必要 camera = どの視点から描画するかを決める 視点（カメラ）
}
animate();

// --- ウィンドウリサイズ対応 ---
window.addEventListener("resize", () => {
  //camera.aspect = window.innerWidth / window.innerHeight;
  //camera.updateProjectionMatrix();
  /* updateProjectionMatrix() = カメラの投影行列（Projection Matrix）を再計算する命令
            Three.js は 3D空間の座標を スクリーン(2D)に映すために変換する必要がある
            この変換に使われるのが Projection Matrix（投影行列）
            3D座標 → 2D座標
            パースペクティブカメラの場合は奥行きの遠近感も計算される
            カメラのパラメータ（FOV、アスペクト比、near、far）を変えたら
            → この行列も再計算する必要がある
            → camera.updateProjectionMatrix() を呼ぶ */
  renderer.setSize(window.innerWidth, (window.innerWidth * 9) / 16);
});
