const W2W_GROUP_NOTES = {
  Module_1_Intake_Sorting: 'This group contains the modeled food-waste receiving, sorting, and transfer geometry. Its component names indicate the intended intake sequence; the model does not establish feed capacity or operating duty.',
  Module_2_Waste_Preparation: 'This group contains modeled size-reduction, mixing, and slurry-transfer components. Equipment sizing and the preparation method require engineering validation.',
  Module_3_Anaerobic_Digestion: 'This group contains the modeled digester vessel and related access, mixing, sensing, and relief geometry. Operating conditions and vessel ratings are not verified by the visualization.',
  Module_4_Biogas_Cleaning: 'This group contains named gas-conditioning equipment. The treatment sequence is a concept; media, removal performance, pressure, and fuel-quality targets are unverified.',
  Module_5_CHP_Generation: 'This group contains named engine-generator, electrical, cooling, and heat-recovery geometry. No output, efficiency, emissions, or interconnection rating is verified.',
  Interconnecting_Pipes: 'Named pipes and transfer components connect parts of the process train. Routing and line specifications remain subject to detailed design.',
  Digestate_Collection: 'This group shows a separate digestate storage and discharge route. Digestate quality, storage suitability, and its permitted destination are not established.',
  Main_Support_Frame: 'This group contains modeled skid and support-frame geometry. Structural capacity, material grade, lifting points, and anchorage require engineering review.',
  Electrical_Connections: 'This group shows electrical and thermal interface geometry. Electrical protection, voltage, interconnection, and heat-loop requirements are not specified here.'
};
const W2W_PART_NOTES = [
  ['Receiving_Hopper','Receives the separated organic feed before sorting. Hopper capacity and loading method are not specified.'],
  ['Safety_Grate','A grate is modeled over the receiving area; guarding and access requirements need a safety review.'],
  ['Sorting_Conveyor_Table','Provides a modeled surface for inspecting and sorting incoming material.'],
  ['Reject_Material_Bin','Represents a collection point for contaminants removed from the feed.'],
  ['Discharge_Chute','Transfers material between modeled handling areas.'],
  ['Macerator_Grinder','Represents feed size-reduction equipment; throughput and particle-size targets are unspecified.'],
  ['Grinder_Drive_Motor','Drive component associated with the modeled grinder; motor duty is not rated.'],
  ['Slurry_Mixing_Tank','Holds and mixes prepared feed in the modeled preparation group; volume and mixing duty are unverified.'],
  ['Slurry_Transfer_Pump','Represents transfer of prepared slurry toward digestion; flow and head are unspecified.'],
  ['Digester_Vessel','Main modeled vessel in the anaerobic digestion group; working volume and pressure rating are not verified here.'],
  ['Agitator_Motor_and_Drive','Represents the digester mixing drive; power and mixing performance are unspecified.'],
  ['Inspection_Ports_and_Manways','Provides modeled access openings for inspection and maintenance; access design needs review.'],
  ['SightGlass_Window','A modeled viewing port; pressure and process suitability are unverified.'],
  ['Temperature_Sensor_RTD','Represents a temperature measurement point; instrumentation range and controls are unspecified.'],
  ['Pressure_Relief_Assembly','Represents pressure-relief hardware; set pressure and safety design are not specified.'],
  ['Moisture_Separator_Chiller','Represents moisture-condensation equipment in the gas-conditioning group; gas dew point performance is not rated.'],
  ['H2S_Biological_Scrubber_Tower','Represents a biogas treatment tower; media, removal rate, and operating conditions are unverified.'],
  ['Coalescing_Filter_Housing','Represents particulate or liquid-aerosol filtration hardware; filtration rating is unspecified.'],
  ['Gas_Booster_and_FlowMeter','Represents gas movement and measurement components; pressure and flow ratings are not provided.'],
  ['Digital_Gas_Flow_Meter','Represents a biogas measurement instrument; range and accuracy are unspecified.'],
  ['Biogas_Engine_Block','Represents the engine in the CHP concept; fuel compatibility and power rating require manufacturer data.'],
  ['Synchronous_Alternator','Represents the generator coupled to the engine; electrical ratings are not supplied.'],
  ['Cooling_Radiator','Represents engine cooling equipment; heat-rejection duty is unspecified.'],
  ['Exhaust_Heat_Exchanger','Represents an exhaust heat-recovery interface; thermal output and operating limits are not rated.'],
  ['Electrical_Control_Cabinet','Represents an electrical controls enclosure; protection and interconnection design are not provided.'],
  ['Touchscreen_HMI_Display','Represents a human-machine interface location; control functions are not defined by the model.'],
  ['Emergency_Stop_Button','Represents an emergency-stop control point; safety circuit design requires qualified review.'],
  ['Status_Beacon_Tower','Represents a status indicator location; alarm logic is not specified.'],
  ['Digestate_Storage_Tote_Tank','Represents collection storage for digestate. Material compatibility and storage volume require validation.'],
  ['Digestate_Tank_Protective_Cage','Represents a protective structure around digestate storage; structural rating is unspecified.'],
  ['Digestate_Discharge_Pipeline','Represents the separate digestate outlet route.'],
  ['Transfer_Chute_M1_to_M2','Transfers incoming material from the intake group toward preparation.'],
  ['Slurry_Pipeline_M2_to_M3','Represents the prepared-feed route from waste preparation to the digester.'],
  ['Biogas_Pipeline_M3_to_M4','Represents the raw-biogas route from the digester toward gas conditioning.'],
  ['Clean_Biogas_Pipeline_M4_to_M5','Represents conditioned biogas delivery toward the CHP group.'],
  ['Grid_Power_Cable_Feed','Represents an electrical output interface; grid connection design is unspecified.'],
  ['District_Heating_Supply_Return','Represents a thermal supply/return interface; useful heat demand and ratings are not established.'],
  ['Skid_Frame','Represents a supporting skid section; material grade and structural capacity are unverified.'],
  ['Enclosure_Frame','Represents a frame around modeled intake equipment; guarding and structural details require review.'],
  ['Acoustic_Enclosure','Represents an equipment enclosure; sound attenuation is not established by its geometry.'],
  ['Conditioning_Skid_Frame','Represents a support frame for modeled gas-conditioning equipment.'],
  ['Structural_Support_Frame','Represents supports around modeled process equipment; design loads are unspecified.'],
  ['Internal_Gas_Piping','Represents gas piping within the conditioning group; material, pressure class, and joining details are not provided.']
];
function w2wPartNote(name, groupName) {
  const match=W2W_PART_NOTES.find(([token])=>name.includes(token));
  const role=match?match[1]:'Part in the '+groupName+' system group.';
  return role+' Confirm detailed specifications during engineering design.';
}

