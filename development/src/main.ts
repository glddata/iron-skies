import {
  Breakneck,
  LEGS,
  GATES,
  gateLayout,
  desiredSpeed,
  timeString,
  bestKey,
  METRES,
  COURSE_LENGTH,
  COURSE_SCALE,
  ESCAPE_DISTANCE,
  INTERCEPT_START,
  TAG_TIME,
  BARRIERS,
  barrierLayout,
} from './breakneck';
import { BreakneckArt } from './breakneck-art';
import { Director, phase, health, modes, type Role } from './director';
import { DriveRig, silhouette } from './strike';
import { Ocean } from './ocean';
import { Fleet, type Station } from './fleet';
import { Tide } from './tide';
import { coreWindow } from './pursuit';
import { Mission, canOffer, relayWindow, checks, type Skill } from './mission';
import { Sweep, armour } from './sweep';
import { WardenArt } from './warden-art';
import { Rival } from './rook';
import { rookFighter } from './rook-art';
import { Pursuit, finishAt, escapeAt } from './pursuit';
import { Arsenal, batteryFor, mounts } from './arsenal';
import { Crossfire, eligible, passes } from './crossfire';
import { CatchArt } from './catch-art';
import { Fireballs } from './fireball';
import { Wreckage } from './wreckage';
import { bindFlightButtons } from './touch';
import { Wake } from './wake';
import { Lighting } from './lighting';
import { sunlight } from './sunlight';
import { FlightLinkage } from './airframe';
import { wallLimit } from './canyon-profile';
import { Reactor, ramContact } from './reactor';
import { ShieldRig } from './shield-rig';
import { Powerplant } from './powerplant';
import { Aftermath } from './aftermath';
import { Foundry } from './foundry';
import { skyTime } from './atmosphere';
import { Forge } from './forge';
import { ForgeArt } from './forge-art';
import { finishSurfaces, terrainScroll } from './surfaces';
import * as T from 'three';
import './style.css';
import { FlightFeedback } from './feedback';
import { ArcadeAudio } from './audio';
import {
  TwilightSky,
  FlightTrails,
  BurstPool,
  CameraJuice,
  ProjectileBatch,
  ImpactShimmer,
  CYBER,
} from './visuals';
import { makeMaterials } from './materials';
import { CraftFactory, animateSurfaces, updateDamageParts } from './assets';
import { CanyonWorld } from './canyon';
import { ROUTE, gateX, containingGate, crossGate, type RouteSide } from './routes';
import {
  TRAINING_STEPS,
  advanceTraining,
  trainingCanDamage,
  type TrainingStep,
  type TrainingEvent,
} from './tutorial';
import { cannonCooldown, CombatEconomy, LOOP, limitAim, type Action } from './combat';
import { updateAimImpl, padImpl, joyMoveImpl, refreshSoundImpl } from './runtime-input';
import {
  seaPanelImpl,
  stuntImpl,
  announceImpl,
  projectImpl,
  updateTrainingImpl,
  aceHudImpl,
  badgeImpl,
  flightPanelImpl,
  reportImpl,
  updateHUDImpl,
  chasePanelImpl,
  chaseLabelsImpl,
  transmitImpl,
} from './runtime-hud';
import {
  theatreImpl,
  selectModeImpl,
  clearCombatImpl,
  setStateImpl,
  resetImpl,
  finishImpl,
  finishChaseImpl,
} from './runtime-state';
import {
  deckHitImpl,
  stationImpl,
  navalKillImpl,
  retireFleetImpl,
  broadsideImpl,
  fleetTickImpl,
  fleetViewImpl,
} from './runtime-naval';
import {
  clearLaserImpl,
  laserAttackImpl,
  sortieImpl,
  attackRunImpl,
  combatDirectorImpl,
  spawnEnemyImpl,
  deployRookImpl,
  leaveRookImpl,
  flyRookImpl,
  runTrainImpl,
  convoySmokeImpl,
  firstPassImpl,
  escortFlightImpl,
  batteryFireImpl,
} from './runtime-encounters';
import {
  returnTargetImpl,
  sendReturnImpl,
  fxImpl,
  ringImpl,
  chimeImpl,
  addBoostImpl,
  nearMissImpl,
  perfectRollImpl,
  flashEnemyImpl,
  restoreEnemyImpl,
  hurtImpl,
  launchWarheadImpl,
  shootImpl,
  enemyFireImpl,
  hitPlayerImpl,
  rollStartImpl,
} from './runtime-combat';
import {
  startTrainingImpl,
  trainImpl,
  clearForkImpl,
  gateFrameImpl,
  chooseUpgradeImpl,
  applyRouteImpl,
  updateForkImpl,
  visualForkImpl,
} from './runtime-route';
import { chaseWaveImpl, chaseSceneryImpl } from './runtime-breakneck';
import { playImpl, sceneryImpl, visualImpl } from './runtime-frame';
// Live runtime bindings: getters preserve initialisation order and avoid shadow state.
const runtime = {
  get $(): typeof $ {
    return $;
  },
  get ace(): typeof ace {
    return ace;
  },
  get aceHud(): typeof aceHud {
    return aceHud;
  },
  get addBoost(): typeof addBoost {
    return addBoost;
  },
  get aftermath(): typeof aftermath {
    return aftermath;
  },
  get aimDirection(): typeof aimDirection {
    return aimDirection;
  },
  get aimHit(): typeof aimHit {
    return aimHit;
  },
  get aimLimited(): typeof aimLimited {
    return aimLimited;
  },
  set aimLimited(value: typeof aimLimited) {
    aimLimited = value;
  },
  get aimPlane(): typeof aimPlane {
    return aimPlane;
  },
  get aimPoint(): typeof aimPoint {
    return aimPoint;
  },
  get aimRaycaster(): typeof aimRaycaster {
    return aimRaycaster;
  },
  get aimSource(): typeof aimSource {
    return aimSource;
  },
  set aimSource(value: typeof aimSource) {
    aimSource = value;
  },
  get announce(): typeof announce {
    return announce;
  },
  get applyRoute(): typeof applyRoute {
    return applyRoute;
  },
  get arcadeAudio(): typeof arcadeAudio {
    return arcadeAudio;
  },
  get attackRun(): typeof attackRun {
    return attackRun;
  },
  get award(): typeof award {
    return award;
  },
  get badge(): typeof badge {
    return badge;
  },
  get bank(): typeof bank {
    return bank;
  },
  get barrelSide(): typeof barrelSide {
    return barrelSide;
  },
  set barrelSide(value: typeof barrelSide) {
    barrelSide = value;
  },
  get batteryFire(): typeof batteryFire {
    return batteryFire;
  },
  get beamArt(): typeof beamArt {
    return beamArt;
  },
  get beep(): typeof beep {
    return beep;
  },
  get best(): typeof best {
    return best;
  },
  set best(value: typeof best) {
    best = value;
  },
  get bestCombo(): typeof bestCombo {
    return bestCombo;
  },
  set bestCombo(value: typeof bestCombo) {
    bestCombo = value;
  },
  get black(): typeof black {
    return black;
  },
  set black(value: typeof black) {
    black = value;
  },
  get bonusTime(): typeof bonusTime {
    return bonusTime;
  },
  set bonusTime(value: typeof bonusTime) {
    bonusTime = value;
  },
  get boost(): typeof boost {
    return boost;
  },
  set boost(value: typeof boost) {
    boost = value;
  },
  get boostEmpty(): typeof boostEmpty {
    return boostEmpty;
  },
  set boostEmpty(value: typeof boostEmpty) {
    boostEmpty = value;
  },
  get boosting(): typeof boosting {
    return boosting;
  },
  set boosting(value: typeof boosting) {
    boosting = value;
  },
  get bossBurst(): typeof bossBurst {
    return bossBurst;
  },
  set bossBurst(value: typeof bossBurst) {
    bossBurst = value;
  },
  get bossDefeatTimer(): typeof bossDefeatTimer {
    return bossDefeatTimer;
  },
  set bossDefeatTimer(value: typeof bossDefeatTimer) {
    bossDefeatTimer = value;
  },
  get bossPhase(): typeof bossPhase {
    return bossPhase;
  },
  set bossPhase(value: typeof bossPhase) {
    bossPhase = value;
  },
  get box(): typeof box {
    return box;
  },
  get brake(): typeof brake {
    return brake;
  },
  set brake(value: typeof brake) {
    brake = value;
  },
  get broadside(): typeof broadside {
    return broadside;
  },
  get bulletGeo(): typeof bulletGeo {
    return bulletGeo;
  },
  get bursts(): typeof bursts {
    return bursts;
  },
  get callTimer(): typeof callTimer {
    return callTimer;
  },
  set callTimer(value: typeof callTimer) {
    callTimer = value;
  },
  get camera(): typeof camera {
    return camera;
  },
  get cameraJuice(): typeof cameraJuice {
    return cameraJuice;
  },
  get canyon(): typeof canyon {
    return canyon;
  },
  get catchArt(): typeof catchArt {
    return catchArt;
  },
  get chain(): typeof chain {
    return chain;
  },
  set chain(value: typeof chain) {
    chain = value;
  },
  get chase(): typeof chase {
    return chase;
  },
  set chase(value: typeof chase) {
    chase = value;
  },
  get chaseArt(): typeof chaseArt {
    return chaseArt;
  },
  get chaseLabels(): typeof chaseLabels {
    return chaseLabels;
  },
  get chasePanel(): typeof chasePanel {
    return chasePanel;
  },
  get chaseScenery(): typeof chaseScenery {
    return chaseScenery;
  },
  get chaseThreatAim(): typeof chaseThreatAim {
    return chaseThreatAim;
  },
  get chaseWave(): typeof chaseWave {
    return chaseWave;
  },
  get chime(): typeof chime {
    return chime;
  },
  get chooseUpgrade(): typeof chooseUpgrade {
    return chooseUpgrade;
  },
  get clamp(): typeof clamp {
    return clamp;
  },
  get clearCombat(): typeof clearCombat {
    return clearCombat;
  },
  get clearFork(): typeof clearFork {
    return clearFork;
  },
  get clearLaser(): typeof clearLaser {
    return clearLaser;
  },
  get clock(): typeof clock {
    return clock;
  },
  set clock(value: typeof clock) {
    clock = value;
  },
  get combatDirector(): typeof combatDirector {
    return combatDirector;
  },
  get combo(): typeof combo {
    return combo;
  },
  set combo(value: typeof combo) {
    combo = value;
  },
  get comboTimer(): typeof comboTimer {
    return comboTimer;
  },
  set comboTimer(value: typeof comboTimer) {
    comboTimer = value;
  },
  get commendTime(): typeof commendTime {
    return commendTime;
  },
  set commendTime(value: typeof commendTime) {
    commendTime = value;
  },
  get convoy(): typeof convoy {
    return convoy;
  },
  get convoySmoke(): typeof convoySmoke {
    return convoySmoke;
  },
  get core(): typeof core {
    return core;
  },
  set core(value: typeof core) {
    core = value;
  },
  get crafts(): typeof crafts {
    return crafts;
  },
  get cyan(): typeof cyan {
    return cyan;
  },
  get damage(): typeof damage {
    return damage;
  },
  set damage(value: typeof damage) {
    damage = value;
  },
  get deckHit(): typeof deckHit {
    return deckHit;
  },
  get deckPoint(): typeof deckPoint {
    return deckPoint;
  },
  get deltaTarget(): typeof deltaTarget {
    return deltaTarget;
  },
  get deployRook(): typeof deployRook {
    return deployRook;
  },
  get difficulty(): typeof difficulty {
    return difficulty;
  },
  set difficulty(value: typeof difficulty) {
    difficulty = value;
  },
  get director(): typeof director {
    return director;
  },
  set director(value: typeof director) {
    director = value;
  },
  get driveRig(): typeof driveRig {
    return driveRig;
  },
  get driveSound(): typeof driveSound {
    return driveSound;
  },
  set driveSound(value: typeof driveSound) {
    driveSound = value;
  },
  get duel(): typeof duel {
    return duel;
  },
  set duel(value: typeof duel) {
    duel = value;
  },
  get duelAt(): typeof duelAt {
    return duelAt;
  },
  set duelAt(value: typeof duelAt) {
    duelAt = value;
  },
  get economy(): typeof economy {
    return economy;
  },
  set economy(value: typeof economy) {
    economy = value;
  },
  get elapsed(): typeof elapsed {
    return elapsed;
  },
  set elapsed(value: typeof elapsed) {
    elapsed = value;
  },
  get enemies(): typeof enemies {
    return enemies;
  },
  set enemies(value: typeof enemies) {
    enemies = value;
  },
  get enemyFire(): typeof enemyFire {
    return enemyFire;
  },
  get engines(): typeof engines {
    return engines;
  },
  get escortFlight(): typeof escortFlight {
    return escortFlight;
  },
  get escortIndex(): typeof escortIndex {
    return escortIndex;
  },
  set escortIndex(value: typeof escortIndex) {
    escortIndex = value;
  },
  get exhaustPoint(): typeof exhaustPoint {
    return exhaustPoint;
  },
  get finish(): typeof finish {
    return finish;
  },
  get finishChase(): typeof finishChase {
    return finishChase;
  },
  get fireCd(): typeof fireCd {
    return fireCd;
  },
  set fireCd(value: typeof fireCd) {
    fireCd = value;
  },
  get fireInterval(): typeof fireInterval {
    return fireInterval;
  },
  set fireInterval(value: typeof fireInterval) {
    fireInterval = value;
  },
  get fires(): typeof fires {
    return fires;
  },
  get firstPass(): typeof firstPass {
    return firstPass;
  },
  get flareWorld(): typeof flareWorld {
    return flareWorld;
  },
  get flashEnemy(): typeof flashEnemy {
    return flashEnemy;
  },
  get fleet(): typeof fleet {
    return fleet;
  },
  get fleetTick(): typeof fleetTick {
    return fleetTick;
  },
  get fleetView(): typeof fleetView {
    return fleetView;
  },
  get flightFx(): typeof flightFx {
    return flightFx;
  },
  get flightPanel(): typeof flightPanel {
    return flightPanel;
  },
  get flightTrails(): typeof flightTrails {
    return flightTrails;
  },
  get flyRook(): typeof flyRook {
    return flyRook;
  },
  get forge(): typeof forge {
    return forge;
  },
  get forgeFlash(): typeof forgeFlash {
    return forgeFlash;
  },
  set forgeFlash(value: typeof forgeFlash) {
    forgeFlash = value;
  },
  get fork(): typeof fork {
    return fork;
  },
  set fork(value: typeof fork) {
    fork = value;
  },
  get formationId(): typeof formationId {
    return formationId;
  },
  set formationId(value: typeof formationId) {
    formationId = value;
  },
  get formations(): typeof formations {
    return formations;
  },
  get foundry(): typeof foundry {
    return foundry;
  },
  get fx(): typeof fx {
    return fx;
  },
  get gamepadPrev(): typeof gamepadPrev {
    return gamepadPrev;
  },
  set gamepadPrev(value: typeof gamepadPrev) {
    gamepadPrev = value;
  },
  get gateFrame(): typeof gateFrame {
    return gateFrame;
  },
  get glow(): typeof glow {
    return glow;
  },
  get goldShot(): typeof goldShot {
    return goldShot;
  },
  get groundTimer(): typeof groundTimer {
    return groundTimer;
  },
  set groundTimer(value: typeof groundTimer) {
    groundTimer = value;
  },
  get handheld(): typeof handheld {
    return handheld;
  },
  get hangarFighter(): typeof hangarFighter {
    return hangarFighter;
  },
  get hitFreeze(): typeof hitFreeze {
    return hitFreeze;
  },
  set hitFreeze(value: typeof hitFreeze) {
    hitFreeze = value;
  },
  get hitPlayer(): typeof hitPlayer {
    return hitPlayer;
  },
  get hitWhite(): typeof hitWhite {
    return hitWhite;
  },
  get hostileGeo(): typeof hostileGeo {
    return hostileGeo;
  },
  get hp(): typeof hp {
    return hp;
  },
  set hp(value: typeof hp) {
    hp = value;
  },
  get hurt(): typeof hurt {
    return hurt;
  },
  get idleLinkage(): typeof idleLinkage {
    return idleLinkage;
  },
  get jetGlows(): typeof jetGlows {
    return jetGlows;
  },
  get joy(): typeof joy {
    return joy;
  },
  get joyPointer(): typeof joyPointer {
    return joyPointer;
  },
  set joyPointer(value: typeof joyPointer) {
    joyPointer = value;
  },
  get keys(): typeof keys {
    return keys;
  },
  get kills(): typeof kills {
    return kills;
  },
  set kills(value: typeof kills) {
    kills = value;
  },
  get lamps(): typeof lamps {
    return lamps;
  },
  get laserAttack(): typeof laserAttack {
    return laserAttack;
  },
  get laserCue(): typeof laserCue {
    return laserCue;
  },
  get lastStageBoss(): typeof lastStageBoss {
    return lastStageBoss;
  },
  set lastStageBoss(value: typeof lastStageBoss) {
    lastStageBoss = value;
  },
  get launchWarhead(): typeof launchWarhead {
    return launchWarhead;
  },
  get leaveRook(): typeof leaveRook {
    return leaveRook;
  },
  get lighting(): typeof lighting {
    return lighting;
  },
  get linkage(): typeof linkage {
    return linkage;
  },
  get lock(): typeof lock {
    return lock;
  },
  set lock(value: typeof lock) {
    lock = value;
  },
  get loopCount(): typeof loopCount {
    return loopCount;
  },
  set loopCount(value: typeof loopCount) {
    loopCount = value;
  },
  get mark(): typeof mark {
    return mark;
  },
  get maxMissiles(): typeof maxMissiles {
    return maxMissiles;
  },
  set maxMissiles(value: typeof maxMissiles) {
    maxMissiles = value;
  },
  get missileCd(): typeof missileCd {
    return missileCd;
  },
  set missileCd(value: typeof missileCd) {
    missileCd = value;
  },
  get missileDamage(): typeof missileDamage {
    return missileDamage;
  },
  set missileDamage(value: typeof missileDamage) {
    missileDamage = value;
  },
  get missileGeo(): typeof missileGeo {
    return missileGeo;
  },
  get missiles(): typeof missiles {
    return missiles;
  },
  set missiles(value: typeof missiles) {
    missiles = value;
  },
  get mission(): typeof mission {
    return mission;
  },
  set mission(value: typeof mission) {
    mission = value;
  },
  get mouseFire(): typeof mouseFire {
    return mouseFire;
  },
  set mouseFire(value: typeof mouseFire) {
    mouseFire = value;
  },
  get mouseMissile(): typeof mouseMissile {
    return mouseMissile;
  },
  set mouseMissile(value: typeof mouseMissile) {
    mouseMissile = value;
  },
  get mouseX(): typeof mouseX {
    return mouseX;
  },
  set mouseX(value: typeof mouseX) {
    mouseX = value;
  },
  get mouseY(): typeof mouseY {
    return mouseY;
  },
  set mouseY(value: typeof mouseY) {
    mouseY = value;
  },
  get muted(): typeof muted {
    return muted;
  },
  set muted(value: typeof muted) {
    muted = value;
  },
  get muzzleLights(): typeof muzzleLights {
    return muzzleLights;
  },
  get muzzleTime(): typeof muzzleTime {
    return muzzleTime;
  },
  set muzzleTime(value: typeof muzzleTime) {
    muzzleTime = value;
  },
  get navalKill(): typeof navalKill {
    return navalKill;
  },
  get nearGround(): typeof nearGround {
    return nearGround;
  },
  set nearGround(value: typeof nearGround) {
    nearGround = value;
  },
  get nearLock(): typeof nearLock {
    return nearLock;
  },
  set nearLock(value: typeof nearLock) {
    nearLock = value;
  },
  get nearMiss(): typeof nearMiss {
    return nearMiss;
  },
  get obstacles(): typeof obstacles {
    return obstacles;
  },
  get ocean(): typeof ocean {
    return ocean;
  },
  get padBlocked(): typeof padBlocked {
    return padBlocked;
  },
  set padBlocked(value: typeof padBlocked) {
    padBlocked = value;
  },
  get passIndex(): typeof passIndex {
    return passIndex;
  },
  set passIndex(value: typeof passIndex) {
    passIndex = value;
  },
  get perfectRoll(): typeof perfectRoll {
    return perfectRoll;
  },
  get perfectTimer(): typeof perfectTimer {
    return perfectTimer;
  },
  set perfectTimer(value: typeof perfectTimer) {
    perfectTimer = value;
  },
  get player(): typeof player {
    return player;
  },
  get poly(): typeof poly {
    return poly;
  },
  get previousLock(): typeof previousLock {
    return previousLock;
  },
  set previousLock(value: typeof previousLock) {
    previousLock = value;
  },
  get project(): typeof project {
    return project;
  },
  get projectedTarget(): typeof projectedTarget {
    return projectedTarget;
  },
  get projectiles(): typeof projectiles {
    return projectiles;
  },
  get pursuit(): typeof pursuit {
    return pursuit;
  },
  set pursuit(value: typeof pursuit) {
    pursuit = value;
  },
  get radioTime(): typeof radioTime {
    return radioTime;
  },
  set radioTime(value: typeof radioTime) {
    radioTime = value;
  },
  get red(): typeof red {
    return red;
  },
  get releaseShot(): typeof releaseShot {
    return releaseShot;
  },
  get reloadRing(): typeof reloadRing {
    return reloadRing;
  },
  get removeEnemy(): typeof removeEnemy {
    return removeEnemy;
  },
  get repairOnKill(): typeof repairOnKill {
    return repairOnKill;
  },
  set repairOnKill(value: typeof repairOnKill) {
    repairOnKill = value;
  },
  get report(): typeof report {
    return report;
  },
  get reset(): typeof reset {
    return reset;
  },
  get restoreEnemy(): typeof restoreEnemy {
    return restoreEnemy;
  },
  get retireFleet(): typeof retireFleet {
    return retireFleet;
  },
  get returnTarget(): typeof returnTarget {
    return returnTarget;
  },
  get rewardRing(): typeof rewardRing {
    return rewardRing;
  },
  get rig(): typeof rig {
    return rig;
  },
  get ring(): typeof ring {
    return ring;
  },
  get ringTime(): typeof ringTime {
    return ringTime;
  },
  set ringTime(value: typeof ringTime) {
    ringTime = value;
  },
  get rival(): typeof rival {
    return rival;
  },
  set rival(value: typeof rival) {
    rival = value;
  },
  get rnd(): typeof rnd {
    return rnd;
  },
  get roll(): typeof roll {
    return roll;
  },
  set roll(value: typeof roll) {
    roll = value;
  },
  get rollCooldown(): typeof rollCooldown {
    return rollCooldown;
  },
  set rollCooldown(value: typeof rollCooldown) {
    rollCooldown = value;
  },
  get rollDir(): typeof rollDir {
    return rollDir;
  },
  set rollDir(value: typeof rollDir) {
    rollDir = value;
  },
  get rollHeld(): typeof rollHeld {
    return rollHeld;
  },
  set rollHeld(value: typeof rollHeld) {
    rollHeld = value;
  },
  get rollLength(): typeof rollLength {
    return rollLength;
  },
  set rollLength(value: typeof rollLength) {
    rollLength = value;
  },
  get rollStart(): typeof rollStart {
    return rollStart;
  },
  get routeColours(): typeof routeColours {
    return routeColours;
  },
  get routePalette(): typeof routePalette {
    return routePalette;
  },
  set routePalette(value: typeof routePalette) {
    routePalette = value;
  },
  get routeRewardTimer(): typeof routeRewardTimer {
    return routeRewardTimer;
  },
  set routeRewardTimer(value: typeof routeRewardTimer) {
    routeRewardTimer = value;
  },
  get routeTarget(): typeof routeTarget {
    return routeTarget;
  },
  set routeTarget(value: typeof routeTarget) {
    routeTarget = value;
  },
  get runTrain(): typeof runTrain {
    return runTrain;
  },
  get scene(): typeof scene {
    return scene;
  },
  get score(): typeof score {
    return score;
  },
  set score(value: typeof score) {
    score = value;
  },
  get scoreDisplay(): typeof scoreDisplay {
    return scoreDisplay;
  },
  set scoreDisplay(value: typeof scoreDisplay) {
    scoreDisplay = value;
  },
  get seaFog(): typeof seaFog {
    return seaFog;
  },
  get seaPanel(): typeof seaPanel {
    return seaPanel;
  },
  get secondary(): typeof secondary {
    return secondary;
  },
  get selectMode(): typeof selectMode {
    return selectMode;
  },
  get sendReturn(): typeof sendReturn {
    return sendReturn;
  },
  get setState(): typeof setState {
    return setState;
  },
  get shake(): typeof shake {
    return shake;
  },
  set shake(value: typeof shake) {
    shake = value;
  },
  get shieldRig(): typeof shieldRig {
    return shieldRig;
  },
  get shimmer(): typeof shimmer {
    return shimmer;
  },
  get shoot(): typeof shoot {
    return shoot;
  },
  get shotClosest(): typeof shotClosest {
    return shotClosest;
  },
  get shotDistance(): typeof shotDistance {
    return shotDistance;
  },
  get shotLine(): typeof shotLine {
    return shotLine;
  },
  get shotMesh(): typeof shotMesh {
    return shotMesh;
  },
  get shots(): typeof shots {
    return shots;
  },
  set shots(value: typeof shots) {
    shots = value;
  },
  get shotStart(): typeof shotStart {
    return shotStart;
  },
  get shotTarget(): typeof shotTarget {
    return shotTarget;
  },
  get slowTime(): typeof slowTime {
    return slowTime;
  },
  set slowTime(value: typeof slowTime) {
    slowTime = value;
  },
  get sortie(): typeof sortie {
    return sortie;
  },
  get soundButton(): typeof soundButton {
    return soundButton;
  },
  get soundReady(): typeof soundReady {
    return soundReady;
  },
  get spawnCd(): typeof spawnCd {
    return spawnCd;
  },
  set spawnCd(value: typeof spawnCd) {
    spawnCd = value;
  },
  get spawnEnemy(): typeof spawnEnemy {
    return spawnEnemy;
  },
  get speedLines(): typeof speedLines {
    return speedLines;
  },
  get spread(): typeof spread {
    return spread;
  },
  set spread(value: typeof spread) {
    spread = value;
  },
  get stage(): typeof stage {
    return stage;
  },
  set stage(value: typeof stage) {
    stage = value;
  },
  get startTraining(): typeof startTraining {
    return startTraining;
  },
  get state(): typeof state {
    return state;
  },
  set state(value: typeof state) {
    state = value;
  },
  get station(): typeof station {
    return station;
  },
  get strikeTime(): typeof strikeTime {
    return strikeTime;
  },
  set strikeTime(value: typeof strikeTime) {
    strikeTime = value;
  },
  get stunt(): typeof stunt {
    return stunt;
  },
  get sweep(): typeof sweep {
    return sweep;
  },
  get theatre(): typeof theatre {
    return theatre;
  },
  get throttle(): typeof throttle {
    return throttle;
  },
  set throttle(value: typeof throttle) {
    throttle = value;
  },
  get tide(): typeof tide {
    return tide;
  },
  set tide(value: typeof tide) {
    tide = value;
  },
  get touchButtons(): typeof touchButtons {
    return touchButtons;
  },
  get touchHelp(): typeof touchHelp {
    return touchHelp;
  },
  get touchX(): typeof touchX {
    return touchX;
  },
  set touchX(value: typeof touchX) {
    touchX = value;
  },
  get touchY(): typeof touchY {
    return touchY;
  },
  set touchY(value: typeof touchY) {
    touchY = value;
  },
  get train(): typeof train {
    return train;
  },
  get trainingComplete(): typeof trainingComplete {
    return trainingComplete;
  },
  set trainingComplete(value: typeof trainingComplete) {
    trainingComplete = value;
  },
  get trainingInfo(): typeof trainingInfo {
    return trainingInfo;
  },
  get trainingLock(): typeof trainingLock {
    return trainingLock;
  },
  set trainingLock(value: typeof trainingLock) {
    trainingLock = value;
  },
  get trainingSpawn(): typeof trainingSpawn {
    return trainingSpawn;
  },
  set trainingSpawn(value: typeof trainingSpawn) {
    trainingSpawn = value;
  },
  get trainingStep(): typeof trainingStep {
    return trainingStep;
  },
  set trainingStep(value: typeof trainingStep) {
    trainingStep = value;
  },
  get trainSide(): typeof trainSide {
    return trainSide;
  },
  set trainSide(value: typeof trainSide) {
    trainSide = value;
  },
  get trainSmoke(): typeof trainSmoke {
    return trainSmoke;
  },
  set trainSmoke(value: typeof trainSmoke) {
    trainSmoke = value;
  },
  get transmit(): typeof transmit {
    return transmit;
  },
  get twilight(): typeof twilight {
    return twilight;
  },
  get updateAim(): typeof updateAim {
    return updateAim;
  },
  get updateFork(): typeof updateFork {
    return updateFork;
  },
  get updateHUD(): typeof updateHUD {
    return updateHUD;
  },
  get updateTraining(): typeof updateTraining {
    return updateTraining;
  },
  get upgrades(): typeof upgrades {
    return upgrades;
  },
  get usingPad(): typeof usingPad {
    return usingPad;
  },
  set usingPad(value: typeof usingPad) {
    usingPad = value;
  },
  get visualFork(): typeof visualFork {
    return visualFork;
  },
  get wake(): typeof wake {
    return wake;
  },
  get wakeHint(): typeof wakeHint {
    return wakeHint;
  },
  set wakeHint(value: typeof wakeHint) {
    wakeHint = value;
  },
  get wallTimer(): typeof wallTimer {
    return wallTimer;
  },
  set wallTimer(value: typeof wallTimer) {
    wallTimer = value;
  },
  get wasBoosting(): typeof wasBoosting {
    return wasBoosting;
  },
  set wasBoosting(value: typeof wasBoosting) {
    wasBoosting = value;
  },
  get worldFlares(): typeof worldFlares {
    return worldFlares;
  },
  get worldSpeed(): typeof worldSpeed {
    return worldSpeed;
  },
  set worldSpeed(value: typeof worldSpeed) {
    worldSpeed = value;
  },
  get wreckage(): typeof wreckage {
    return wreckage;
  },
};
export type RuntimeContext = typeof runtime;

