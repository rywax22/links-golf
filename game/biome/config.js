(()=>{
const flags=['useEnhancedRough','useLayeredBunkerLips','useStraightCorridor','useCartPathSpline','useOuterNatureFill']
const query=new URLSearchParams(location.search)
window.CourseBiomeConfig={}
for(const [courseId,biomeName,vegetationDensity,treeLineDensity,rootBaseHex] of [
 ['cv','wooded parkland',.79,.78,'#685339'],['ar','parkland pines',.74,.68,'#765e3d'],['bh','Florida parkland',.52,.29,'#978562'],['sh','coastal dunes',.36,.03,'#b29a69'],['sa','coastal links',.28,0,'#978158']
]){
 const coastal=biomeName.startsWith('coastal')
 const cfg={courseId,biomeName,holeCount:18,fairwayWidthMeters:36,clearBufferMeters:10,windDirectionVec2:[.8,.6],roughHeightMeters:.24,roughLayerCount:6,bunkerLipHeightMeters:.55,
 sandTintHex:coastal?'#efd7b1':'#fff6e9',roughTintDryHex:coastal?'#bea05b':'#a49754',roughTintLushHex:coastal?'#727634':'#537333',rootBaseHex,
 naturalCoverageRules:{vegetationDensity,maxVegetatedSlopeDegrees:31,preserveNaturalOpenings:true,treeLineDensity},
 textureSlots:{grassSide:null,roughMat:null,lipSod:null,sand:null,cartPath:null,ground:null,scrub:null,treeSide:null,canopy:null}}
 for(const flag of flags)cfg[flag]=query.get(flag)==='1'
 window.CourseBiomeConfig[courseId]=cfg
}
window.Biome89={flags}
})()