class Waste2WattsExplorer {
  constructor(root, data, options = {}) {
    this.root = root;
    this.data = data;
    this.options = options;
    this.groups = {};
    this.meshes = {};
    this.selected = null;
    this.explode = 0;
    this.spin = false;
    this.wire = false;
    this.flow = false;
    this.flowStarted = 0;
    this.flowSequence = [];
    this.digestateFlowMesh = null;
    this.visibleGroups = new Set(Object.keys(data.moduleMapping));
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.init();
  }
  init() {
    const canvasHost = this.root.querySelector('.viewer-canvas');
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0a1510);
    this.scene.environment = this.createStudioEnvironment();
    const w = canvasHost.clientWidth || 800, h = canvasHost.clientHeight || 520;
    this.camera = new THREE.PerspectiveCamera(36, w / h, 10, 50000);
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h);
    if (THREE.NoToneMapping !== undefined) this.renderer.toneMapping = THREE.NoToneMapping;
    if (THREE.sRGBEncoding !== undefined) this.renderer.outputEncoding = THREE.sRGBEncoding;
    this.renderer.toneMappingExposure = 1;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    canvasHost.appendChild(this.renderer.domElement);
    this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = .07;
    this.controls.minDistance = 1200;
    this.controls.maxDistance = 19000;
    this.controls.maxPolarAngle = Math.PI * .49;
    this.target = new THREE.Vector3(4050, 1520, -1100);
    this.controls.target.copy(this.target);
    this.scene.add(new THREE.HemisphereLight(0xe1f2df, 0x10180f, .5));
    const key = new THREE.DirectionalLight(0xfff4df, .42); key.position.set(-3600, 7600, 4600); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.camera.left=-6500;key.shadow.camera.right=6500;key.shadow.camera.top=6500;key.shadow.camera.bottom=-6500;this.scene.add(key);
    const fill = new THREE.DirectionalLight(0xb4ed9a, .08); fill.position.set(6500, 4200, -5800); this.scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffd28c, .03); rim.position.set(1800, 5200, 6500); this.scene.add(rim);
    const grid = new THREE.GridHelper(11500, 46, 0x39523d, 0x26382b); grid.position.set(4050, 0, -1100); this.scene.add(grid);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(18000, 13000), new THREE.MeshStandardMaterial({ color: 0x151d16, roughness: .72, metalness: .12 })); ground.rotation.x = -Math.PI / 2; ground.position.y = -12; ground.receiveShadow = true; this.scene.add(ground);
    this.build();
    const flowNames=['Transfer_Chute_M1_to_M2','Slurry_Pipeline_M2_to_M3','Biogas_Pipeline_M3_to_M4','Clean_Biogas_Pipeline_M4_to_M5'];
    this.flowSequence=flowNames.map(name=>this.meshes[name]).filter(Boolean);
    this.digestateFlowMesh=this.meshes.Digestate_Discharge_Pipeline||null;
    this.bind(); this.preset('iso'); this.resizeObserver = new ResizeObserver(() => this.resize()); this.resizeObserver.observe(canvasHost); this.animate();
  }
  createStudioEnvironment() {
    const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=512;const ctx=canvas.getContext('2d');
    const g=ctx.createLinearGradient(0,0,0,512);g.addColorStop(0,'#c5cfb9');g.addColorStop(.34,'#6c765f');g.addColorStop(.62,'#343b2c');g.addColorStop(1,'#171a12');ctx.fillStyle=g;ctx.fillRect(0,0,1024,512);
    for(const [x,y,w,h,c] of [[80,54,210,10,'#fff0cf'],[385,75,190,8,'#edf2dc'],[700,48,245,12,'#ffe1ae'],[190,165,8,145,'#a9b593'],[515,148,7,190,'#b4c69c'],[825,160,9,130,'#b6c0a7']]){ctx.fillStyle=c;ctx.shadowColor=c;ctx.shadowBlur=18;ctx.fillRect(x,y,w,h);ctx.shadowBlur=0;}
    const texture=new THREE.CanvasTexture(canvas);texture.mapping=THREE.EquirectangularReflectionMapping;texture.needsUpdate=true;return texture;
  }
  computeCreasedNormals(geometry, creaseDegrees = 50) {
    const position=geometry.attributes.position, faceNormals=[], vertexFaces=new Map(), keys=[];
    const keyAt=i=>`${Math.round(position.getX(i)*1000)}:${Math.round(position.getY(i)*1000)}:${Math.round(position.getZ(i)*1000)}`;
    for(let i=0;i<position.count;i+=3){
      const a=new THREE.Vector3().fromBufferAttribute(position,i),b=new THREE.Vector3().fromBufferAttribute(position,i+1),c=new THREE.Vector3().fromBufferAttribute(position,i+2);
      const normal=b.sub(a).cross(c.sub(a)).normalize();faceNormals.push(normal);
      for(let j=0;j<3;j++){const vi=i+j,key=keyAt(vi);keys[vi]=key;if(!vertexFaces.has(key))vertexFaces.set(key,[]);vertexFaces.get(key).push(normal);}
    }
    const threshold=Math.cos(creaseDegrees*Math.PI/180),normals=new Float32Array(position.count*3);
    for(let i=0;i<position.count;i++){const face=faceNormals[Math.floor(i/3)],sum=new THREE.Vector3();for(const candidate of vertexFaces.get(keys[i]))if(face.dot(candidate)>=threshold)sum.add(candidate);sum.normalize();normals[i*3]=sum.x;normals[i*3+1]=sum.y;normals[i*3+2]=sum.z;}
    geometry.setAttribute('normal',new THREE.BufferAttribute(normals,3));
  }
  build() {
    const { vertices, components, materials, moduleMapping } = this.data;
    for (const key of Object.keys(moduleMapping)) { const group = new THREE.Group(); group.name = key; this.scene.add(group); this.groups[key] = group; }
    const ownership = new Map();
    for (const [key, info] of Object.entries(moduleMapping)) for (const name of info.components || []) ownership.set(name, key);
    for (const [name, component] of Object.entries(components)) {
      const groupKey = ownership.get(name) || 'Main_Support_Frame';
      const group = this.groups[groupKey]; if (!group || !component.indices?.length) continue;
      const positions = new Float32Array(component.indices.length * 3);
      for (let i=0;i<component.indices.length;i++) { const n=component.indices[i]*3; positions[i*3]=vertices[n]; positions[i*3+1]=vertices[n+2]; positions[i*3+2]=-vertices[n+1]; }
      const geometry = new THREE.BufferGeometry(); geometry.setAttribute('position', new THREE.BufferAttribute(positions,3)); this.computeCreasedNormals(geometry);
      const rgb = materials[component.mat] || [0.63,0.7,0.65];
      const color = new THREE.Color(rgb[0],rgb[1],rgb[2]).convertSRGBToLinear();
      const spread=Math.max(rgb[0],rgb[1],rgb[2])-Math.min(rgb[0],rgb[1],rgb[2]);
      const neutralMetal=spread<.16;
      const mesh = new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color,roughness:neutralMetal ? .38 : .48,metalness:neutralMetal ? .16 : .025,envMapIntensity:.22,side:THREE.DoubleSide}));
      mesh.name=name; mesh.userData={component:name,group:groupKey,base:color.clone()}; mesh.castShadow=true; mesh.receiveShadow=true; group.add(mesh); this.meshes[name]=mesh;
    }
  }
  bind() {
    this.root.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click',()=>this.preset(b.dataset.view)));
    this.root.querySelector('[data-spin]').addEventListener('click',e=>{this.spin=!this.spin;e.currentTarget.classList.toggle('active',this.spin);e.currentTarget.setAttribute('aria-pressed',String(this.spin));});
    this.root.querySelector('[data-flow]').addEventListener('click',e=>{this.flow=!this.flow;this.flowStarted=performance.now();this.root.toggleAttribute('data-flow-active',this.flow);e.currentTarget.classList.toggle('active',this.flow);e.currentTarget.setAttribute('aria-pressed',String(this.flow));this.root.querySelector('[data-flow-status]').textContent=this.flow?'CONCEPT FLOW / BIOGAS TO CHP Â· DIGESTATE SEPARATE':'FLOW SIMULATION / PAUSED';if(!this.flow)this.applyHighlight();});
    this.root.querySelector('[data-wire]').addEventListener('click',e=>{this.wire=!this.wire;Object.values(this.meshes).forEach(m=>m.material.wireframe=this.wire);e.currentTarget.classList.toggle('active',this.wire);e.currentTarget.setAttribute('aria-pressed',String(this.wire));});
    this.root.querySelector('[data-reset]').addEventListener('click',()=>{this.explode=0;this.root.querySelector('[data-explode]').value=0;this.setExplode(0);this.spin=false;this.flow=false;this.root.removeAttribute('data-flow-active');this.root.querySelector('[data-flow-status]').textContent='FLOW SIMULATION / PAUSED';this.wire=false;Object.values(this.groups).forEach(group=>group.visible=true);Object.values(this.meshes).forEach(mesh=>{mesh.visible=true;mesh.material.wireframe=false;});this.root.querySelectorAll('[data-group-visibility]').forEach(button=>{button.classList.add('active');button.setAttribute('aria-pressed','true');});for(const selector of ['[data-spin]','[data-wire]','[data-flow]']){const button=this.root.querySelector(selector);button.classList.remove('active');button.setAttribute('aria-pressed','false');}this.clear();this.preset('iso');});
    this.root.querySelector('[data-fullscreen]').addEventListener('click',()=>{if(!document.fullscreenElement)this.root.requestFullscreen?.();else document.exitFullscreen?.();});
    this.root.querySelector('[data-explode]').addEventListener('input',e=>this.setExplode(Number(e.currentTarget.value)));
    this.root.querySelectorAll('[data-module]').forEach(b=>b.addEventListener('click',()=>this.selectGroup(b.dataset.module)));
    this.root.querySelectorAll('[data-group-visibility]').forEach(b=>b.addEventListener('click',()=>this.toggleGroup(b.dataset.groupVisibility,b)));
    const canvas=this.renderer.domElement;
    canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();this.pointer.x=((e.clientX-r.left)/r.width)*2-1;this.pointer.y=-((e.clientY-r.top)/r.height)*2+1;});
    canvas.addEventListener('click',()=>{this.raycaster.setFromCamera(this.pointer,this.camera);const hits=this.raycaster.intersectObjects(Object.values(this.meshes),false).filter(hit=>hit.object.visible&&hit.object.parent.visible);if(hits.length)this.selectComponent(hits[0].object.name);});
  }
  resize() { const host=this.root.querySelector('.viewer-canvas'), w=host.clientWidth, h=host.clientHeight; if(!w||!h)return; this.camera.aspect=w/h;this.camera.updateProjectionMatrix();this.renderer.setSize(w,h); }
  preset(view) {
    const positions={iso:[-2300,5000,5000],front:[-13000,4000,0],rear:[17100,4500,0],left:[4050,4200,12000],right:[4050,4200,-12000],top:[4050,15000,-1100]};
    this.camera.position.set(...(positions[view]||positions.iso));this.controls.target.copy(this.target);this.controls.update();
    this.root.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===view));
  }
  setExplode(value) {
    this.explode=value; const d=value;
    const offsets={Module_1_Intake_Sorting:[-2*d,0,0],Module_2_Waste_Preparation:[-d,0,0],Module_3_Anaerobic_Digestion:[0,0,0],Module_4_Biogas_Cleaning:[d,0,0],Module_5_CHP_Generation:[2*d,0,0],Digestate_Collection:[0,0,1.15*d],Interconnecting_Pipes:[0,0,-.2*d],Main_Support_Frame:[0,-.12*d,0],Electrical_Connections:[2.25*d,.1*d,0]};
    for(const [key,group] of Object.entries(this.groups)){const p=offsets[key]||[0,0,0];group.position.set(...p);}
    const out=this.root.querySelector('[data-explode-readout]');if(out)out.textContent=`${Math.round(value/6)}%`;
  }
  selectGroup(key) { this.selected=key; this.applyHighlight(); const info=this.data.moduleMapping[key]; if(!info)return; this.root.querySelectorAll('[data-module]').forEach(b=>b.classList.toggle('active',b.dataset.module===key)); this.showInfo(info.name,W2W_GROUP_NOTES[key]||'Named component group in the supplied assembly.',`${(info.components||[]).length} named components`,key); this.renderComponents(key); this.presetForGroup(key); }
  focusObject(object) { const bounds=new THREE.Box3().setFromObject(object);if(bounds.isEmpty())return;const center=bounds.getCenter(new THREE.Vector3()),size=bounds.getSize(new THREE.Vector3());const direction=this.camera.position.clone().sub(this.controls.target).normalize();const distance=Math.max(size.x,size.y,size.z)*1.8;this.controls.target.copy(center);this.camera.position.copy(center).add(direction.multiplyScalar(Math.max(900,distance)));this.controls.update(); }
  presetForGroup(key) { const views={Module_1_Intake_Sorting:'front',Module_2_Waste_Preparation:'front',Module_3_Anaerobic_Digestion:'iso',Module_4_Biogas_Cleaning:'rear',Module_5_CHP_Generation:'rear',Digestate_Collection:'rear'};this.preset(views[key]||'iso');this.focusObject(this.groups[key]); }
  selectComponent(name) { const mesh=this.meshes[name]; if(!mesh)return; this.selected=mesh.userData.group;this.applyHighlight(name);const info=this.data.moduleMapping[this.selected];this.root.querySelectorAll('[data-module]').forEach(b=>b.classList.toggle('active',b.dataset.module===this.selected));this.renderComponents(this.selected,name);this.showInfo(name.replaceAll('_',' '),w2wPartNote(name,info?.name||'assembly'),info?.name||'Assembly component',this.selected);this.focusObject(mesh); }
  renderComponents(key,selected) { const box=this.root.querySelector('[data-component-list]'),info=this.data.moduleMapping[key];box.innerHTML=(info?.components||[]).map(name=>`<div class="component-row"><button type="button" class="component-button${name===selected?' selected':''}" data-component="${name}">${name.replaceAll('_',' ')}</button><input type="checkbox" checked data-component-visible="${name}" aria-label="Show ${name.replaceAll('_',' ')}"></div>`).join('');box.querySelectorAll('[data-component]').forEach(b=>b.addEventListener('click',()=>this.selectComponent(b.dataset.component)));box.querySelectorAll('[data-component-visible]').forEach(toggle=>toggle.addEventListener('change',()=>{const mesh=this.meshes[toggle.dataset.component];if(mesh)mesh.visible=toggle.checked;})); }
  toggleGroup(key,button) { const group=this.groups[key];if(!group)return;group.visible=!group.visible;if(group.visible)this.visibleGroups.add(key);else this.visibleGroups.delete(key);button.classList.toggle('active',group.visible);button.setAttribute('aria-pressed',String(group.visible)); }
  applyHighlight(component) { for(const [name,mesh] of Object.entries(this.meshes)){const selected=component?name===component:(this.selected?mesh.userData.group===this.selected:false);mesh.userData.isHighlighted=selected;mesh.material.emissive.setHex(selected?0x2a542e:0x000000);mesh.material.emissiveIntensity=selected ? .45 : 0;mesh.material.opacity=this.selected?(mesh.userData.group===this.selected?1:.28):1;mesh.material.transparent=!!this.selected&&mesh.userData.group!==this.selected;} }
  showInfo(title,text,count,key) { const info=this.root.querySelector('[data-inspector]');info.querySelector('h3').textContent=title;info.querySelector('[data-description]').textContent=text;info.querySelector('[data-count]').textContent=count||'Assembly overview';info.querySelector('[data-id]').textContent=key||'SUPPLIED CAD ASSEMBLY'; }
  clear() { this.selected=null;this.applyHighlight();this.root.querySelectorAll('[data-module]').forEach(b=>b.classList.remove('active'));this.root.querySelector('[data-component-list]').innerHTML='';this.showInfo('Waste2Watts Ã‚Â· complete assembly','Explore the supplied component geometry. Select a named stage or click a part in the model to inspect it.','48 named components','SUPPLIED CAD ASSEMBLY'); }
  animate() {
    requestAnimationFrame(()=>this.animate());
    if(this.spin)this.camera.position.sub(this.controls.target).applyAxisAngle(new THREE.Vector3(0,1,0),.0015).add(this.controls.target);
    if(this.flow&&this.flowSequence.length){
      const cycle=((performance.now()-this.flowStarted)/1000)%4.25,step=.58,duration=.96;
      for(let i=0;i<this.flowSequence.length;i++){
        const phase=(cycle-i*step)/duration;
        const pulse=phase>=0&&phase<=1?Math.pow(Math.sin(phase*Math.PI),.8)*1.95:0;
        const mesh=this.flowSequence[i],selected=mesh.userData.isHighlighted;
        mesh.material.emissive.setHex(pulse>0?0xcfff55:selected?0x2a542e:0x000000);
        mesh.material.emissiveIntensity=Math.max(pulse,selected?.45:0);
      }
      if(this.digestateFlowMesh){
        const phase=(cycle-3.18)/.9,pulse=phase>=0&&phase<=1?Math.pow(Math.sin(phase*Math.PI),.8)*1.45:0;
        const mesh=this.digestateFlowMesh,selected=mesh.userData.isHighlighted;
        mesh.material.emissive.setHex(pulse>0?0x6be4c2:selected?0x2a542e:0x000000);
        mesh.material.emissiveIntensity=Math.max(pulse,selected?.45:0);
      }
    }
    this.controls.update();this.renderer.render(this.scene,this.camera);
  }
}

document.addEventListener('DOMContentLoaded',()=>{
  const root=document.querySelector('#assembly-explorer');
  if(!root||!window.Waste2WattsCADData||!window.THREE)return;
  try{window.w2wExplorer=new Waste2WattsExplorer(root,window.Waste2WattsCADData);}catch(error){console.error('Waste2Watts model could not initialize',error);const host=root.querySelector('.viewer-canvas');host.innerHTML='<p style="padding:24px;color:#fff">The interactive viewer could not load in this browser. The supplied assembly renders remain available on this page.</p>';}
});