const $ = <E extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as E;
const flightFx = new FlightFeedback($<HTMLCanvasElement>('combatFX'));
const arcadeAudio = new ArcadeAudio();
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v)),
  rnd = (a: number, b: number) => a + Math.random() * (b - a);
const scene = new T.Scene();
scene.background = new T.Color(CYBER.fog);
scene.fog = new T.FogExp2(CYBER.fog, 0.00385);
let renderer: T.WebGLRenderer;
try {
  renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
} catch (e) {
  $('error').hidden = false;
  throw e;
}
const handheld = matchMedia('(pointer:coarse)').matches;
const nativeScale = Math.min(devicePixelRatio, handheld ? 1.15 : 1.5);
renderer.setPixelRatio(nativeScale);
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = T.SRGBColorSpace;
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.04;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFShadowMap;
$('world').append(renderer.domElement);
const camera = new T.PerspectiveCamera(61, innerWidth / innerHeight, 0.2, 1200);
const sun = sunlight(scene, handheld ? 1024 : 2048);
const twilight = new TwilightSky(scene),
  flightTrails = new FlightTrails(scene),
  bursts = new BurstPool(scene),
  cameraJuice = new CameraJuice();
const mats = makeMaterials(renderer, twilight.mesh),
  crafts = new CraftFactory(mats);
scene.environment = mats.env.texture;
scene.environmentIntensity = 0.32;
const lighting = new Lighting(renderer, camera, sun, twilight.clouds, terrainScroll, skyTime);
const hitWhite = new T.MeshBasicMaterial({ color: 0xffffff, side: T.DoubleSide });
const glow = new T.MeshBasicMaterial({ color: 0x95edff }),
  red = new T.MeshBasicMaterial({ color: 0xff365f }),
  cyan = new T.MeshBasicMaterial({ color: 0x9dfaff });
function mesh(
  g: T.BufferGeometry,
  m: T.Material,
  p: T.Vector3 | number[] = [0, 0, 0],
  parent: T.Object3D = scene,
) {
  const o = new T.Mesh(g, m);
  if (p instanceof T.Vector3) o.position.copy(p);
  else o.position.set(p[0], p[1], p[2]);
  parent.add(o);
  return o;
}
function box(x: number, y: number, z: number, m: T.Material, p: number[], g: T.Object3D) {
  return mesh(new T.BoxGeometry(x, y, z), m, p, g);
}
function poly(verts: number[], indices: number[], m: T.Material, g: T.Object3D) {
  const b = new T.BufferGeometry();
  b.setAttribute('position', new T.Float32BufferAttribute(verts, 3));
  b.setIndex(indices);
  b.computeVertexNormals();
  return mesh(b, m, [0, 0, 0], g);
}
finishSurfaces(mats);
const player = crafts.player();
scene.add(player);
player.position.set(0, 5, 0);
player.traverse((o) => {
  if (o instanceof T.Mesh) {
    o.castShadow = !o.material.transparent;
    o.receiveShadow = true;
  }
});
const hangarFighter = crafts.player();
scene.add(hangarFighter);
hangarFighter.position.set(7, 7, -6);
hangarFighter.scale.setScalar(1.67);
hangarFighter.rotation.set(-0.36, -0.51, -0.15);
const idleLinkage = new FlightLinkage(hangarFighter);
const canyon = new CanyonWorld(scene, mats),
  obstacles = canyon.obstacles;
const linkage = new FlightLinkage(player);
let brake = false,
  throttle = 30,
  wallTimer = 0;
const engines = new Powerplant(player);
const shieldRig = new ShieldRig(player);
let core = new Reactor(),
  driveSound = false,
  rollLength = 0.62;
function award(n: number) {
  score += Math.round(n * core.multiplier * director.mode.score);
}

const aftermath = new Aftermath(scene, player),
  foundry = new Foundry(canyon.strips, mats);
const fires = new Fireballs(scene);
const wreckage = new Wreckage(scene, crafts, aftermath, bursts);
function secondary(p: T.Vector3, boss: boolean) {
  if (state !== 'play') return;
  fires.ignite(p, boss ? 6.3 : 2.3);
  if (boss) flareWorld(p, true);
  arcadeAudio.secondary(boss);
}
const wake = new Wake(scene, player, obstacles, foundry.yards);
let worldSpeed = 12;
const forge = new Forge(),
  rig = new ForgeArt(scene, player);
let forgeFlash = 0,
  wakeHint = false;
const projectiles = new ProjectileBatch(scene),
  shimmer = new ImpactShimmer(player);
const speedLines: T.Mesh[] = [];
for (let i = 0; i < 44; i++) {
  const m = mesh(
    new T.BoxGeometry(0.035, 0.035, rnd(4, 13)),
    new T.MeshBasicMaterial({
      color: i % 3 === 0 ? 0xffce98 : 0xe1ecfc,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
    [rnd(-25, 25), rnd(0, 22), rnd(-160, 10)],
  );
  m.visible = false;
  speedLines.push(m);
}
const bulletGeo = new T.BoxGeometry(0.14, 0.14, 3),
  missileGeo = new T.CylinderGeometry(0.13, 0.22, 2.6, 6),
  hostileGeo = new T.SphereGeometry(0.55, 6, 4);
const glowTexture = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)');
  r.addColorStop(0.13, 'rgba(255,255,255,.85)');
  r.addColorStop(0.35, 'rgba(255,255,255,.2)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 64, 64);
  return new T.CanvasTexture(c);
})();
const newFlare = (color: number, opacity: number) =>
  new T.Sprite(
    new T.SpriteMaterial({
      map: glowTexture,
      color,
      transparent: true,
      opacity,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  );
const jetGlows = [-1, 1].map((side) => {
  const o = newFlare(0x48dcff, 0.55);
  o.position.set(side * 0.95, -0.03, 3.15);
  o.scale.set(1, 1, 1);
  player.add(o);
  return o;
});
let muzzleTime = 0;
const muzzleLights = [-1, 1].map((side) => {
  const sprite = newFlare(0x87eeff, 0.8);
  sprite.position.set(side * 1.75, 0.35, -1.5);
  sprite.visible = false;
  player.add(sprite);
  return sprite;
});
const worldFlares = Array.from({ length: 24 }, () => {
  const obj = newFlare(0xffd499, 0);
  obj.visible = false;
  scene.add(obj);
  return { obj, life: 0, max: 1, size: 1 };
});
function flareWorld(p: T.Vector3, large: boolean) {
  const f =
    worldFlares.find((f) => f.life <= 0) || worldFlares.reduce((a, b) => (a.life < b.life ? a : b));
  f.size = large ? 8 : 3.2;
  f.obj.position.copy(p);
  f.obj.scale.setScalar(f.size);
  f.obj.material.color.setHex(large ? 0xffb36c : 0xffe5b8);
  f.obj.material.opacity = 0.7;
  f.obj.visible = true;
  f.life = f.max = large ? 0.48 : 0.22;
  bursts.shockwave(p, large);
}
const shotPool: T.Mesh[] = Array.from({ length: 512 }, () => new T.Mesh(bulletGeo, cyan));
function shotMesh(g: T.BufferGeometry, m: T.Material, p: T.Vector3) {
  const o = shotPool.pop() || new T.Mesh(g, m);
  o.geometry = g;
  o.material = m;
  o.position.copy(p);
  o.quaternion.identity();
  return o;
}
function releaseShot(o: T.Mesh) {
  if (shotPool.length < 512) shotPool.push(o);
}
export type Enemy = {
  chaseGate?: number;
  elite?: boolean;
  role?: Role;
  committed?: boolean;
  guard?: Enemy;
  mark?: T.Vector3;
  naval?: Station;
  practice?: boolean;
  battery?: number;
  escort?: { shape: number; j: number };
  volley?: { x: number; y: number; sent: number };
  linked?: boolean;
  obj: T.Group;
  hp: number;
  max: number;
  baseX: number;
  baseY: number;
  age: number;
  phase: number;
  kind: number;
  shot: number;
  tag: HTMLDivElement;
  near: boolean;
  formation?: number;
  flash?: number;
};
type Shot = {
  scaled?: boolean;
  skip?: T.Vector3;
  returned?: boolean;
  pattern?: number;
  pierced?: Set<Enemy>;
  obj: T.Mesh;
  v: T.Vector3;
  life: number;
  damage: number;
  hostile: boolean;
  target?: Enemy;
  missile?: boolean;
  mode?: Action;
  near?: boolean;
  reflected?: boolean;
};
let enemies: Enemy[] = [],
  shots: Shot[] = [];
const shotStart = new T.Vector3(),
  shotTarget = new T.Vector3(),
  shotClosest = new T.Vector3(),
  shotLine = new T.Line3();
const shotDistance = (p: T.Vector3) =>
  shotLine.closestPointToPoint(p, true, shotClosest).distanceTo(p);
let state: 'menu' | 'play' | 'paused' | 'end' = 'menu',
  stage = 1,
  elapsed = 0,
  clock = 0,
  score = 0,
  kills = 0,
  combo = 1,
  bestCombo = 1,
  comboTimer = 0,
  hp = 100,
  boost = 100,
  missiles = 6,
  maxMissiles = 6,
  damage = 1,
  fireInterval = 0.078,
  missileDamage = 8,
  rollCooldown = 0,
  roll = 0,
  rollDir = 1,
  fireCd = 0,
  missileCd = 0,
  spawnCd = 1,
  repairOnKill = 0,
  chain = false,
  gamepadPrev: boolean[] = [],
  lock: Enemy | undefined,
  boosting = false,
  shake = 0,
  callTimer = 0,
  lastStageBoss = false,
  bossDefeatTimer = -1,
  spread = 0;
let hitFreeze = 0,
  previousLock: Enemy | undefined;
let economy = new CombatEconomy(),
  boostEmpty = false,
  rollHeld = false,
  nearGround = false,
  groundTimer = 0,
  slowTime = 0,
  formationId = 0,
  wasBoosting = false,
  ringTime = 0,
  loopCount = 0,
  perfectTimer = 0;
const formations = new Map<number, { total: number; killed: number; escaped: boolean }>();
export type Gate = {
  mesh: T.Group;
  material: T.MeshBasicMaterial;
  accent: string;
  color: number;
  side: RouteSide;
  upgrade: Upgrade;
};
type Fork = { group: T.Group; gates: [Gate, Gate]; chosen?: RouteSide; misses: number };
let fork: Fork | undefined;
let trainingStep: TrainingStep = 'aim',
  trainingLock = 0,
  trainingSpawn = 0,
  trainingComplete = false;
try {
  trainingComplete = localStorage.getItem('iron-skies-trained') === 'yes';
} catch {}
let routeRewardTimer = 0,
  routePalette = new T.Color(CYBER.fog),
  routeTarget = new T.Color(CYBER.fog);

const reloadRing = mesh(
  new T.TorusGeometry(3.7, 0.09, 5, 32),
  new T.MeshBasicMaterial({ color: 0xffb660, transparent: true, opacity: 0, depthWrite: false }),
  [0, 5, 0],
);
reloadRing.rotation.x = Math.PI / 2;
reloadRing.visible = false;
const rewardRing = mesh(
  new T.TorusGeometry(2.8, 0.13, 5, 30),
  new T.MeshBasicMaterial({ color: 0x9eeaff, transparent: true, opacity: 0, depthWrite: false }),
  [0, 5, 0],
);
rewardRing.visible = false;

const aimPoint = new T.Vector3(0, 5, -75),
  aimDirection = new T.Vector3(0, 0, -1),
  aimRaycaster = new T.Raycaster(),
  aimPlane = new T.Plane(new T.Vector3(0, 0, 1), 75),
  aimHit = new T.Vector3();
let aimSource: 'forward' | 'mouse' | 'pad' = 'forward',
  mouseX = innerWidth / 2,
  mouseY = innerHeight / 2,
  mouseFire = false,
  mouseMissile = false,
  aimLimited = false;
function updateAim(p: Gamepad | null | undefined): void {
  return updateAimImpl(runtime, p);
}
let best = 0;
try {
  best = Number(localStorage.getItem('iron-skies-best') || 0);
} catch {}
$('best').textContent = String(best).padStart(6, '0');
const touchButtons = bindFlightButtons($('touch'));
const keyboard = new Set<string>();
const keys = {
  has: (code: string) => keyboard.has(code) || touchButtons.held.has(code),
  add: (code: string) => keyboard.add(code),
  delete: (code: string) => keyboard.delete(code),
  clear: () => {
    keyboard.clear();
    touchButtons.reset();
  },
};
let touchX = 0,
  touchY = 0,
  muted = false;
function beep(
  f: number,
  t = 0.12,
  type: OscillatorType = 'square',
  vol = 0.055,
  finish = f * 0.75,
) {
  arcadeAudio.beep(f, t, type, vol, finish);
}
function soundReady() {
  arcadeAudio.start();
}
const remove = (o: T.Object3D) => scene.remove(o);
function removeEnemy(o: T.Group) {
  scene.remove(o);
}
const sweep = new Sweep(),
  beamArt = new WardenArt(scene);
const laserCue = $('laserCue');
function clearLaser(): void {
  return clearLaserImpl(runtime);
}
function laserAttack(e: Enemy): void {
  return laserAttackImpl(runtime, e);
}
let black = false,
  tide = new Tide();
let chase: Breakneck | undefined;
const chaseArt = new BreakneckArt(scene);
const chaseThreatAim = new T.Vector3();
const fleet = new Fleet(),
  ocean = new Ocean(twilight.clouds, handheld);
scene.add(fleet, ocean);
fleet.visible = ocean.visible = false;
const seaFog = new T.Color(0x426482);
function theatre(sea: boolean): void {
  return theatreImpl(runtime, sea);
}
const deckPoint = new T.Vector3();
function deckHit(e: Enemy, distance: (p: T.Vector3) => number): boolean {
  return deckHitImpl(runtime, e, distance);
}
function station(name: Station, x: number, y: number, z: number, health: number): void {
  return stationImpl(runtime, name, x, y, z, health);
}
function navalKill(part: Station): void {
  return navalKillImpl(runtime, part);
}
function retireFleet(): void {
  return retireFleetImpl(runtime);
}
function broadside(): void {
  return broadsideImpl(runtime);
}
function fleetTick(dt: number): void {
  return fleetTickImpl(runtime, dt);
}
function fleetView(dt: number, speed: number): void {
  return fleetViewImpl(runtime, dt, speed);
}
function seaPanel(route: boolean): void {
  return seaPanelImpl(runtime, route);
}

let director = new Director(),
  difficulty = 0,
  bossPhase = 1,
  bossBurst = 0,
  scoreDisplay = 0,
  bonusTime = 0,
  barrelSide = 1,
  nearLock = 0;
let duel: Enemy | undefined,
  duelAt = -1;
const driveRig = new DriveRig(),
  goldShot = new T.MeshBasicMaterial({ color: 0xffca49 });
player.add(driveRig);
driveRig.visible = false;
function selectMode(n: number): void {
  return selectModeImpl(runtime, n);
}
document.querySelectorAll<HTMLButtonElement>('#modes button').forEach(
  (b, i) =>
    (b.onclick = () => {
      selectMode(i);
      beep(350 + i * 150, 0.08);
    }),
);
try {
  selectMode(
    [0, 1, 2].includes(Number(localStorage.getItem('iron-mode')))
      ? Number(localStorage.getItem('iron-mode'))
      : 0,
  );
} catch {
  selectMode(0);
}
function stunt(label: string, points: number): void {
  return stuntImpl(runtime, label, points);
}
function sortie(role: Role, forced?: number): void {
  return sortieImpl(runtime, role, forced);
}
function attackRun(e: Enemy, dt: number): void {
  return attackRunImpl(runtime, e, dt);
}
function combatDirector(dt: number): void {
  return combatDirectorImpl(runtime, dt);
}

function clearCombat(): void {
  return clearCombatImpl(runtime);
}
function setState(v: typeof state): void {
  return setStateImpl(runtime, v);
}
function announce(t: string): void {
  return announceImpl(runtime, t);
}
function reset(doTraining = !trainingComplete, sea = false, race = false): void {
  return resetImpl(runtime, doTraining, sea, race);
}
function project(p: T.Vector3): { x: number; y: number; visible: boolean } {
  return projectImpl(runtime, p);
}
function spawnEnemy(
  x: number,
  y: number,
  z: number,
  kind = 0,
  formation?: number,
  art?: T.Group,
): void {
  return spawnEnemyImpl(runtime, x, y, z, kind, formation, art);
}
const trainingInfo: Record<TrainingStep, { title: string; detail: string }> = {
  aim: {
    title: 'LINE UP THE TARGET',
    detail: 'Move the mouse / right stick to aim. WASD / left stick moves the aircraft.',
  },
  cannon: {
    title: 'CANNON TAKEDOWN',
    detail: 'Hold left click / Space / RT. Keep the reticle on the drone.',
  },
  missile: {
    title: 'MISSILE TAKEDOWN',
    detail:
      'Aim until the targeting reticle turns red. Right click / F / LT fires a guided missile.',
  },
  boost: {
    title: 'CHARGE YOUR RELOAD',
    detail: 'Hold Shift / A to boost. Watch the amber ring fill.',
  },
  roll: { title: 'BARREL ROLL TO RELOAD', detail: 'Press Q / E or LB / RB when the ring is full.' },
  route: {
    title: 'CHOOSE YOUR ROUTE',
    detail: 'Fly through a gate to acquire its upgrade and begin the mission.',
  },
};
const touchHelp: Record<TrainingStep, string> = {
  aim: 'Steer with the joystick to line up the drone.',
  cannon: 'Hold FIRE while lined up with the drone.',
  missile: 'Steer until the reticle turns red. Tap MSL.',
  boost: 'Hold BOOST until the amber ring fills.',
  roll: 'Tap ROLL to reload.',
  route: 'Steer through a gate.',
};
function updateTraining(): void {
  return updateTrainingImpl(runtime);
}
function startTraining(): void {
  return startTrainingImpl(runtime);
}
function train(event: TrainingEvent): void {
  return trainImpl(runtime, event);
}

const bank = new Crossfire();
const catchArt = new CatchArt(player, $<HTMLCanvasElement>('combatFX'));
let mission = new Mission();
let pursuit = new Pursuit(),
  strikeTime = 0;
let passIndex = 0,
  escortIndex = 0,
  usingPad = false;
const projectedTarget = new T.Vector3(),
  deltaTarget = new T.Vector3();
function returnTarget(): Enemy | undefined {
  return returnTargetImpl(runtime);
}
function sendReturn(): void {
  return sendReturnImpl(runtime);
}
let rival = new Rival(),
  radioTime = 0;
const ace = rookFighter(),
  mark = new T.Vector3();
function transmit(line: string): void {
  return transmitImpl(runtime, line);
}
function deployRook(): void {
  return deployRookImpl(runtime);
}
function leaveRook(e: Enemy, broken = false): void {
  return leaveRookImpl(runtime, e, broken);
}
function flyRook(e: Enemy): void {
  return flyRookImpl(runtime, e);
}
function aceHud(dt: number): void {
  return aceHudImpl(runtime, dt);
}
const convoy = new Arsenal(scene);
let trainSide = 1,
  trainSmoke = 0;
const exhaustPoint = new T.Vector3();
function runTrain(dt: number): void {
  return runTrainImpl(runtime, dt);
}
function convoySmoke(): void {
  return convoySmokeImpl(runtime);
}
function firstPass(): void {
  return firstPassImpl(runtime);
}
function escortFlight(e: Enemy, dt: number): void {
  return escortFlightImpl(runtime, e, dt);
}
function batteryFire(e: Enemy): void {
  return batteryFireImpl(runtime, e);
}
function fx(p: T.Vector3, n = 12, large = false): void {
  return fxImpl(runtime, p, n, large);
}
function ring(tone: number): void {
  return ringImpl(runtime, tone);
}
function chime(type: 'arm' | 'reload' | 'boost'): void {
  return chimeImpl(runtime, type);
}
function addBoost(n: number, show = false, origin = player.position): number {
  return addBoostImpl(runtime, n, show, origin);
}
function nearMiss(boosted: boolean): void {
  return nearMissImpl(runtime, boosted);
}
function perfectRoll(deflected = false): void {
  return perfectRollImpl(runtime, deflected);
}
function flashEnemy(e: Enemy): void {
  return flashEnemyImpl(runtime, e);
}
function restoreEnemy(e: Enemy): void {
  return restoreEnemyImpl(runtime, e);
}
function hurt(e: Enemy, d: number, mode?: Action): void {
  return hurtImpl(runtime, e, d, mode);
}
function launchWarhead(target: Enemy): void {
  return launchWarheadImpl(runtime, target);
}
function shoot(missile = false): void {
  return shootImpl(runtime, missile);
}
function enemyFire(e: Enemy): void {
  return enemyFireImpl(runtime, e);
}
function hitPlayer(n: number, canEvade = true, source?: T.Vector3): void {
  return hitPlayerImpl(runtime, n, canEvade, source);
}
function finish(won: boolean): void {
  return finishImpl(runtime, won);
}
export type Upgrade = { name: string; desc: string; apply: () => void };
const upgrades: Upgrade[] = [
  { name: 'Overclock', desc: 'Cannon fires 30% faster.', apply: () => (fireInterval *= 0.7) },
  { name: 'Heavy rounds', desc: 'Cannon damage +50%.', apply: () => (damage *= 1.5) },
  {
    name: 'Missile swarm',
    desc: 'Missile damage +3, capacity +3.',
    apply: () => {
      missileDamage += 3;
      maxMissiles += 3;
      missiles = maxMissiles;
    },
  },
  {
    name: 'Field repairs',
    desc: 'Restore 40% airframe integrity.',
    apply: () => (hp = Math.min(100, hp + 40)),
  },
  {
    name: 'Vampire alloy',
    desc: 'Every destroyed hostile restores 4% armour.',
    apply: () => (repairOnKill += 4),
  },
  {
    name: 'Chain reaction',
    desc: 'Destroyed enemies damage nearby aircraft.',
    apply: () => (chain = true),
  },
];
const routeColours = [
  { hex: 0xf5d68a, css: '#ffe6a8' },
  { hex: 0xe7a34e, css: '#ffd28c' },
] as const;
function clearFork(): void {
  return clearForkImpl(runtime);
}
function gateFrame(group: T.Group, side: RouteSide, upgrade: Upgrade): Gate {
  return gateFrameImpl(runtime, group, side, upgrade);
}
function chooseUpgrade(): void {
  return chooseUpgradeImpl(runtime);
}
function applyRoute(side: RouteSide): void {
  return applyRouteImpl(runtime, side);
}
function updateFork(dt: number, speed: number): void {
  return updateForkImpl(runtime, dt, speed);
}
function visualFork(): void {
  return visualForkImpl(runtime);
}
function rollStart(dir: number): void {
  return rollStartImpl(runtime, dir);
}
let commendTime = 0;
const lamps = checks.map(([key, title]) => {
  const i = document.createElement('i');
  i.title = key + ' • ' + title;
  $('skillLights').append(i);
  return i;
});
function badge(key: Skill): void {
  return badgeImpl(runtime, key);
}
function flightPanel(): void {
  return flightPanelImpl(runtime);
}
function report(): void {
  return reportImpl(runtime);
}
function updateHUD(): void {
  return updateHUDImpl(runtime);
}
let padBlocked = false;
function pad(): Gamepad | null | undefined {
  return padImpl(runtime);
}
function play(dt: number, p: Gamepad | null | undefined): void {
  return playImpl(runtime, dt, p);
}
function scenery(dt: number): void {
  return sceneryImpl(runtime, dt);
}
// BREAKNECK hooks: share the combat/flight engine, own only the encounter schedule and chase objective.
function chaseWave(index: number): void {
  return chaseWaveImpl(runtime, index);
}
function chaseScenery(dt: number, speed: number): void {
  return chaseSceneryImpl(runtime, dt, speed);
}
function chasePanel(): void {
  return chasePanelImpl(runtime);
}
function chaseLabels(): void {
  return chaseLabelsImpl(runtime);
}
function finishChase(won: boolean): void {
  return finishChaseImpl(runtime, won);
}
function visual(dt: number): void {
  return visualImpl(runtime, dt);
}
theatre(false);
$('start').onclick = () => reset();
$('retry').onclick = () => reset(false, black, !!chase);
$('tide').onclick = $('nextTide').onclick = () => reset(false, true);
$('breakneck').onclick = $('nextChase').onclick = () => reset(false, false, true);
$('trainingReplay').onclick = () => reset(true);
$('hangar').onclick = () => {
  clearCombat();
  setState('menu');
};
$('abort').onclick = () => {
  clearCombat();
  setState('menu');
};
$('pause').onclick = () => {
  if (state === 'play') setState('paused');
  else if (state === 'paused') setState('play');
};
$('resume').onclick = () => setState('play');
const soundButton = $('mute');
function refreshSound(): void {
  return refreshSoundImpl(runtime);
}
soundButton.onclick = () => {
  muted = !muted && !arcadeAudio.blocked;
  arcadeAudio.setMuted(muted);
  if (!muted) soundReady();
  refreshSound();
};
for (const event of ['pointerdown', 'pointerup', 'keydown']) {
  window.addEventListener(
    event,
    (e) => {
      if (e.isTrusted && e.target !== soundButton) arcadeAudio.resumeIfSuspended();
    },
    true,
  );
}
window.addEventListener('keydown', (e) => {
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code))
    e.preventDefault();
  keys.add(e.code);
  if (e.repeat) return;
  if (e.code === 'Escape') {
    if (state === 'play') setState('paused');
    else if (state === 'paused') setState('play');
  }
  if (state === 'menu' && e.code === 'KeyV') selectMode((difficulty + 1) % 3);
  if (e.code === 'Digit2' && state === 'menu') reset(false, true);
  if (e.code === 'Digit3' && state === 'menu') reset(false, false, true);
  if (e.code === 'Enter') {
    if (e.target instanceof HTMLButtonElement) return;
    e.preventDefault();
    if (state === 'menu') reset();
    else if (state === 'end') reset(false, black, !!chase);
    else if (state === 'paused') setState('play');
  }
});
window.addEventListener('keyup', (e) => keys.delete(e.code));
window.addEventListener('blur', () => {
  keys.clear();
  touchX = touchY = 0;
  if (state === 'play') setState('paused');
});
const joy = $('joystick');
let joyPointer: number | null = null;
function joyMove(e: PointerEvent): void {
  return joyMoveImpl(runtime, e);
}
joy.onpointerdown = (e) => {
  if (joyPointer !== null) return;
  aimSource = 'forward';
  joyPointer = e.pointerId;
  joy.setPointerCapture(e.pointerId);
  joyMove(e);
};
joy.onpointermove = (e) => {
  if (joyPointer === e.pointerId) joyMove(e);
};
joy.onlostpointercapture =
  joy.onpointerup =
  joy.onpointercancel =
    (e) => {
      if (e.pointerId !== joyPointer) return;
      joyPointer = null;
      touchX = touchY = 0;
      $('stick').style.transform = '';
    };
const game = $('game');
game.addEventListener('pointermove', (e) => {
  if (state === 'play' && e.pointerType === 'mouse') {
    mouseX = e.clientX;
    mouseY = e.clientY;
    aimSource = 'mouse';
  }
});
game.addEventListener('pointerdown', (e) => {
  if (
    state !== 'play' ||
    e.pointerType !== 'mouse' ||
    (e.target instanceof Element && e.target.closest('button'))
  )
    return;
  mouseX = e.clientX;
  mouseY = e.clientY;
  aimSource = 'mouse';
  if (e.button === 0) mouseFire = true;
  if (e.button === 2) mouseMissile = true;
});
window.addEventListener('pointerup', (e) => {
  if (e.pointerType !== 'mouse') return;
  if (e.button === 0) mouseFire = false;
  if (e.button === 2) mouseMissile = false;
});
game.addEventListener('pointercancel', (e) => {
  if (e.pointerType === 'mouse') mouseFire = mouseMissile = false;
});
game.addEventListener('contextmenu', (e) => {
  if (state === 'play') e.preventDefault();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && state === 'play') setState('paused');
});
window.addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  flightFx.resize();
});
camera.position.set(0, 10, 18);
setState('menu');
let last = performance.now(),
  hudT = 0,
  perfTime = 0,
  perfFrames = 0,
  renderScale = nativeScale;
function tick(now: number) {
  const raw = (now - last) / 1000;
  const dt = Math.min(0.035, raw);
  last = now;
  clock += dt;
  if (raw < 1 && state === 'play') {
    perfTime += raw;
    perfFrames++;
    if (perfTime > 2.5) {
      const fps = perfFrames / perfTime;
      const next =
        fps < 50
          ? Math.max(handheld ? 0.69 : 0.8, renderScale - 0.15)
          : fps > 59.5
            ? Math.min(nativeScale, renderScale + 0.05)
            : renderScale;
      if (Math.abs(next - renderScale) > 0.025) {
        renderScale = next;
        renderer.setPixelRatio(renderScale);
      }
      perfTime = perfFrames = 0;
    }
  }
  refreshSound();
  const p = pad(),
    frozen = hitFreeze > 0;
  hitFreeze = Math.max(0, hitFreeze - dt);
  if (state === 'play' && !frozen) {
    slowTime = Math.max(0, slowTime - dt);
    play(dt * (slowTime > 0 ? 0.45 : 1), p);
  }
  if (state === 'play' || state === 'menu') {
    if (!frozen) scenery(dt * (slowTime > 0 ? 0.45 : 1));
    visual(dt);
  }
  // Resolve lethal hits after the whole frame. The Warden kill wins a tie.
  if (bossDefeatTimer >= 0 && shots.length) {
    for (const shot of shots) releaseShot(shot.obj);
    shots.length = 0;
    projectiles.update(shots, core.active);
  }
  if (state === 'play' && hp <= 0) {
    if (bossDefeatTimer >= 0 || tide.escape) hp = 1;
    else {
      fx(player.position, 50, true);
      finish(false);
    }
  }
  if (state === 'play') {
    hudT += dt;
    if (hudT > 0.065) {
      hudT = 0;
      updateHUD();
    }
  }
  arcadeAudio.update(
    dt,
    state === 'play',
    boosting,
    Math.abs(Math.sin(player.rotation.z)),
    hp,
    slowTime > 0 || frozen,
    throttle,
    engines.load * clamp((5 - player.position.y) / 3.6, 0, 1),
  );
  lighting.draw(scene);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
